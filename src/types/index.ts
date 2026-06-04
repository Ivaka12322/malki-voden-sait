export interface AccommodationItem {
  id: string;
  typeLabel: string;
  name: string;
  capacity: number;
  capacityLabel: string;
  description: string;
  price: number;
  priceUnit: string;
  accentColor: 'moss' | 'earth';
  colSpan?: number;
}

export interface AmenityItem {
  label: string;
  iconName: string;
}

export interface ActivityItem {
  label: string;
  iconName: string;
  distance: string;
}
