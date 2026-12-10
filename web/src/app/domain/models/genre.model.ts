export const GENRES = [
  'Fiction',
  'Fantasy',
  'Mystery',
  'Biography',
  'Science',
  'History',
  'Children'
] as const;

export type Genre = (typeof GENRES)[number];

export type GenreFilter = Genre | 'All';

export interface GenreOption {
  label: string;
  value: Genre;
}

export const GENRE_OPTIONS: GenreOption[] = [
  { label: 'Fiction', value: 'Fiction' },
  { label: 'Fantasy', value: 'Fantasy' },
  { label: 'Mystery', value: 'Mystery' },
  { label: 'Biography', value: 'Biography' },
  { label: 'Science', value: 'Science' },
  { label: 'History', value: 'History' },
  { label: 'Children', value: 'Children' }
];
