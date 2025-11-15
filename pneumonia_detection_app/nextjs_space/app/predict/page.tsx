
'use client';

import { useState } from 'react';
import { Upload, X, AlertCircle, CheckCircle2, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Image from 'next/image';

interface PredictionResult {
  prediction: 'NORMAL' | 'PNEUMONIA';
  confidence: number;
  normalConfidence: number;
  pneumoniaConfidence: number;
}

export default function PredictPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    if (!file?.type?.startsWith('image/')) {
      setError('Please upload a valid image file');
      return;
    }

    if (file?.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setSelectedFile(file);
    setError(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e?.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e?.dataTransfer?.files?.[0];
    if (file) handleFileSelect(file);
  };

  const analyzeImage = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await fetch('/api/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response?.ok) {
        throw new Error('Failed to analyze image');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Pneumonia Detection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload a chest X-ray image and let our advanced AI model analyze it for signs of pneumonia
          </p>
        </div>

        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700">{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Upload className="h-6 w-6 mr-2 text-blue-600" />
                Upload X-Ray Image
              </h2>

              {!selectedFile ? (
                <div
                  className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <Upload className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Drop your X-ray image here
                  </p>
                  <p className="text-gray-500 mb-4">
                    or click to browse files
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => document.getElementById('file-input')?.click()}
                  >
                    Select Image
                  </Button>
                  <input
                    id="file-input"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e?.target?.files?.[0] && handleFileSelect(e.target.files[0])}
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                      {preview && (
                        <Image
                          src={preview}
                          alt="Selected X-ray"
                          fill
                          className="object-contain"
                        />
                      )}
                    </div>
                    <button
                      onClick={clearSelection}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button
                      onClick={analyzeImage}
                      disabled={isLoading}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      {isLoading ? (
                        <>
                          <Brain className="h-4 w-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Brain className="h-4 w-4 mr-2" />
                          Analyze Image
                        </>
                      )}
                    </Button>
                    <Button variant="outline" onClick={clearSelection}>
                      Clear
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle2 className="h-6 w-6 mr-2 text-green-600" />
                Analysis Results
              </h2>

              {!result ? (
                <div className="text-center py-12 text-gray-500">
                  <Brain className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg">Upload an image to see AI analysis results</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Main Prediction */}
                  <div className={`p-4 rounded-lg ${
                    result?.prediction === 'PNEUMONIA' 
                      ? 'bg-red-50 border border-red-200' 
                      : 'bg-green-50 border border-green-200'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold">Prediction:</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        result?.prediction === 'PNEUMONIA'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {result?.prediction}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Confidence: {((result?.confidence ?? 0) * 100)?.toFixed(1)}%
                    </p>
                  </div>

                  {/* Detailed Scores */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900">Detailed Analysis:</h3>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Normal</span>
                        <span className="text-sm text-gray-600">
                          {((result?.normalConfidence ?? 0) * 100)?.toFixed(1)}%
                        </span>
                      </div>
                      <Progress 
                        value={(result?.normalConfidence ?? 0) * 100} 
                        className="h-3 bg-gray-200"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Pneumonia</span>
                        <span className="text-sm text-gray-600">
                          {((result?.pneumoniaConfidence ?? 0) * 100)?.toFixed(1)}%
                        </span>
                      </div>
                      <Progress 
                        value={(result?.pneumoniaConfidence ?? 0) * 100} 
                        className="h-3 bg-gray-200"
                      />
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-xs text-yellow-800">
                      <strong>Medical Disclaimer:</strong> This AI analysis is for educational and research purposes only. 
                      Always consult with a qualified healthcare professional for medical diagnosis and treatment decisions.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
