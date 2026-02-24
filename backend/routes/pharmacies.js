import express from 'express';
import { db } from '../config/firebase.js';
import { sortPharmaciesByDistance } from '../services/distanceCalculator.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { locality, lat, lng } = req.query;
    
    let query = db.collection('pharmacies');
    
    if (locality) {
      query = query.where('locality', '==', locality);
    }

    const snapshot = await query.get();
    let pharmacies = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // Sort by distance if coordinates provided
    if (lat && lng) {
      pharmacies = sortPharmaciesByDistance(
        pharmacies,
        parseFloat(lat),
        parseFloat(lng)
      );
    }

    res.json({ pharmacies });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pharmacies' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('pharmacies').doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ error: 'Pharmacy not found' });
    }

    res.json({ pharmacy: { id: doc.id, ...doc.data() } });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pharmacy' });
  }
});

export default router;