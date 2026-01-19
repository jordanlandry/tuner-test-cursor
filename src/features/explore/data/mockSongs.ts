/**
 * Mock song data for explore feature
 */

import type { Song } from '@/src/redux/slices/exploreSlice';
import { DEFAULT_TUNINGS } from '@/src/features/tunings/types';

export const MOCK_SONGS: Song[] = [
  {
    id: '1',
    name: 'Nothing Else Matters',
    artist: 'Metallica',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-6')!,
  },
  {
    id: '2',
    name: 'Everlong',
    artist: 'Foo Fighters',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'drop-d-6')!,
  },
  {
    id: '3',
    name: 'Come As You Are',
    artist: 'Nirvana',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'half-step-down-6')!,
  },
  {
    id: '4',
    name: 'Seven Nation Army',
    artist: 'The White Stripes',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-6')!,
  },
  {
    id: '5',
    name: 'Smells Like Teen Spirit',
    artist: 'Nirvana',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'drop-d-6')!,
  },
  {
    id: '6',
    name: 'Sweet Child O\' Mine',
    artist: 'Guns N\' Roses',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-6')!,
  },
  {
    id: '7',
    name: 'Enter Sandman',
    artist: 'Metallica',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'drop-d-6')!,
  },
  {
    id: '8',
    name: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-6')!,
  },
  {
    id: '9',
    name: 'Hysteria',
    artist: 'Muse',
    instrument: 'bass',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-4-bass')!,
  },
  {
    id: '10',
    name: 'Another One Bites the Dust',
    artist: 'Queen',
    instrument: 'bass',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-4-bass')!,
  },
  {
    id: '11',
    name: 'Schism',
    artist: 'Tool',
    instrument: 'bass',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-5-bass')!,
  },
  {
    id: '12',
    name: 'Roundabout',
    artist: 'Yes',
    instrument: 'guitar',
    tuning: DEFAULT_TUNINGS.find((t) => t.id === 'standard-12')!,
  },
];
