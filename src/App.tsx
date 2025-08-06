import React, { useState } from 'react';
import { AddContact } from './components/AddContact';
import { SendIntro } from './components/SendIntro';
import { SearchClients } from './components/SearchClients';

type Screen = 'home' | 'add' | 'send' | 'search';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            Client Management
          </h1>
          <p className="text-gray-600 font-light">
            Manage your prospective clients and send targeted introductions
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onNavigate('add')}
            className="w-full btn-primary text-lg py-4"
          >
            Add New Contact
          </button>
          
          <button
            onClick={() => onNavigate('send')}
            className="w-full btn-secondary text-lg py-4"
          >
            Send Targeted Intro
          </button>
          
          <button
            onClick={() => onNavigate('search')}
            className="w-full btn-secondary text-lg py-4"
          >
            Search for Client
          </button>
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Built with React, TypeScript & Tailwind CSS</p>
          <p className="mt-1">Data stored in Supabase</p>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [message, setMessage] = useState<string>('');

  const handleSuccess = () => {
    setMessage('Operation completed successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'add':
        return <AddContact onSuccess={handleSuccess} />;
      case 'send':
        return <SendIntro onSuccess={handleSuccess} />;
      case 'search':
        return <SearchClients />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="App">
      {message && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {message}
        </div>
      )}
      
      {currentScreen !== 'home' && (
        <button
          onClick={() => setCurrentScreen('home')}
          className="fixed top-4 left-4 btn-secondary z-40"
        >
          ← Back
        </button>
      )}
      
      {renderScreen()}
    </div>
  );
}

export default App; 