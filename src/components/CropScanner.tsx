import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, X, RefreshCw } from 'lucide-react';

interface CropScannerProps {
  onClose: () => void;
  onScanComplete: (result: ScanResult) => void;
}

interface ScanResult {
  disease: string;
  confidence: number;
  recommendations: string[];
}

const CropScanner: React.FC<CropScannerProps> = ({ onClose, onScanComplete }) => {
  const webcamRef = useRef<Webcam>(null);
  const [isScanning, setIsScanning] = useState(false);

  const captureImage = useCallback(async () => {
    if (!webcamRef.current) return;

    setIsScanning(true);
    const imageSrc = webcamRef.current.getScreenshot();
    
    if (imageSrc) {
      // Simulate analysis delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock analysis result
      const diseases = ['Healthy', 'Leaf Spot', 'Rust', 'Blight', 'Powdery Mildew'];
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      
      const scanResult: ScanResult = {
        disease: randomDisease,
        confidence: Math.random() * 0.4 + 0.6, // 60-100% confidence
        recommendations: [
          'Monitor crop health regularly',
          'Ensure proper irrigation',
          'Consider organic treatments',
          'Consult local agricultural expert if needed'
        ]
      };

      onScanComplete(scanResult);
    }

    setIsScanning(false);
  }, [onScanComplete]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center">
            <Camera className="h-5 w-5 mr-2 text-emerald-600" />
            Plant Health Scanner
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-4">
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full h-full object-cover"
            />
            {isScanning && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <RefreshCw className="h-8 w-8 text-white animate-spin" />
              </div>
            )}
          </div>

          <div className="mt-4 flex justify-center space-x-4">
            <button
              onClick={captureImage}
              disabled={isScanning}
              className="btn-primary flex items-center"
            >
              <Camera size={18} className="mr-2" />
              {isScanning ? 'Analyzing...' : 'Capture & Analyze'}
            </button>
          </div>

          <div className="mt-4 text-sm text-gray-500">
            <p>Position the plant clearly in the camera view for best results.</p>
            <p className="mt-1">Our system will analyze the image and provide basic health assessment with recommendations.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropScanner;