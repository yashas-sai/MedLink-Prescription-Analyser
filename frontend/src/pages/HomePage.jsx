import { useState } from 'react';
import PrescriptionUpload from '../components/user/PrescriptionUpload';
import MedicineList from '../components/user/MedicineList';
import PharmacySearch from '../components/user/PharmacySearch';

export default function HomePage() {
  const [medicines, setMedicines] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  const handleMedicinesDetected = (detectedMedicines) => {
    setMedicines(detectedMedicines);
    setShowSearch(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Find Your Medicines Nearby
            </h1>
            <p className="text-gray-600">
              Upload prescription • Get instant pharmacy availability • Save time
            </p>
          </div>

          <div className="grid gap-6">
            <PrescriptionUpload onMedicinesDetected={handleMedicinesDetected} />
            
            {medicines.length > 0 && (
              <MedicineList
                medicines={medicines}
                onSearch={() => setShowSearch(true)}
              />
            )}

            {showSearch && medicines.length > 0 && (
              <PharmacySearch medicines={medicines} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}