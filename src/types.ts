export interface Client {
  id?: string;
  business_name: string;
  contact_name: string;
  position: string;
  email: string;
  website: string;
  phone: string;
  location: string;
  industry: string;
  my_offer: string;
  notes: string;
  reminder_date?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface EmailTemplate {
  industry: string;
  subject: string;
  body: string;
}

export type Industry = 
  | 'Automotive'
  | 'Rental'
  | 'School'
  | 'Small shop (eg: coffee)'
  | 'Art'
  | 'Other';

export type Offer = 
  | '360 photos'
  | 'Full Tour'
  | '3D Model (Drone)'
  | '3D Model (Phone)'
  | '360 Car Interior'
  | 'Google Maps'
  | 'Photography (DLSR)'
  | 'Photography (Drone)'
  | 'Other'; 