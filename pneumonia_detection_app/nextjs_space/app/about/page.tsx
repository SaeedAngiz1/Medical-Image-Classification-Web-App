
import { Brain, Layers, BarChart3, Target, Clock, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Our AI Model
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn about the deep learning architecture and technology behind our pneumonia detection system
          </p>
        </div>

        {/* Model Architecture */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Brain className="h-7 w-7 mr-3 text-blue-600" />
                Model Architecture
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Base Architecture: ResNet50</h3>
                <p className="text-gray-600">
                  Our model is built on the ResNet50 architecture, a powerful deep neural network 
                  with 50 layers that excels at image classification tasks.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Transfer Learning Approach</h3>
                <p className="text-gray-600">
                  We used transfer learning, starting with weights pre-trained on ImageNet, 
                  then fine-tuned specifically for medical chest X-ray analysis.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Custom Classification Head</h3>
                <p className="text-gray-600">
                  Added specialized layers optimized for binary classification (Normal vs Pneumonia) 
                  with dropout regularization to prevent overfitting.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Layers className="h-7 w-7 mr-3 text-green-600" />
                Training Process
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Dataset</h3>
                <p className="text-gray-600">
                  Trained on a large dataset of chest X-ray images with expert medical annotations, 
                  including both normal and pneumonia cases.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Data Augmentation</h3>
                <p className="text-gray-600">
                  Applied rotation, scaling, and brightness adjustments to increase model 
                  robustness and prevent overfitting.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Optimization</h3>
                <p className="text-gray-600">
                  Used Adam optimizer with learning rate scheduling and early stopping 
                  to achieve optimal performance.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card className="shadow-lg mb-12">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <BarChart3 className="h-7 w-7 mr-3 text-purple-600" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">94%</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Accuracy</div>
                <div className="text-sm text-gray-600">Overall classification accuracy on test set</div>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Sensitivity</div>
                <div className="text-sm text-gray-600">Correctly identifying pneumonia cases</div>
              </div>
              <div className="text-center p-6 bg-orange-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-2">95%</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Specificity</div>
                <div className="text-sm text-gray-600">Correctly identifying normal cases</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-6 w-6 mr-2 text-red-600" />
                Precision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                High precision in identifying pneumonia cases, minimizing false positives 
                to reduce unnecessary medical interventions.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-6 w-6 mr-2 text-blue-600" />
                Speed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Optimized for fast inference, providing results in seconds to support 
                real-time clinical decision making.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-6 w-6 mr-2 text-green-600" />
                Reliability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Consistent performance across diverse X-ray images with robust 
                preprocessing and validation techniques.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Technical Implementation */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Technical Implementation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Image Preprocessing Pipeline</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Input image validation and format checking</li>
                  <li>Resize to 224×224 pixels (ResNet50 input requirement)</li>
                  <li>Normalize pixel values to [0, 1] range</li>
                  <li>Apply mean subtraction and standard deviation scaling</li>
                  <li>Convert to appropriate tensor format for model input</li>
                </ol>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Model Architecture Details</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Base:</strong> ResNet50 (pre-trained on ImageNet)</li>
                  <li><strong>Input Layer:</strong> 224×224×3 RGB images</li>
                  <li><strong>Feature Extraction:</strong> Convolutional layers with residual connections</li>
                  <li><strong>Global Average Pooling:</strong> Reduces spatial dimensions</li>
                  <li><strong>Dense Layers:</strong> 512 units with ReLU activation + Dropout (0.5)</li>
                  <li><strong>Output Layer:</strong> 2 units with Softmax for binary classification</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Training Configuration</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Optimizer:</strong> Adam (lr=0.0001)<br />
                    <strong>Loss Function:</strong> Binary Crossentropy<br />
                    <strong>Batch Size:</strong> 32<br />
                    <strong>Epochs:</strong> 50 with Early Stopping
                  </div>
                  <div>
                    <strong>Validation Split:</strong> 20%<br />
                    <strong>Data Augmentation:</strong> Rotation, Zoom, Flip<br />
                    <strong>Regularization:</strong> Dropout, L2<br />
                    <strong>Callbacks:</strong> ModelCheckpoint, ReduceLROnPlateau
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
