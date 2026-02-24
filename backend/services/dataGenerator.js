import { db } from '../config/firebase.js';

const HYDERABAD_LOCALITIES = [
  { name: 'Gachibowli', lat: 17.4400, lng: 78.3489 },
  { name: 'Madhapur', lat: 17.4486, lng: 78.3908 },
  { name: 'Kukatpally', lat: 17.4849, lng: 78.4138 },
  { name: 'Ameerpet', lat: 17.4374, lng: 78.4482 },
  { name: 'LB Nagar', lat: 17.3450, lng: 78.5527 },
  { name: 'Secunderabad', lat: 17.4399, lng: 78.4983 },
  { name: 'Mehdipatnam', lat: 17.3985, lng: 78.4354 },
  { name: 'Dilsukhnagar', lat: 17.3688, lng: 78.5246 }
];

const PHARMACY_NAMES = [
  'Apollo Pharmacy', 'MedPlus', 'Wellness Forever', 'HealthBuddy Pharmacy',
  'Care Pharmacy', 'Vijaya Medical Store', 'Sri Krishna Medicals',
  'Rajesh Medical Hall', 'City Pharmacy', 'Metro Drugs',
  'Sanjeevani Medical Store', 'Lakshmi Pharmacy', 'Rama Medical Hall'
];

const INDIAN_MEDICINES = [
  { brand: 'Crocin', generic: 'Paracetamol', category: 'Analgesic', mrp: 25, rx: false },
  { brand: 'Dolo 650', generic: 'Paracetamol', category: 'Analgesic', mrp: 30, rx: false },
  { brand: 'Augmentin', generic: 'Amoxicillin+Clavulanic Acid', category: 'Antibiotic', mrp: 180, rx: true },
  { brand: 'Azithral', generic: 'Azithromycin', category: 'Antibiotic', mrp: 95, rx: true },
  { brand: 'Pantop', generic: 'Pantoprazole', category: 'Antacid', mrp: 75, rx: false },
  { brand: 'Omez', generic: 'Omeprazole', category: 'Antacid', mrp: 60, rx: false },
  { brand: 'Ciprofloxacin', generic: 'Ciprofloxacin', category: 'Antibiotic', mrp: 40, rx: true },
  { brand: 'Cetirizine', generic: 'Cetirizine', category: 'Antihistamine', mrp: 20, rx: false },
  { brand: 'Metformin', generic: 'Metformin', category: 'Antidiabetic', mrp: 35, rx: true },
  { brand: 'Amlodipine', generic: 'Amlodipine', category: 'Antihypertensive', mrp: 25, rx: true },
  { brand: 'Atorvastatin', generic: 'Atorvastatin', category: 'Statin', mrp: 85, rx: true },
  { brand: 'Aspirin', generic: 'Acetylsalicylic Acid', category: 'Antiplatelet', mrp: 15, rx: false },
  { brand: 'Combiflam', generic: 'Ibuprofen+Paracetamol', category: 'Analgesic', mrp: 28, rx: false },
  { brand: 'Diclofenac', generic: 'Diclofenac', category: 'NSAID', mrp: 22, rx: false },
  { brand: 'Levocet', generic: 'Levocetirizine', category: 'Antihistamine', mrp: 35, rx: false },
  { brand: 'Montek LC', generic: 'Montelukast+Levocetirizine', category: 'Antiallergic', mrp: 120, rx: false },
  { brand: 'Ranitidine', generic: 'Ranitidine', category: 'Antacid', mrp: 18, rx: false },
  { brand: 'Sinarest', generic: 'Paracetamol+Phenylephrine', category: 'Cold & Flu', mrp: 32, rx: false },
  { brand: 'Vicks Action 500', generic: 'Paracetamol+Phenylephrine', category: 'Cold & Flu', mrp: 20, rx: false },
  { brand: 'Amoxicillin', generic: 'Amoxicillin', category: 'Antibiotic', mrp: 55, rx: true }
];

