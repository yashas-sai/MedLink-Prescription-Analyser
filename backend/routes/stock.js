import express from 'express';
import { db } from '../config/firebase.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { pharmacyId, medicineId } = req.query;
    
    let query = db.collection('stocks');
    
    if (pharmacyId) {
      query = query.where('pharmacyId', '==', pharmacyId);
    }
    
    if (medicineId) {
      query = query.where('medicineId', '==', medicineId);
    }

    const snapshot = await query.get();
    const stocks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json({ stocks });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stock' });
  }
});

router.post('/availability', async (req, res) => {
  try {
    const { medicineIds, locality } = req.body;
    
    if (!medicineIds || !Array.isArray(medicineIds)) {
      return res.status(400).json({ error: 'Medicine IDs required' });
    }

    // Get pharmacies in locality
    let pharmaciesQuery = db.collection('pharmacies');
    if (locality) {
      pharmaciesQuery = pharmaciesQuery.where('locality', '==', locality);
    }
    
    const pharmaciesSnapshot = await pharmaciesQuery.get();
    const pharmacies = pharmaciesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // Get stocks for these medicines
    const stocksSnapshot = await db.collection('stocks')
      .where('medicineId', 'in', medicineIds.slice(0, 10)) // Firestore limit
      .get();
    
    const stocks = stocksSnapshot.docs.map(doc => doc.data());

    // Build availability map
    const availability = pharmacies.map(pharmacy => {
      const pharmacyStocks = stocks.filter(s => s.pharmacyId === pharmacy.id);
      const availableMedicines = pharmacyStocks.filter(s => s.quantity > 0);
      
      return {
        pharmacy,
        totalMedicines: medicineIds.length,
        availableCount: availableMedicines.length,
        stocks: pharmacyStocks
      };
    });

    // Sort by availability
    availability.sort((a, b) => b.availableCount - a.availableCount);

    res.json({ availability });
  } catch (error) {
    console.error('Stock availability error:', error);
    res.status(500).json({ error: 'Failed to check availability' });
  }
});

export default router;