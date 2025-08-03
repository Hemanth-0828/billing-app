import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-6">
      <h1 className="text-3xl font-bold">Jewellery Billing App</h1>
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/billing')}
          className="bg-blue-600 text-white px-6 py-3 rounded text-lg"
        >
          Billing
        </button>
        <button
          onClick={() => navigate('/admin')}
          className="bg-green-600 text-white px-6 py-3 rounded text-lg"
        >
          Admin
        </button>
      </div>
    </div>
  );
};

export default HomePage;
