export type Gender = 'male' | 'female';

export type GenderFilter = 'all' | Gender;

export interface Profile {
  id: string;
  gender: Gender;
  photoUrl: string;
  name: string;
  age: number;
  caste: string;
  contactNumber: string;
  createdAt: number; // Unix ms timestamp for sorting newest first
  updatedAt: number;
  isDemo?: boolean; // Strictly separates development demo records from real Firestore profiles
}

export interface ProfileFormInput {
  gender: Gender;
  name: string;
  age: number;
  caste: string;
  contactNumber: string;
}
