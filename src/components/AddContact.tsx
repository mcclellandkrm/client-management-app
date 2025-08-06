import React, { useState } from 'react';
import { Client, Industry, Offer } from '../types';
import { addClient, isSupabaseAvailable, showSupabaseConfigError } from '../lib/supabase';

const industries: Industry[] = [
  'Automotive',
  'Rental',
  'School',
  'Small shop (eg: coffee)',
  'Art',
  'Other'
];

const offers: Offer[] = [
  '360 photos',
  'Full Tour',
  '3D Model (Drone)',
  '3D Model (Phone)',
  '360 Car Interior',
  'Google Maps',
  'Photography (DLSR)',
  'Photography (Drone)',
  'Other'
];

const reminderOptions = [
  { label: '1 week', value: '7' },
  { label: '2 weeks', value: '14' },
  { label: '1 month', value: '30' },
  { label: '3 months', value: '90' }
];

interface AddContactProps {
  onSuccess: () => void;
}

export const AddContact: React.FC<AddContactProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<Partial<Client>>({
    business_name: '',
    contact_name: '',
    position: '',
    email: '',
    website: '',
    phone: '',
    location: '',
    industry: '',
    my_offer: '',
    notes: ''
  });
  const [reminderDays, setReminderDays] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof Client, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const reminderDate = reminderDays 
        ? new Date(Date.now() + parseInt(reminderDays) * 24 * 60 * 60 * 1000).toISOString()
        : null;

      const success = await addClient({
        ...formData,
        reminder_date: reminderDate
      });

      if (success) {
        // Reset form
        setFormData({
          business_name: '',
          contact_name: '',
          position: '',
          email: '',
          website: '',
          phone: '',
          location: '',
          industry: '',
          my_offer: '',
          notes: ''
        });
        setReminderDays('');
        onSuccess();
      } else {
        alert('Error adding client. Please try again.');
      }
    } catch (error) {
      console.error('Error adding client:', error);
      alert('Error adding client. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-light text-gray-900 mb-8 text-center">
          Add New Contact
        </h1>
        
        {!isSupabaseAvailable() && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800 text-sm">
              🎯 Demo Mode: You can test the form and see how it works. 
              Data will be logged to console but not saved until Supabase is configured.
            </p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.business_name}
                  onChange={(e) => handleInputChange('business_name', e.target.value)}
                  className="input-field"
                  placeholder="Enter business name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.contact_name}
                  onChange={(e) => handleInputChange('contact_name', e.target.value)}
                  className="input-field"
                  placeholder="Enter contact name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Position
                </label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => handleInputChange('position', e.target.value)}
                  className="input-field"
                  placeholder="Enter position"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="input-field"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className="input-field"
                  placeholder="Enter website URL"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="input-field"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="input-field"
                  placeholder="Enter location"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry *
                </label>
                <select
                  required
                  value={formData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                  className="input-field"
                >
                  <option value="">Select industry</option>
                  {industries.map(industry => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  My Offer *
                </label>
                <select
                  required
                  value={formData.my_offer}
                  onChange={(e) => handleInputChange('my_offer', e.target.value)}
                  className="input-field"
                >
                  <option value="">Select offer</option>
                  {offers.map(offer => (
                    <option key={offer} value={offer}>
                      {offer}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  className="input-field"
                  rows={4}
                  placeholder="Enter any additional notes"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Follow-up Reminder
                </label>
                <div className="space-y-2">
                  {reminderOptions.map(option => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type="radio"
                        name="reminder"
                        value={option.value}
                        checked={reminderDays === option.value}
                        onChange={(e) => setReminderDays(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full"
          >
            {isSubmitting ? 'Adding Contact...' : 'Add Contact'}
          </button>
        </form>
      </div>
    </div>
  );
}; 