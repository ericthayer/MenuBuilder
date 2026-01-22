
export interface MenuItemData {
  name: string;
  description?: string;
  price?: string | number;
  isUpcharge?: boolean;
}

export interface MenuSection {
  title: string;
  step?: number;
  items: MenuItemData[];
  layout?: 'column' | 'grid-2' | 'grid-3';
}

export type ImageSize = '1K' | '2K' | '4K';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
