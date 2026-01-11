
import React from 'react';
import Hero from './components/Hero';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Updated Hero Background: Lighter and more subtle for better text clarity */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-100 to-transparent -z-10"></div>
      
      <main className="flex-grow container mx-auto px-4 py-16">
        <Hero />
        <div className="mt-8 flex justify-center">
          <RegistrationForm />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
