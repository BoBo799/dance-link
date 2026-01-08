
export interface Performer {
  id: string;
  name: string;
  category: string;
  tags: string[];
  image: string;
  videoThumb?: string;
  height: string;
  brands: string[];
  description: string;
}

export enum StyleType {
  AVANT_GARDE = 'Avant-garde',
  ELEGANT = 'Elegant',
  TENSION = 'Tension'
}

export interface RFP {
  style: StyleType[];
  location: string;
  count: number;
  budget: [number, number];
}
