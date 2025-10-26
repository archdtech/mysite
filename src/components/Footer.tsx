import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary/10 py-8 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Alaa Al-Mallah. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-4">
          <Link to="/projects" className="text-sm hover:text-primary">
            Projects
          </Link>
          <Link to="/insights" className="text-sm hover:text-primary">
            Insights
          </Link>
          <Link to="/contact" className="text-sm hover:text-primary">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
