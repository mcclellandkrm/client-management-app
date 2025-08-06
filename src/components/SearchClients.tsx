import React, { useState, useEffect } from 'react';
import { Client } from '../types';
import { getClients, isSupabaseAvailable } from '../lib/supabase';

interface SearchClientsProps {
  onClientSelect?: (client: Client) => void;
}

export const SearchClients: React.FC<SearchClientsProps> = ({ onClientSelect }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadClients();
  }, []);

  useEffect(() => {
    filterClients();
  }, [clients, searchTerm, selectedIndustry]);

  const loadClients = async () => {
    setIsLoading(true);
    try {
      const data = await getClients();
      setClients(data);
    } catch (error) {
      console.error('Error loading clients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterClients = () => {
    let filtered = clients;

    if (searchTerm) {
      filtered = filtered.filter(client =>
        client.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.contact_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedIndustry) {
      filtered = filtered.filter(client => client.industry === selectedIndustry);
    }

    setFilteredClients(filtered);
  };

  const industries = Array.from(new Set(clients.map(client => client.industry))).filter(Boolean);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-light text-gray-900 mb-8 text-center">
          Search for Client
        </h1>

        {!isSupabaseAvailable() && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800 text-sm">
              🎯 Demo Mode: Showing sample clients to demonstrate the search functionality. 
              You can test the search and filtering features.
            </p>
          </div>
        )}

        {/* Search and Filter Controls */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field"
                placeholder="Search by business name, contact, email, or location"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Industry
              </label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="input-field"
              >
                <option value="">All Industries</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-light text-gray-900">Results</h2>
            <div className="text-sm text-gray-500">
              {filteredClients.length} client{filteredClients.length !== 1 ? 's' : ''} found
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading clients...</div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredClients.map(client => (
                <div
                  key={client.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors cursor-pointer"
                  onClick={() => onClientSelect?.(client)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-lg">
                        {client.business_name}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {client.contact_name}
                        {client.position && ` • ${client.position}`}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {client.email}
                        {client.phone && ` • ${client.phone}`}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {client.location}
                        {client.website && ` • ${client.website}`}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {client.industry}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {client.my_offer}
                      </div>
                    </div>
                  </div>
                  
                  {client.notes && (
                    <div className="mt-3 text-sm text-gray-600 bg-gray-50 p-3 rounded">
                      {client.notes}
                    </div>
                  )}
                  
                  <div className="mt-3 text-xs text-gray-400">
                    Added: {client.created_at ? formatDate(client.created_at) : 'Unknown'}
                    {client.reminder_date && ` • Follow-up: ${formatDate(client.reminder_date)}`}
                  </div>
                </div>
              ))}
              
              {filteredClients.length === 0 && !isLoading && (
                <div className="text-center py-8 text-gray-500">
                  {clients.length === 0 ? 'No clients found. Add some clients first.' : 'No clients match your search criteria.'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 