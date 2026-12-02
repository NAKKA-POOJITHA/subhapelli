import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { Profile, ProfileFormInput } from '../types/profile';

const PROFILES_TABLE = 'profiles';
const ADMINS_TABLE = 'admins';
const PHOTO_BUCKET = 'profile-photos';

interface ProfileRow {
  id: string;
  gender: string;
  photo_url: string;
  name: string;
  age: number;
  caste: string;
  contact_number: string;
  created_at: string;
  updated_at: string;
}

function mapRowToProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    gender: row.gender === 'female' ? 'female' : 'male',
    photoUrl: row.photo_url,
    name: row.name,
    age: Number(row.age),
    caste: row.caste,
    contactNumber: row.contact_number,
    createdAt: new Date(row.created_at).getTime() || Date.now(),
    updatedAt: new Date(row.updated_at).getTime() || Date.now(),
    isDemo: false,
  };
}

export async function fetchProfiles(): Promise<Profile[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data as ProfileRow[]) || []).map(mapRowToProfile);
}

export function subscribeToProfiles(
  onData: (profiles: Profile[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!isSupabaseConfigured || !supabase) {
    onData([]);
    return () => { };
  }

  const client = supabase;
  let cancelled = false;

  const load = async () => {
    try {
      const list = await fetchProfiles();
      if (!cancelled) onData(list);
    } catch (err) {
      if (!cancelled) {
        onError(err instanceof Error ? err : new Error('Failed to load profiles'));
      }
    }
  };

  void load();

  const channel = client
    .channel('profiles-realtime-feed')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: PROFILES_TABLE },
      () => {
        void load();
      }
    )
    .subscribe();

  return () => {
    cancelled = true;
    void client.removeChannel(channel);
  };
}

async function uploadProfilePhoto(
  file: File,
  onProgress?: (pct: number) => void
): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  onProgress?.(25);
  const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const uniqueId =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now());
  const filePath = `${uniqueId}_${sanitizedName}`;

  const { error: uploadError } = await supabase.storage
    .from(PHOTO_BUCKET)
    .upload(filePath, file, {
      contentType: file.type || 'image/jpeg',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  onProgress?.(90);
  const { data } = supabase.storage.from(PHOTO_BUCKET).getPublicUrl(filePath);
  onProgress?.(100);
  return data.publicUrl;
}

function extractStoragePath(photoUrl?: string): string | null {
  if (!photoUrl) return null;
  const marker = `/storage/v1/object/public/${PHOTO_BUCKET}/`;
  const idx = photoUrl.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(photoUrl.slice(idx + marker.length).split('?')[0]);
}

async function deleteStoragePhotoSafely(photoUrl?: string): Promise<void> {
  if (!supabase) return;
  const path = extractStoragePath(photoUrl);
  if (!path) return;
  try {
    await supabase.storage.from(PHOTO_BUCKET).remove([path]);
  } catch {
    // Do not block profile update/deletion if old file cleanup fails
  }
}

export async function createProfile(
  input: ProfileFormInput,
  photoFile: File,
  onProgress?: (pct: number) => void
): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const photoUrl = await uploadProfilePhoto(photoFile, onProgress);

  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .insert({
      gender: input.gender,
      photo_url: photoUrl,
      name: input.name.trim(),
      age: Number(input.age),
      caste: input.caste.trim(),
      contact_number: input.contactNumber.trim(),
    })
    .select('id')
    .single();

  if (error) {
    await deleteStoragePhotoSafely(photoUrl);
    throw new Error(error.message);
  }

  return String(data.id);
}

export async function updateProfile(
  id: string,
  input: ProfileFormInput,
  newPhotoFile?: File | null,
  existingPhotoUrl?: string,
  onProgress?: (pct: number) => void
): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  let photoUrl = existingPhotoUrl || '';
  if (newPhotoFile) {
    photoUrl = await uploadProfilePhoto(newPhotoFile, onProgress);
  }

  const { error } = await supabase
    .from(PROFILES_TABLE)
    .update({
      gender: input.gender,
      photo_url: photoUrl,
      name: input.name.trim(),
      age: Number(input.age),
      caste: input.caste.trim(),
      contact_number: input.contactNumber.trim(),
    })
    .eq('id', id);

  if (error) {
    if (newPhotoFile) {
      await deleteStoragePhotoSafely(photoUrl);
    }
    throw new Error(error.message);
  }

  if (newPhotoFile && existingPhotoUrl && existingPhotoUrl !== photoUrl) {
    await deleteStoragePhotoSafely(existingPhotoUrl);
  }
}

export async function deleteProfile(id: string, photoUrl?: string): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { error } = await supabase.from(PROFILES_TABLE).delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }

  await deleteStoragePhotoSafely(photoUrl);
}

export type AdminVerificationResult = 'authorized' | 'unauthorized' | 'error';

export async function verifySuperAdminStatus(userId: string): Promise<AdminVerificationResult> {
  if (!supabase) return 'error';
  try {
    const { data, error } = await supabase
      .from(ADMINS_TABLE)
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) return 'error';
    return data?.user_id ? 'authorized' : 'unauthorized';
  } catch {
    return 'error';
  }
}

export async function verifySuperAdmin(userId: string): Promise<boolean> {
  return (await verifySuperAdminStatus(userId)) === 'authorized';
}
