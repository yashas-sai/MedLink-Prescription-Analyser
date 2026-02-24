import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    loadStats();
  }, [token]);

  const loadStats = async () => {
    try {
      setError(null);
      const data = await api.getAdminStats(token);
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
      setError('Failed to load dashboard statistics');
    }
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-gray-600">Loading statistics...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Pharmacies"
        value={stats.totalPharmacies || 0}
        icon="🏪"
        color="bg-blue-500"
      />
      <StatCard
        title="Total Medicines"
        value={stats.totalMedicines || 0}
        icon="💊"
        color="bg-green-500"
      />
      <StatCard
        title="Stock Entries"
        value={stats.totalStocks || 0}
        icon="📦"
        color="bg-purple-500"
      />
      <StatCard
        title="Low Stock Alerts"
        value={stats.lowStockAlerts || 0}
        icon="⚠️"
        color="bg-red-500"
      />
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className={`${color} w-16 h-16 rounded-full flex items-center justify-center text-3xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
}