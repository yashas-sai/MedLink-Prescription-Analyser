export default function PharmacyCard({ pharmacy, availableCount, totalCount }) {
  const availabilityPercent = ((availableCount / totalCount) * 100).toFixed(0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{pharmacy.name}</h3>
          <p className="text-gray-600">{pharmacy.locality}</p>
          <p className="text-sm text-gray-500">{pharmacy.contact}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            <span className="font-bold">{pharmacy.rating}</span>
          </div>
          {pharmacy.distance && (
            <p className="text-sm text-gray-600">{pharmacy.distance} km</p>
          )}
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold">Medicine Availability:</span>
          <span className="text-lg font-bold text-primary">
            {availableCount}/{totalCount}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-primary h-3 rounded-full transition-all"
            style={{ width: `${availabilityPercent}%` }}
          />
        </div>
        
        <p className="text-xs text-gray-500 mt-2">{pharmacy.openingHours}</p>
      </div>
    </div>
  );
}