export async function generatePharmacies() {
  const batch = db.batch();
  const pharmacies = [];

  for (let i = 0; i < 25; i++) {
    const locality = HYDERABAD_LOCALITIES[i % HYDERABAD_LOCALITIES.length];
    const name = `${PHARMACY_NAMES[i % PHARMACY_NAMES.length]} - ${locality.name}`;
    
    const pharmacy = {
      name,
      locality: locality.name,
      latitude: locality.lat + (Math.random() - 0.5) * 0.02,
      longitude: locality.lng + (Math.random() - 0.5) * 0.02,
      contact: `+91 ${Math.floor(8000000000 + Math.random() * 1999999999)}`,
      openingHours: '8:00 AM - 10:00 PM',
      rating: (3.5 + Math.random() * 1.5).toFixed(1),
      createdAt: new Date().toISOString()
    };

    const ref = db.collection('pharmacies').doc();
    batch.set(ref, pharmacy);
    pharmacies.push({ id: ref.id, ...pharmacy });
  }

  await batch.commit();
  console.log(`✓ Generated ${pharmacies.length} pharmacies`);
  return pharmacies;
}

export async function generateMedicines() {
  const batch = db.batch();
  const medicines = [];

  // Expand medicine list to 100+ entries
  const expandedMedicines = [...INDIAN_MEDICINES];
  
  // Add variations and combinations
  const variations = [
    { suffix: '500mg', mrpAdd: 10 },
    { suffix: '250mg', mrpAdd: -5 },
    { suffix: 'DS', mrpAdd: 20 },
    { suffix: 'Forte', mrpAdd: 15 }
  ];

  INDIAN_MEDICINES.forEach(med => {
    variations.forEach(v => {
      expandedMedicines.push({
        brand: `${med.brand} ${v.suffix}`,
        generic: med.generic,
        category: med.category,
        mrp: med.mrp + v.mrpAdd,
        rx: med.rx
      });
    });
  });

  for (let i = 0; i < Math.min(expandedMedicines.length, 120); i++) {
    const med = expandedMedicines[i];
    const ref = db.collection('medicines').doc();
    batch.set(ref, { ...med, createdAt: new Date().toISOString() });
    medicines.push({ id: ref.id, ...med });
  }

  await batch.commit();
  console.log(`✓ Generated ${medicines.length} medicines`);
  return medicines;
}

export async function generateStocks(pharmacies, medicines) {
  let batch = db.batch();
  let stockCount = 0;
  let batchCount = 0;

  for (const pharmacy of pharmacies) {
    // Each pharmacy stocks 40-70% of medicines randomly
    const stockPercentage = 0.4 + Math.random() * 0.3;
    const medicinesToStock = Math.floor(medicines.length * stockPercentage);
    
    const shuffled = [...medicines].sort(() => Math.random() - 0.5);
    const selectedMedicines = shuffled.slice(0, medicinesToStock);

    for (const medicine of selectedMedicines) {
      const stock = {
        pharmacyId: pharmacy.id,
        medicineId: medicine.id,
        quantity: Math.floor(Math.random() * 100) + 10,
        lastUpdated: new Date().toISOString()
      };

      const ref = db.collection('stocks').doc();
      batch.set(ref, stock);
      batchCount++;
      stockCount++;

      // Firestore batch limit is 500 - commit at 400 to be safe
      if (batchCount >= 400) {
        await batch.commit();
        console.log(`  ↳ Committed batch: ${stockCount} stocks created so far...`);
        batch = db.batch(); // Create new batch
        batchCount = 0; // Reset counter
      }
    }
  }

  // Commit remaining items if any
  if (batchCount > 0) {
    await batch.commit();
  }

  console.log(`✓ Generated ${stockCount} stock entries`);
}

export async function initializeDatabase() {
  console.log('🔄 Initializing database...');
  
  // Check if already initialized
  const pharmaciesSnapshot = await db.collection('pharmacies').limit(1).get();
  if (!pharmaciesSnapshot.empty) {
    console.log('✓ Database already initialized');
    return;
  }

  const pharmacies = await generatePharmacies();
  const medicines = await generateMedicines();
  await generateStocks(pharmacies, medicines);
  
  console.log('✅ Database initialization complete');
}