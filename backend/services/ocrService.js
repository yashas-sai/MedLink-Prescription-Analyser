import Tesseract from 'tesseract.js';

export async function extractTextFromImage(imageBuffer) {
  try {
    console.log('🔍 Starting OCR extraction...');
    
    const { data: { text, confidence } } = await Tesseract.recognize(
      imageBuffer,
      'eng',
      {
        logger: m => {
          if (m.status === 'recognizing text') {
            console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
          }
        }
      }
    );

    console.log(`✓ OCR completed with ${confidence.toFixed(2)}% confidence`);
    
    return {
      rawText: text,
      confidence: confidence,
      success: true
    };
  } catch (error) {
    console.error('OCR Error:', error);
    return {
      rawText: '',
      confidence: 0,
      success: false,
      error: error.message
    };
  }
}