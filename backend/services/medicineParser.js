import { db } from '../config/firebase.js';

// Common medicine-related keywords to filter
const MEDICINE_KEYWORDS = [
  'tab', 'tablet', 'cap', 'capsule', 'syrup', 'injection', 'inj',
  'mg', 'ml', 'suspension', 'cream', 'ointment', 'drops', 'lotion'
];

// Words to exclude (common prescription junk)
const EXCLUDE_WORDS = [
  'dr', 'doctor', 'patient', 'name', 'age', 'date', 'signature',
  'prescription', 'clinic', 'hospital', 'address', 'phone'
];

export async function parseMedicineNames(ocrText) {
  try {
    console.log('📋 Parsing OCR text for medicine names...');
    
    // Clean and normalize text
    const lines = ocrText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 2);

    // Get all medicines from database for matching
    const medicinesSnapshot = await db.collection('medicines').get();
    const allMedicines = medicinesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    const detectedMedicines = [];
    const processedNames = new Set();

    for (const line of lines) {
      const lowerLine = line.toLowerCase();
      
      // Skip excluded words
      if (EXCLUDE_WORDS.some(word => lowerLine.includes(word))) {
        continue;
      }

      // Check if line contains medicine keywords
      const hasMedicineKeyword = MEDICINE_KEYWORDS.some(kw => 
        lowerLine.includes(kw)
      );

      // Extract potential medicine name (first word/s before dosage)
      const words = line.split(/\s+/);
      let potentialName = '';

      for (let i = 0; i < Math.min(words.length, 3); i++) {
        const word = words[i];
        // Stop at dosage indicators
        if (/\d+mg|\d+ml|tab|cap/i.test(word)) break;
        potentialName += (potentialName ? ' ' : '') + word;
      }

      if (!potentialName || processedNames.has(potentialName.toLowerCase())) {
        continue;
      }

      // Match against database medicines
      const matched = allMedicines.find(med => {
        const brandLower = med.brand.toLowerCase();
        const genericLower = med.generic.toLowerCase();
        const nameLower = potentialName.toLowerCase();
        
        return brandLower.includes(nameLower) || 
               nameLower.includes(brandLower) ||
               genericLower.includes(nameLower) ||
               nameLower.includes(genericLower);
      });

      if (matched) {
        detectedMedicines.push(matched);
        processedNames.add(potentialName.toLowerCase());
      } else if (hasMedicineKeyword) {
        // Add as unrecognized medicine for user review
        detectedMedicines.push({
          id: null,
          brand: potentialName,
          generic: 'Unknown',
          category: 'Unrecognized',
          mrp: 0,
          rx: true,
          unrecognized: true
        });
        processedNames.add(potentialName.toLowerCase());
      }
    }

    console.log(`✓ Detected ${detectedMedicines.length} medicines`);
    return detectedMedicines;
    
  } catch (error) {
    console.error('Medicine parsing error:', error);
    throw error;
  }
}