import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const ADMIN_INTERNAL_EMAIL = 'superadmin@shubhapelli.internal';

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const bufA = enc.encode(a);
  const bufB = enc.encode(b);
  if (bufA.length !== bufB.length) return false;
  let diff = 0;
  for (let i = 0; i < bufA.length; i++) {
    diff |= bufA[i] ^ bufB[i];
  }
  return diff === 0;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const expectedCode = Deno.env.get('ADMIN_ACCESS_CODE')?.trim();
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY');

    if (!expectedCode || !supabaseUrl || !serviceRoleKey || !anonKey) {
      return new Response(
        JSON.stringify({ error: 'Server secret ADMIN_ACCESS_CODE is not configured.' }),
        {
          status: 503,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const body = await req.json().catch(() => ({}));
    const submittedCode = String((body as { code?: unknown }).code ?? '').trim();

    if (!submittedCode || !timingSafeEqual(submittedCode, expectedCode)) {
      return new Response(JSON.stringify({ error: 'INVALID_CODE' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Ensure the dedicated Super Admin auth user exists
    let adminUserId: string | null = null;
    const { data: existingAdmins } = await adminClient
      .from('admins')
      .select('user_id')
      .limit(1);

    let loginEmail = ADMIN_INTERNAL_EMAIL;

    if (existingAdmins && existingAdmins.length > 0) {
      adminUserId = existingAdmins[0].user_id;
      const { data: userLookup } = await adminClient.auth.admin.getUserById(adminUserId);
      if (userLookup?.user?.email) {
        loginEmail = userLookup.user.email;
      }
    } else {
      const { data: usersPage } = await adminClient.auth.admin.listUsers({ perPage: 50 });
      const existing = usersPage?.users?.find((u) => u.email === ADMIN_INTERNAL_EMAIL);
      if (existing) {
        adminUserId = existing.id;
      } else {
        const { data: created, error: createErr } = await adminClient.auth.admin.createUser({
          email: ADMIN_INTERNAL_EMAIL,
          email_confirm: true,
          app_metadata: { role: 'super_admin' },
        });
        if (createErr || !created.user) {
          throw new Error(createErr?.message || 'Failed to provision Super Admin account.');
        }
        adminUserId = created.user.id;
      }

      const { error: insertAdminErr } = await adminClient
        .from('admins')
        .upsert({ user_id: adminUserId }, { onConflict: 'user_id' });

      if (insertAdminErr) {
        throw new Error(insertAdminErr.message);
      }
    }

    // Mint a real Supabase Auth session (access_token + refresh_token) for persistent login
    const { data: linkData, error: linkErr } = await adminClient.auth.admin.generateLink({
      type: 'magiclink',
      email: loginEmail,
    });

    const hashedToken = linkData?.properties?.hashed_token;
    if (linkErr || !hashedToken) {
      throw new Error(linkErr?.message || 'Failed to generate admin session.');
    }

    const anonClient = createClient(supabaseUrl, anonKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: verifyData, error: verifyErr } = await anonClient.auth.verifyOtp({
      token_hash: hashedToken,
      type: 'magiclink',
    });

    if (verifyErr || !verifyData.session) {
      throw new Error(verifyErr?.message || 'Failed to verify admin session.');
    }

    return new Response(
      JSON.stringify({
        session: {
          access_token: verifyData.session.access_token,
          refresh_token: verifyData.session.refresh_token,
        },
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
