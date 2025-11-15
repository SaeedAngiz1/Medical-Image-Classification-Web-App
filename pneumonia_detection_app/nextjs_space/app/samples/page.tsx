
'use client';

import { useState } from 'react';
import { BarChart3, CheckCircle2, AlertTriangle, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

// Sample results data - in a real app, this would come from your database
const sampleResults = [
  {
    id: 1,
    imageUrl: 'https://thumbs.dreamstime.com/z/chest-ray-pa-view-10049593.jpg',
    prediction: 'NORMAL',
    confidence: 0.96,
    normalConfidence: 0.96,
    pneumoniaConfidence: 0.04,
    description: 'Clear lung fields with no signs of infection. Normal cardiac silhouette and well-defined diaphragm.',
    technicalNotes: 'No opacities or consolidation detected. Normal vascular markings.'
  },
  {
    id: 2,
    imageUrl: 'https://www.wikidoc.org/images/f/f7/Atypical-pneumonia-mycoplasma.jpg',
    prediction: 'PNEUMONIA',
    confidence: 0.91,
    normalConfidence: 0.09,
    pneumoniaConfidence: 0.91,
    description: 'Bacterial pneumonia with visible infiltrates and consolidation in the lower lobe.',
    technicalNotes: 'Ground-glass opacities and air bronchograms present, consistent with pneumonia.'
  },
  {
    id: 3,
    imageUrl: 'https://www.rsna.org/uploadedFiles/RSNA/Content/Press/pressrelease/2023_resources/2420/fig_6.jpg',
    prediction: 'NORMAL',
    confidence: 0.94,
    normalConfidence: 0.94,
    pneumoniaConfidence: 0.06,
    description: 'Healthy chest X-ray showing clear bilateral lung fields with normal anatomy.',
    technicalNotes: 'No pathological findings. Normal lung expansion and clear costophrenic angles.'
  },
  {
    id: 4,
    imageUrl: 'https://media.sciencephoto.com/c0/37/27/96/c0372796-800px-wm.jpg',
    prediction: 'PNEUMONIA',
    confidence: 0.88,
    normalConfidence: 0.12,
    pneumoniaConfidence: 0.88,
    description: 'Lobar pneumonia with characteristic opacity and consolidation patterns.',
    technicalNotes: 'Dense consolidation visible in right lower lobe with air bronchograms.'
  },
  {
    id: 5,
    imageUrl: 'https://www.ebmconsult.com/app/article/images/100028',
    prediction: 'NORMAL',
    confidence: 0.92,
    normalConfidence: 0.92,
    pneumoniaConfidence: 0.08,
    description: 'Normal chest radiograph with excellent clarity and no signs of infection.',
    technicalNotes: 'Clear lung parenchyma, normal heart size, and sharp diaphragmatic borders.'
  },
  {
    id: 6,
    imageUrl: 'https://www.ccjm.org/content/ccjom/87/3/145/F1.large.jpg',
    prediction: 'PNEUMONIA',
    confidence: 0.85,
    normalConfidence: 0.15,
    pneumoniaConfidence: 0.85,
    description: 'Community-acquired pneumonia with bilateral infiltrates and consolidation.',
    technicalNotes: 'Patchy infiltrates and increased opacity suggesting inflammatory process.'
  }
];

export default function SamplesPage() {
  const [selectedSample, setSelectedSample] = useState<typeof sampleResults[0] | null>(null);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sample Results
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore real examples of our AI model's pneumonia detection capabilities with detailed analysis
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">6</div>
              <div className="text-lg font-semibold text-gray-900">Sample Cases</div>
              <div className="text-sm text-gray-600">Analyzed chest X-rays</div>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-lg font-semibold text-gray-900">Accuracy</div>
              <div className="text-sm text-gray-600">On these samples</div>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">90%</div>
              <div className="text-lg font-semibold text-gray-900">Avg Confidence</div>
              <div className="text-sm text-gray-600">Model certainty</div>
            </CardContent>
          </Card>
        </div>

        {/* Sample Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sampleResults?.map((sample) => (
            <Card key={sample?.id} className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-3 relative">
                  <Image
                    src={sample?.imageUrl}
                    alt={`X-ray ${sample?.id}`}
                    fill
                    className="object-contain"
                  />
                </div>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg">Case #{sample?.id}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    sample?.prediction === 'PNEUMONIA'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {sample?.prediction}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Confidence</span>
                    <span className="text-sm text-gray-600">
                      {((sample?.confidence ?? 0) * 100)?.toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={(sample?.confidence ?? 0) * 100} className="h-2" />
                </div>
                
                <p className="text-sm text-gray-600 line-clamp-3">
                  {sample?.description}
                </p>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setSelectedSample(sample)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed View Modal */}
        {selectedSample && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Case #{selectedSample?.id} - Detailed Analysis</span>
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedSample(null)}
                  >
                    ×
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Image */}
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative">
                    <Image
                      src={selectedSample?.imageUrl}
                      alt={`X-ray ${selectedSample?.id}`}
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Analysis */}
                  <div className="space-y-4">
                    <div className={`p-4 rounded-lg ${
                      selectedSample?.prediction === 'PNEUMONIA'
                        ? 'bg-red-50 border border-red-200'
                        : 'bg-green-50 border border-green-200'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold">AI Prediction:</h3>
                        <div className="flex items-center">
                          {selectedSample?.prediction === 'PNEUMONIA' ? (
                            <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                          ) : (
                            <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                          )}
                          <span className={`font-medium ${
                            selectedSample?.prediction === 'PNEUMONIA'
                              ? 'text-red-800'
                              : 'text-green-800'
                          }`}>
                            {selectedSample?.prediction}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">
                        Overall Confidence: {((selectedSample?.confidence ?? 0) * 100)?.toFixed(1)}%
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-lg font-bold">Confidence Breakdown:</h3>
                      
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Normal</span>
                          <span className="text-sm text-gray-600">
                            {((selectedSample?.normalConfidence ?? 0) * 100)?.toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={(selectedSample?.normalConfidence ?? 0) * 100} className="h-3" />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Pneumonia</span>
                          <span className="text-sm text-gray-600">
                            {((selectedSample?.pneumoniaConfidence ?? 0) * 100)?.toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={(selectedSample?.pneumoniaConfidence ?? 0) * 100} className="h-3" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold mb-2">Clinical Description:</h3>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {selectedSample?.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold mb-2">Technical Notes:</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {selectedSample?.technicalNotes}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
