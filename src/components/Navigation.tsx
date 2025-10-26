import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-background/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Alaa Al-Mallah
        </Link>
        <div className="space-x-4">
          <Link to="/projects" className="hover:text-primary">
            Projects
          </Link>
          <Link to="/insights" className="hover:text-primary">
            Insights
          </Link>
          <Link to="/contact" className="hover:text-primary">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
