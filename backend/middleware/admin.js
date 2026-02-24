import { db } from '../config/firebase.js';

export const verifyAdmin = async (req, res, next) => {
  try {
    const adminDoc = await db.collection('admins').doc(req.user.uid).get();
    
    if (!adminDoc.exists || adminDoc.data().role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    
    next();
  } catch (error) {
    res.status(500).json({ error: 'Authorization check failed' });
  }
};