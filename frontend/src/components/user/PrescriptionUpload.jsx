import { useState } from 'react';
import { api } from '../../services/api';

export default function PrescriptionUpload({ onMedicinesDetected }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ocrResult, setOcrResult] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setError(null);
      setOcrResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await api.extractPrescription(file);
      
      if (!result.success) {
        throw new Error(result.error || 'OCR failed');
      }

      setOcrResult(result);
      onMedicinesDetected(result.medicines);
      
    } catch (err) {
      setError(err.message || 'Failed to process prescription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Upload Prescription</h2>
      
      <div className="space-y-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="prescription-upload"
          />
          <label
            htmlFor="prescription-upload"
            className="cursor-pointer text-primary hover:text-secondary"
          >
            {preview ? (
              <img src={preview} alt="Preview" className="max-h-64 mx-auto mb-4" />
            ) : (
              <div className="py-8">
                <p className="text-lg">Click to upload prescription image</p>
                <p className="text-sm text-gray-500 mt-2">PNG, JPG up to 5MB</p>
              </div>
            )}
          </label>
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-secondary disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing OCR...
            </span>
          ) : (
            'Extract Medicines'
          )}
        </button>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {ocrResult && (
          <div className="bg-green-50 border border-green-200 px-4 py-3 rounded">
            <p className="font-semibold">✓ OCR Complete</p>
            <p className="text-sm">Confidence: {ocrResult.confidence.toFixed(1)}%</p>
            <p className="text-sm">Medicines detected: {ocrResult.medicineCount}</p>
          </div>
        )}
      </div>
    </div>
  );
}