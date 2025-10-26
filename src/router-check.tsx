import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';

// Log all available exports from react-router-dom
console.log('Available exports from react-router-dom:', Object.keys(ReactRouterDOM));

const RouterCheck: React.FC = () => {
  return <div>Router Check</div>;
};

export default RouterCheck;
