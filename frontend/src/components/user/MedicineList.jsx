export default function MedicineList({ medicines, onSearch }) {
  if (!medicines || medicines.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500 text-center">No medicines detected yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">
        Detected Medicines ({medicines.length})
      </h2>
      
      <div className="space-y-3">
        {medicines.map((med, idx) => (
          <div
            key={idx}
            className="border border-gray-200 rounded-lg p-4 hover:border-primary"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">{med.brand}</h3>
                <p className="text-gray-600">{med.generic}</p>
                <p className="text-sm text-gray-500">{med.category}</p>
                {med.unrecognized && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                    Unrecognized - Please verify
                  </span>
                )}
              </div>
              <div className="text-right">
                {med.mrp > 0 && (
                  <p className="font-bold">₹{med.mrp}</p>
                )}
                {med.rx && (
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                    Rx Required
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onSearch}
        className="w-full mt-4 bg-primary text-white py-3 rounded-lg hover:bg-secondary"
      >
        Search Pharmacies
      </button>
    </div>
  );
}