import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Header } from './components/Header';
import { SearchSection } from './components/SearchSection';
import { ReportForm } from './components/ReportForm';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      <Header />
      <main>
        <SearchSection />
        <ReportForm />
      </main>
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            This is a demo application. In a real-world scenario, it would be connected to law enforcement databases and use actual AI face recognition.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;