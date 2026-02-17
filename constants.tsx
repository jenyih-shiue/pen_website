
import React from 'react';

export const MOCK_COLLECTION: any[] = [
  {
    id: '1',
    name: 'Sailor Professional Gear - Blue Dawn',
    brand: 'Sailor',
    model: 'Pro Gear',
    category: 'Fountain Pen',
    nibSize: '21K Gold MF',
    color: 'Midnight Blue',
    material: 'Resin',
    acquisitionDate: '2023-10-12',
    imageUrl: 'https://picsum.photos/seed/pen1/800/600',
    description: '這是一支為了紀念 Sailor 110 週年而推出的限量版鋼筆，深藍色透明筆身散發著優雅氣息。'
  },
  {
    id: '2',
    name: 'Rotring 600 Mechanical Pencil',
    brand: 'Rotring',
    model: '600',
    category: 'Mechanical Pencil',
    nibSize: '0.5mm',
    color: 'Matte Black',
    material: 'Brass',
    acquisitionDate: '2022-05-20',
    imageUrl: 'https://picsum.photos/seed/pencil1/800/600',
    description: '工業設計的經典之作，以其堅固的黃銅筆身和精確的配重聞名。'
  },
  {
    id: '3',
    name: 'Uni-ball One P',
    brand: 'Uni-ball',
    model: 'One P',
    category: 'Ballpoint',
    nibSize: '0.38mm',
    color: 'Mandarin',
    material: 'Plastic',
    acquisitionDate: '2024-02-10',
    imageUrl: 'https://picsum.photos/seed/pen4/800/600',
    description: '短小精幹的筆身設計，非常適合隨身攜帶，墨水顯色度極佳。'
  },
  {
    id: '4',
    name: 'Lamy Safari - Terra Red',
    brand: 'Lamy',
    model: 'Safari',
    category: 'Fountain Pen',
    nibSize: 'EF',
    color: 'Terra Red',
    material: 'ABS Plastic',
    acquisitionDate: '2021-11-15',
    imageUrl: 'https://picsum.photos/seed/pen2/800/600',
    description: '人手一支的經典鋼筆，耐用且設計感十足，是許多人的入坑首選。'
  }
];

// Add GENTLE_TRACKS for the MusicPlayer component
export const GENTLE_TRACKS = [
  {
    id: '1',
    title: 'Ink & Parchment',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: '2',
    title: 'Midnight Calligraphy',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: '3',
    title: 'Soft Nib Strokes',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export const Icons = {
  Feather: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>
  ),
  Pencil: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
  ),
  Database: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  PenTool: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 5 5"/><path d="m8.5 8.5 1.5 1.5"/></svg>
  ),
  Music: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
  ),
  SkipForward: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
  )
};
