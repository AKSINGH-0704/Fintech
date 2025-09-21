import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Camera, Upload, X, Check, Scan, FileImage } from 'lucide-react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  category?: string;
}

interface ParsedBill {
  id: string;
  merchantName: string;
  totalAmount: number;
  date: string;
  billNumber?: string;
  lineItems: LineItem[];
  confidence: number;
}

interface OCRBillScannerProps {
  onBillParsed?: (bill: ParsedBill) => void;
}

export default function OCRBillScanner({ onBillParsed }: OCRBillScannerProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedBill, setParsedBill] = useState<ParsedBill | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setSelectedImage(result);
        console.log('Image uploaded for OCR processing');
      };
      reader.readAsDataURL(file);
    }
  };

  const captureFromCamera = () => {
    console.log('Camera capture initiated');
    setShowCamera(true);
    // TODO: remove mock functionality - integrate with camera API
    setTimeout(() => {
      const mockImageData = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=';
      setSelectedImage(mockImageData);
      setShowCamera(false);
    }, 2000);
  };

  const scanBill = async () => {
    if (!selectedImage) return;
    
    setIsProcessing(true);
    console.log('Processing bill with OCR');
    
    // TODO: remove mock functionality - integrate with OpenAI Vision API
    setTimeout(() => {
      const mockBill: ParsedBill = {
        id: Date.now().toString(),
        merchantName: 'Whole Foods Market',
        totalAmount: 87.45,
        date: new Date().toISOString().split('T')[0],
        billNumber: 'INV-2024-001234',
        lineItems: [
          {
            id: '1',
            description: 'Organic Bananas',
            quantity: 2,
            unitPrice: 3.99,
            total: 7.98,
            category: 'Groceries'
          },
          {
            id: '2',
            description: 'Almond Milk',
            quantity: 1,
            unitPrice: 4.49,
            total: 4.49,
            category: 'Groceries'
          },
          {
            id: '3',
            description: 'Chicken Breast',
            quantity: 1,
            unitPrice: 12.99,
            total: 12.99,
            category: 'Groceries'
          },
          {
            id: '4',
            description: 'Mixed Salad',
            quantity: 2,
            unitPrice: 5.99,
            total: 11.98,
            category: 'Groceries'
          }
        ],
        confidence: 0.92
      };
      
      setParsedBill(mockBill);
      onBillParsed?.(mockBill);
      setIsProcessing(false);
    }, 3000);
  };

  const confirmBill = () => {
    if (parsedBill) {
      console.log('Bill confirmed:', parsedBill);
      setSelectedImage(null);
      setParsedBill(null);
    }
  };

  const resetScanner = () => {
    setSelectedImage(null);
    setParsedBill(null);
    setShowCamera(false);
  };

  return (
    <div className="space-y-6" data-testid="ocr-scanner">
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scan className="h-5 w-5" />
            OCR Bill Scanner
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!selectedImage && !showCamera && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={captureFromCamera}
                className="h-32 border-dashed border-2"
                variant="outline"
                data-testid="button-camera-capture"
              >
                <div className="text-center">
                  <Camera className="h-8 w-8 mx-auto mb-2" />
                  <p>Capture Receipt</p>
                  <p className="text-xs text-muted-foreground">Use camera</p>
                </div>
              </Button>

              <Button
                onClick={() => fileInputRef.current?.click()}
                className="h-32 border-dashed border-2"
                variant="outline"
                data-testid="button-upload-receipt"
              >
                <div className="text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2" />
                  <p>Upload Receipt</p>
                  <p className="text-xs text-muted-foreground">Select from gallery</p>
                </div>
              </Button>
            </div>
          )}

          {showCamera && (
            <div className="text-center space-y-4">
              <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Camera className="h-12 w-12 mx-auto mb-2 animate-pulse" />
                  <p>Camera is initializing...</p>
                </div>
              </div>
              <Button onClick={() => setShowCamera(false)} variant="outline">
                Cancel
              </Button>
            </div>
          )}

          {selectedImage && !parsedBill && (
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={selectedImage}
                  alt="Receipt preview"
                  className="w-full max-h-64 object-contain rounded-lg"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={resetScanner}
                  className="absolute top-2 right-2"
                  data-testid="button-clear-image"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <Button
                onClick={scanBill}
                disabled={isProcessing}
                className="w-full"
                data-testid="button-scan-bill"
              >
                {isProcessing ? (
                  <>
                    <Scan className="h-4 w-4 mr-2 animate-spin" />
                    Scanning Receipt...
                  </>
                ) : (
                  <>
                    <FileImage className="h-4 w-4 mr-2" />
                    Scan Receipt
                  </>
                )}
              </Button>
            </div>
          )}

          <Input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* Parsed Bill Results */}
      {parsedBill && (
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Scanned Receipt</span>
              <Badge variant="secondary">
                {Math.round(parsedBill.confidence * 100)}% confidence
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium">Merchant</p>
                <p className="text-muted-foreground">{parsedBill.merchantName}</p>
              </div>
              <div>
                <p className="font-medium">Date</p>
                <p className="text-muted-foreground">{parsedBill.date}</p>
              </div>
              <div>
                <p className="font-medium">Total Amount</p>
                <p className="text-lg font-bold text-primary">${parsedBill.totalAmount}</p>
              </div>
              <div>
                <p className="font-medium">Bill Number</p>
                <p className="text-muted-foreground">{parsedBill.billNumber}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Line Items</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {parsedBill.lineItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex justify-between items-center text-sm border-b pb-2"
                    data-testid={`line-item-${item.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-medium">{item.description}</p>
                      <p className="text-muted-foreground text-xs">
                        {item.quantity} × ${item.unitPrice}
                        {item.category && (
                          <Badge variant="outline" className="ml-2 text-xs">
                            {item.category}
                          </Badge>
                        )}
                      </p>
                    </div>
                    <p className="font-medium">${item.total}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={confirmBill}
                className="flex-1"
                data-testid="button-confirm-bill"
              >
                <Check className="h-4 w-4 mr-1" />
                Confirm & Add
              </Button>
              <Button
                onClick={resetScanner}
                variant="outline"
                data-testid="button-rescan"
              >
                <X className="h-4 w-4 mr-1" />
                Rescan
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}