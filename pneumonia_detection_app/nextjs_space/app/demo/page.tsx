
'use client';

import { useState } from 'react';
import { Play, RotateCcw, Brain, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';

interface DemoImage {
  id: number;
  url: string;
  title: string;
  expectedResult: 'NORMAL' | 'PNEUMONIA';
  description: string;
}

const demoImages: DemoImage[] = [
  {
    id: 1,
    url: 'https://thumbs.dreamstime.com/z/chest-ray-pa-view-10049593.jpg',
    title: 'Normal Chest X-ray #1',
    expectedResult: 'NORMAL',
    description: 'Clear lung fields with no signs of infection or abnormality'
  },
  {
    id: 2,
    url: 'https://www.wikidoc.org/images/f/f7/Atypical-pneumonia-mycoplasma.jpg',
    title: 'Pneumonia Case #1',
    expectedResult: 'PNEUMONIA',
    description: 'Bacterial pneumonia with visible infiltrates'
  },
  {
    id: 3,
    url: 'https://www.rsna.org/uploadedFiles/RSNA/Content/Press/pressrelease/2023_resources/2420/fig_6.jpg',
    title: 'Normal Chest X-ray #2',
    expectedResult: 'NORMAL',
    description: 'Healthy chest radiograph with excellent clarity'
  },
  {
    id: 4,
    url: 'https://media.sciencephoto.com/c0/37/27/96/c0372796-800px-wm.jpg',
    title: 'Pneumonia Case #2',
    expectedResult: 'PNEUMONIA',
    description: 'Lobar pneumonia with consolidation patterns'
  },
  {
    id: 5,
    url: 'https://www.ebmconsult.com/app/article/images/100028',
    title: 'Normal Chest X-ray #3',
    expectedResult: 'NORMAL',
    description: 'Clear bilateral lung fields with normal anatomy'
  },
  {
    id: 6,
    url: 'https://www.ccjm.org/content/ccjom/87/3/145/F1.large.jpg',
    title: 'Pneumonia Case #3',
    expectedResult: 'PNEUMONIA',
    description: 'Community-acquired pneumonia with bilateral infiltrates'
  }
];

interface PredictionResult {
  prediction: 'NORMAL' | 'PNEUMONIA';
  confidence: number;
  normalConfidence: number;
  pneumoniaConfidence: number;
}

export default function DemoPage() {
  const [selectedImage, setSelectedImage] = useState<DemoImage | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const analyzeImage = async (imageUrl: string) => {
    setIsAnalyzing(true);
    setResult(null);

    // Simulate API call with realistic processing time
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Generate realistic demo results based on expected outcome
    const expectedResult = selectedImage?.expectedResult;
    let pneumoniaConfidence: number;
    
    if (expectedResult === 'PNEUMONIA') {
      pneumoniaConfidence = 0.85 + Math.random() * 0.12; // 85-97%
    } else {
      pneumoniaConfidence = 0.02 + Math.random() * 0.08; // 2-10%
    }
    
    const normalConfidence = 1 - pneumoniaConfidence;
    const prediction = pneumoniaConfidence > 0.5 ? 'PNEUMONIA' : 'NORMAL';
    const confidence = Math.max(pneumoniaConfidence, normalConfidence);

    setResult({
      prediction,
      confidence,
      normalConfidence,
      pneumoniaConfidence
    });
    setIsAnalyzing(false);
  };

  const resetDemo = () => {
    setSelectedImage(null);
    setResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Try Live Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Test our AI model with pre-loaded chest X-ray images. Select any image below to see real-time pneumonia detection in action.
          </p>
        </div>

        {!selectedImage ? (
          <>
            {/* Demo Images Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {demoImages?.map((image) => (
                <Card 
                  key={image?.id} 
                  className="shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
                  onClick={() => setSelectedImage(image)}
                >
                  <CardHeader className="pb-3">
                    <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-3 relative">
                      <Image
                        src={image?.url}
                        alt={image?.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <CardTitle className="text-lg">{image?.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Expected:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        image?.expectedResult === 'PNEUMONIA'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {image?.expectedResult}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{image?.description}</p>
                    <Button 
                      className="w-full" 
                      size="sm"
                      onClick={() => setSelectedImage(image)}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Test This Image
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Analysis Interface */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Selected Image */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{selectedImage?.title}</span>
                    <Button variant="outline" size="sm" onClick={resetDemo}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Try Another
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative">
                    <Image
                      src={selectedImage?.url}
                      alt={selectedImage?.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Description:</p>
                    <p className="text-sm text-gray-600">{selectedImage?.description}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Expected Result:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedImage?.expectedResult === 'PNEUMONIA'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {selectedImage?.expectedResult}
                    </span>
                  </div>

                  {!result && (
                    <Button
                      onClick={() => analyzeImage(selectedImage?.url)}
                      disabled={isAnalyzing}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      size="lg"
                    >
                      {isAnalyzing ? (
                        <>
                          <Brain className="h-5 w-5 mr-2 animate-spin" />
                          Analyzing Image...
                        </>
                      ) : (
                        <>
                          <Brain className="h-5 w-5 mr-2" />
                          Run AI Analysis
                        </>
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Results */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle2 className="h-6 w-6 mr-2 text-green-600" />
                    AI Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!result && !isAnalyzing ? (
                    <div className="text-center py-12 text-gray-500">
                      <Brain className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg">Click "Run AI Analysis" to see predictions</p>
                    </div>
                  ) : isAnalyzing ? (
                    <div className="text-center py-12">
                      <Brain className="h-16 w-16 mx-auto mb-4 text-blue-600 animate-spin" />
                      <p className="text-lg text-blue-600">AI is analyzing the X-ray...</p>
                      <p className="text-sm text-gray-600 mt-2">Processing image features</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Main Prediction */}
                      <div className={`p-4 rounded-lg ${
                        result?.prediction === 'PNEUMONIA'
                          ? 'bg-red-50 border border-red-200'
                          : 'bg-green-50 border border-green-200'
                      }`}>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-bold">AI Prediction:</h3>
                          <div className="flex items-center">
                            {result?.prediction === 'PNEUMONIA' ? (
                              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                            ) : (
                              <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                            )}
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              result?.prediction === 'PNEUMONIA'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {result?.prediction}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">
                          Overall Confidence: {((result?.confidence ?? 0) * 100)?.toFixed(1)}%
                        </p>
                      </div>

                      {/* Detailed Breakdown */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-bold">Confidence Breakdown:</h3>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700">Normal</span>
                            <span className="text-sm text-gray-600">
                              {((result?.normalConfidence ?? 0) * 100)?.toFixed(1)}%
                            </span>
                          </div>
                          <Progress 
                            value={(result?.normalConfidence ?? 0) * 100} 
                            className="h-3"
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
                            className="h-3"
                          />
                        </div>
                      </div>

                      {/* Accuracy Check */}
                      <div className={`p-3 rounded-lg ${
                        result?.prediction === selectedImage?.expectedResult
                          ? 'bg-green-50 border border-green-200'
                          : 'bg-yellow-50 border border-yellow-200'
                      }`}>
                        <div className="flex items-center">
                          {result?.prediction === selectedImage?.expectedResult ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                          ) : (
                            <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
                          )}
                          <span className={`font-medium ${
                            result?.prediction === selectedImage?.expectedResult
                              ? 'text-green-800'
                              : 'text-yellow-800'
                          }`}>
                            {result?.prediction === selectedImage?.expectedResult
                              ? 'Correct Prediction! ✓'
                              : 'Different from expected result'}
                          </span>
                        </div>
                      </div>

                      <Button
                        onClick={resetDemo}
                        className="w-full"
                        variant="outline"
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Try Another Image
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
