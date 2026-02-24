import express from 'express';
import { db } from '../config/firebase.js';

const router = express.Router();

router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ error: 'Search query required' });
    }

    const snapshot = await db.collection('medicines').get();
    const allMedicines = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    const results = allMedicines.filter(med => 
      med.brand.toLowerCase().includes(query.toLowerCase()) ||
      med.generic.toLowerCase().includes(query.toLowerCase())
    );

    res.json({ medicines: results });
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('medicines').get();
    const medicines = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json({ medicines });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
});

export default router;