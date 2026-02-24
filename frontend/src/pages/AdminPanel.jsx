import { useState } from 'react';
import Dashboard from '../components/admin/Dashboard';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
        
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            {['dashboard', 'pharmacies', 'medicines', 'stocks'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-semibold capitalize ${
                  activeTab === tab
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'pharmacies' && <div className="bg-white p-6 rounded-lg">Pharmacy Management (CRUD UI here)</div>}
          {activeTab === 'medicines' && <div className="bg-white p-6 rounded-lg">Medicine Management (CRUD UI here)</div>}
          {activeTab === 'stocks' && <div className="bg-white p-6 rounded-lg">Stock Management (CRUD UI here)</div>}
        </div>
      </div>
    </div>
  );
}