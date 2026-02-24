import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import PharmacyCard from './PharmacyCard';

const LOCALITIES = [
  { name: 'Gachibowli', lat: 17.4400, lng: 78.3489 },
  { name: 'Madhapur', lat: 17.4486, lng: 78.3908 },
  { name: 'Kukatpally', lat: 17.4849, lng: 78.4138 },
  { name: 'Ameerpet', lat: 17.4374, lng: 78.4482 },
  { name: 'LB Nagar', lat: 17.3450, lng: 78.5527 },
  { name: 'Secunderabad', lat: 17.4399, lng: 78.4983 },
  { name: 'Mehdipatnam', lat: 17.3985, lng: 78.4354 },
  { name: 'Dilsukhnagar', lat: 17.3688, lng: 78.5246 }
];

export default function PharmacySearch({ medicines }) {
  const [selectedLocality, setSelectedLocality] = useState('');
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!selectedLocality) {
      setError('Please select a locality');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const medicineIds = medicines
        .filter(m => m.id)
        .map(m => m.id);

      if (medicineIds.length === 0) {
        setError('No recognized medicines to search');
        return;
      }

      const result = await api.checkAvailability(medicineIds, selectedLocality);
      setAvailability(result.availability || []);
      
      if (!result.availability || result.availability.length === 0) {
        setError('No pharmacies found in this locality');
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message || 'Failed to search pharmacies');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Select Your Area</h2>
        
        <select
          value={selectedLocality}
          onChange={(e) => {
            setSelectedLocality(e.target.value);
            setError(null);
          }}
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        >
          <option value="">-- Choose Locality --</option>
          {LOCALITIES.map(loc => (
            <option key={loc.name} value={loc.name}>
              {loc.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          disabled={loading || !selectedLocality}
          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-secondary disabled:bg-gray-400"
        >
          {loading ? 'Searching...' : 'Find Pharmacies'}
        </button>

        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
      </div>

      {availability.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold">
            Found {availability.length} Pharmacies
          </h3>
          {availability.map((item, idx) => (
            <PharmacyCard
              key={idx}
              pharmacy={item.pharmacy}
              availableCount={item.availableCount}
              totalCount={item.totalMedicines}
            />
          ))}
        </div>
      )}
    </div>
  );
}