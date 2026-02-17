
export enum ItemCategory {
  FOUNTAIN_PEN = 'Fountain Pen',
  MECHANICAL_PENCIL = 'Mechanical Pencil',
  BALLPOINT = 'Ballpoint',
  OTHER = 'Other'
}

export interface CollectionItem {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: ItemCategory;
  nibSize?: string;
  color: string;
  material: string;
  acquisitionDate: string;
  imageUrl?: string;
  notionUrl?: string;
  price?: number;
  description?: string;
}

export interface CollectionStats {
  totalItems: number;
  fountainPens: number;
  mechanicalPencils: number;
  uniqueBrands: number;
}
