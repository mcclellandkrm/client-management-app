import React, { useState, useEffect } from 'react';
import { Client } from '../types';
import { getClients, isSupabaseAvailable } from '../lib/supabase';
import { emailTemplates } from '../data/emailTemplates';

interface SendIntroProps {
  onSuccess: () => void;
}

export const SendIntro: React.FC<SendIntroProps> = ({ onSuccess }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [emailTemplate, setEmailTemplate] = useState<string>('');
  const [emailSubject, setEmailSubject] = useState<string>('');
  const [emailBody, setEmailBody] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    loadClients();
  }, []);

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

  const handleClientSelect = (client: Client) => {
    setSelectedClient(client);
    
    // Find matching email template
    const template = emailTemplates.find(t => t.industry === client.industry);
    if (template) {
      setEmailSubject(template.subject);
      setEmailBody(template.body
        .replace('{{contact_name}}', client.contact_name)
        .replace('{{business_name}}', client.business_name)
      );
    } else {
      setEmailSubject('Professional Photography Services');
      setEmailBody(`Dear ${client.contact_name},\n\nI hope this email finds you well...`);
    }
  };

  const handleSendEmail = async () => {
    if (!selectedClient) return;
    
    setIsSending(true);
    try {
      // Here you would integrate with your email service
      // For now, we'll just log the email details
      console.log('Sending email to:', selectedClient.email);
      console.log('Subject:', emailSubject);
      console.log('Body:', emailBody);
      
      // TODO: Integrate with Gmail API or email service
      // This would typically involve calling your backend API
      
      alert('Email sent successfully! (This is a demo - actual email integration would be implemented)');
      onSuccess();
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Error sending email. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-light text-gray-900 mb-8 text-center">
          Send Targeted Intro
        </h1>

        {!isSupabaseAvailable() && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800 text-sm">
              🎯 Demo Mode: Showing sample clients to demonstrate the email functionality. 
              You can test the email templates and see how they work.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Client Selection */}
          <div className="card">
            <h2 className="text-xl font-light text-gray-900 mb-4">Select Client</h2>
            
            {isLoading ? (
              <div className="text-center py-8">
                <div className="text-gray-500">Loading clients...</div>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {clients.map(client => (
                  <div
                    key={client.id}
                    onClick={() => handleClientSelect(client)}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedClient?.id === client.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{client.business_name}</div>
                    <div className="text-sm text-gray-600">{client.contact_name}</div>
                    <div className="text-sm text-gray-500">{client.industry}</div>
                  </div>
                ))}
                
                {clients.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No clients found. Add some clients first.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Email Preview */}
          {selectedClient && (
            <div className="card">
              <h2 className="text-xl font-light text-gray-900 mb-4">Email Preview</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    To
                  </label>
                  <div className="text-sm text-gray-900 bg-gray-50 px-3 py-2 rounded border">
                    {selectedClient.email}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="input-field"
                    rows={12}
                  />
                </div>

                <button
                  onClick={handleSendEmail}
                  disabled={isSending}
                  className="btn-primary w-full"
                >
                  {isSending ? 'Sending...' : 'Send Email'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 