import express from 'express';
import multer from 'multer';
import { extractTextFromImage } from '../services/ocrService.js';
import { parseMedicineNames } from '../services/medicineParser.js';

const router = express.Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

router.post('/extract', upload.single('prescription'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    // Step 1: OCR extraction
    const ocrResult = await extractTextFromImage(req.file.buffer);
    
    if (!ocrResult.success) {
      return res.status(500).json({ 
        error: 'OCR failed',
        details: ocrResult.error 
      });
    }

    // Step 2: Parse medicine names
    const medicines = await parseMedicineNames(ocrResult.rawText);

    res.json({
      success: true,
      rawText: ocrResult.rawText,
      confidence: ocrResult.confidence,
      medicines: medicines,
      medicineCount: medicines.length
    });

  } catch (error) {
    console.error('OCR route error:', error);
    res.status(500).json({ error: 'OCR processing failed' });
  }
});

export default router;