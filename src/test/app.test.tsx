import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';

vi.mock('../lib/supabase', () => ({
  isSupabaseConfigured: false,
  supabase: null,
}));

import { App } from '../App';
import { LanguageProvider } from '../context/LanguageContext';
import { ProfileFormModal } from '../components/ProfileFormModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import { Profile } from '../types/profile';

class MockIntersectionObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, '', '/');
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: MockIntersectionObserver,
  });
});

describe('Shubha Pelli Matrimony Website', () => {
  it('defaults to Telugu language and switches smoothly to English', () => {
    render(<App />);

    expect(screen.getByText('మీ జీవిత భాగస్వామిని కనుగొనండి')).toBeInTheDocument();
    expect(screen.getByText('అన్ని ప్రొఫైల్స్')).toBeInTheDocument();
    expect(screen.getByText('వరుడు ప్రొఫైల్స్')).toBeInTheDocument();
    expect(screen.getByText('వధువు ప్రొఫైల్స్')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /switch language/i }));

    expect(screen.getByText('Find Your Perfect Life Partner')).toBeInTheDocument();
    expect(screen.getByText('A Beautiful Beginning Starts Here')).toBeInTheDocument();
    expect(screen.getByText('All Profiles')).toBeInTheDocument();
    expect(screen.getByText('Male Profiles')).toBeInTheDocument();
    expect(screen.getByText('Female Profiles')).toBeInTheDocument();
  });

  it('navigates to scrollable feed, filters Male/Female, searches by name, and renders Call Now tel links', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /switch language/i }));

    fireEvent.click(screen.getByText('All Profiles'));

    const callLinks = await screen.findAllByRole('link', { name: /call now/i });
    expect(callLinks.length).toBe(6);
    expect(callLinks[0].getAttribute('href')).toMatch(/^tel:\+?\d+/);

    fireEvent.click(screen.getByRole('button', { name: /^male 3$/i }));
    await waitFor(() => {
      expect(screen.getAllByRole('link', { name: /call now/i }).length).toBe(3);
    });

    fireEvent.click(screen.getByRole('button', { name: /^female 3$/i }));
    await waitFor(() => {
      expect(screen.getAllByRole('link', { name: /call now/i }).length).toBe(3);
    });

    const searchInput = screen.getByPlaceholderText('Search by name...');
    fireEvent.change(searchInput, { target: { value: 'Lakshmi' } });
    await waitFor(() => {
      expect(screen.getAllByRole('link', { name: /call now/i }).length).toBe(1);
    });
    expect(screen.getByText(/Lakshmi Prasanna/)).toBeInTheDocument();
  });

  it('shows Login button on main website without exposing admin actions until verified', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /switch language/i }));
    expect(screen.queryByText(/Admin • Add Profile/i)).not.toBeInTheDocument();

    const loginBtn = screen.getByRole('button', { name: /^login$/i });
    fireEvent.click(loginBtn);
    expect(
      await screen.findByRole('heading', {
        name: /Supabase Configuration Needed|Super Admin Login/i,
      })
    ).toBeInTheDocument();

    cleanup();
    window.history.pushState({}, '', '/admin');
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Supabase Configuration Needed|Super Admin Login/i })
    ).toBeInTheDocument();
  });

  it('validates and submits ProfileFormModal when editing a profile', async () => {
    localStorage.setItem('shubha_pelli_lang', 'en');
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    const sampleProfile: Profile = {
      id: 'p-1',
      gender: 'male',
      photoUrl: '/images/demo-male-1.jpg',
      name: 'Sai Kiran',
      age: 28,
      caste: 'Reddy',
      contactNumber: '9849022334',
      createdAt: 1000,
      updatedAt: 1000,
    };

    render(
      <LanguageProvider>
        <ProfileFormModal
          isOpen={true}
          editingProfile={sampleProfile}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </LanguageProvider>
    );

    const nameInput = screen.getByLabelText('Full Name');
    fireEvent.change(nameInput, { target: { value: 'Sai Kiran Updated' } });
    fireEvent.click(screen.getByRole('button', { name: /save profile/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        {
          gender: 'male',
          name: 'Sai Kiran Updated',
          age: 28,
          caste: 'Reddy',
          contactNumber: '9849022334',
        },
        null,
        expect.any(Function)
      );
    });
  });

  it('triggers delete callback from DeleteConfirmModal only after confirmation', () => {
    localStorage.setItem('shubha_pelli_lang', 'en');
    const onConfirm = vi.fn();
    const onCancel = vi.fn();

    const sampleProfile: Profile = {
      id: 'p-2',
      gender: 'female',
      photoUrl: '/images/demo-female-1.jpg',
      name: 'Lakshmi',
      age: 24,
      caste: 'Kamma',
      contactNumber: '9848011223',
      createdAt: 1000,
      updatedAt: 1000,
    };

    render(
      <LanguageProvider>
        <DeleteConfirmModal
          profile={sampleProfile}
          deleting={false}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </LanguageProvider>
    );

    expect(screen.getByText('Delete This Profile?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /yes, delete/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
