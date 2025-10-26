import React from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from '@/components/Navigation'; // Create this if it doesn't exist
import Footer from '@/components/Footer'; // Create this if it doesn't exist

const RootLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
