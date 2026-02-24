import express from 'express';
import { db } from '../config/firebase.js';
import { verifyToken } from '../middleware/auth.js';
import { verifyAdmin } from '../middleware/admin.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(verifyToken);
router.use(verifyAdmin);

// Dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const [pharmacies, medicines, stocks] = await Promise.all([
      db.collection('pharmacies').get(),
      db.collection('medicines').get(),
      db.collection('stocks').get()
    ]);

    const lowStocks = stocks.docs
      .map(doc => doc.data())
      .filter(s => s.quantity < 10)
      .length;

    res.json({
      totalPharmacies: pharmacies.size,
      totalMedicines: medicines.size,
      totalStocks: stocks.size,
      lowStockAlerts: lowStocks
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Pharmacy CRUD
router.post('/pharmacies', async (req, res) => {
  try {
    const pharmacy = {
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    const ref = await db.collection('pharmacies').add(pharmacy);
    res.json({ id: ref.id, ...pharmacy });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create pharmacy' });
  }
});

router.put('/pharmacies/:id', async (req, res) => {
  try {
    await db.collection('pharmacies').doc(req.params.id).update(req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update pharmacy' });
  }
});

router.delete('/pharmacies/:id', async (req, res) => {
  try {
    await db.collection('pharmacies').doc(req.params.id).delete();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete pharmacy' });
  }
});

// Medicine CRUD
router.post('/medicines', async (req, res) => {
  try {
    const medicine = {
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    const ref = await db.collection('medicines').add(medicine);
    res.json({ id: ref.id, ...medicine });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create medicine' });
  }
});

router.put('/medicines/:id', async (req, res) => {
  try {
    await db.collection('medicines').doc(req.params.id).update(req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update medicine' });
  }
});

router.delete('/medicines/:id', async (req, res) => {
  try {
    await db.collection('medicines').doc(req.params.id).delete();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete medicine' });
  }
});

// Stock management
router.put('/stocks', async (req, res) => {
  try {
    const { pharmacyId, medicineId, quantity } = req.body;
    
    // Find existing stock
    const snapshot = await db.collection('stocks')
      .where('pharmacyId', '==', pharmacyId)
      .where('medicineId', '==', medicineId)
      .get();

    if (snapshot.empty) {
      // Create new stock
      const ref = await db.collection('stocks').add({
        pharmacyId,
        medicineId,
        quantity,
        lastUpdated: new Date().toISOString()
      });
      res.json({ id: ref.id, success: true });
    } else {
      // Update existing
      const doc = snapshot.docs[0];
      await doc.ref.update({
        quantity,
        lastUpdated: new Date().toISOString()
      });
      res.json({ id: doc.id, success: true });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update stock' });
  }
});

export default router;
