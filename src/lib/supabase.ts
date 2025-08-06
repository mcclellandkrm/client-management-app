import { Client } from '../types';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || '';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || '';

// Only create Supabase client if both URL and key are present
let supabase: any = null;

// Check if we have valid credentials before trying to import Supabase
if (supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http')) {
  try {
    // Dynamic import to avoid runtime errors
    const { createClient } = require('@supabase/supabase-js');
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('Failed to initialize Supabase client:', error);
    supabase = null;
  }
}

export { supabase };

export const clientsTable = 'clients';
export const emailTemplatesTable = 'email_templates';

export const isSupabaseAvailable = () => {
  return supabase !== null;
};

export const showSupabaseConfigError = () => {
  console.warn('Supabase not configured. Please add your Supabase URL and anon key to the .env file.');
  alert('Supabase not configured. Please add your Supabase URL and anon key to the .env file. See setup.md for instructions.');
};

// Demo data for testing the UI
export const demoClients: Client[] = [
  {
    id: '1',
    business_name: 'Downtown Coffee Co.',
    contact_name: 'Sarah Johnson',
    position: 'Marketing Manager',
    email: 'sarah@downtowncoffee.com',
    website: 'https://downtowncoffee.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
    industry: 'Small shop (eg: coffee)',
    my_offer: '360 photos',
    notes: 'Interested in showcasing our new seasonal drinks. Great location for photography.',
    reminder_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    business_name: 'Elite Auto Group',
    contact_name: 'Mike Rodriguez',
    position: 'Sales Director',
    email: 'mike@eliteauto.com',
    website: 'https://eliteauto.com',
    phone: '(555) 987-6543',
    location: 'Los Angeles, CA',
    industry: 'Automotive',
    my_offer: '360 Car Interior',
    notes: 'High-end luxury vehicles. Looking for premium photography for their showroom.',
    reminder_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    business_name: 'Riverside Apartments',
    contact_name: 'Jennifer Chen',
    position: 'Property Manager',
    email: 'jennifer@riversideapts.com',
    website: 'https://riversideapts.com',
    phone: '(555) 456-7890',
    location: 'Austin, TX',
    industry: 'Rental',
    my_offer: 'Full Tour',
    notes: 'New luxury apartment complex. Need virtual tours for online listings.',
    reminder_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    business_name: 'St. Mary\'s Academy',
    contact_name: 'Dr. Robert Wilson',
    position: 'Principal',
    email: 'r.wilson@stmarys.edu',
    website: 'https://stmarys.edu',
    phone: '(555) 321-0987',
    location: 'Chicago, IL',
    industry: 'School',
    my_offer: 'Photography (DLSR)',
    notes: 'Private school looking for professional photos for marketing materials and website.',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '5',
    business_name: 'Modern Art Gallery',
    contact_name: 'Emma Thompson',
    position: 'Gallery Director',
    email: 'emma@modernartgallery.com',
    website: 'https://modernartgallery.com',
    phone: '(555) 654-3210',
    location: 'New York, NY',
    industry: 'Art',
    my_offer: 'Photography (DLSR)',
    notes: 'Contemporary art gallery. Need high-quality photos of artwork and exhibitions.',
    reminder_date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const getClients = async (): Promise<Client[]> => {
  if (isSupabaseAvailable()) {
    try {
      const { data, error } = await supabase
        .from(clientsTable)
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error loading clients:', error);
      return [];
    }
  } else {
    return demoClients;
  }
};

export const addClient = async (clientData: Partial<Client>): Promise<boolean> => {
  if (isSupabaseAvailable()) {
    try {
      const { error } = await supabase
        .from(clientsTable)
        .insert([clientData]);
      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error adding client:', error);
      return false;
    }
  } else {
    console.log('Demo mode: Client would be added:', clientData);
    return true;
  }
}; 