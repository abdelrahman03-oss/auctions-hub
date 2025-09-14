import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  Upload, 
  X, 
  CheckCircle, 
  Camera, 
  Package,
  DollarSign,
  Calendar,
  Tag,
  FileText,
  MapPin,
  Truck,
  Shield,
  AlertTriangle,
  Star
} from 'lucide-react';

interface AddProductProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AddProduct({ user, onNavigate, onLogout }: AddProductProps) {
  const [step, setStep] = useState(1);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const imageInputRef = useRef<HTMLInputElement>(null);
  
  const [productData, setProductData] = useState({
    title: '',
    category: '',
    condition: '',
    description: '',
    startingPrice: '',
    reservePrice: '',
    estimatedValue: '',
    location: '',
    pickupLocation: '',
    auctionDuration: '',
    specifications: {} as Record<string, string>,
    tags: [] as string[],
    shippingOptions: [] as string[]
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const categories = [
    { value: 'accident-cars', label: 'Accident Car Lots', icon: '🚗' },
    { value: 'real-estate', label: 'Real Estate', icon: '🏠' },
    { value: 'seized-assets', label: 'Seized Assets', icon: '⚖️' },
    { value: 'electronics', label: 'Electronics', icon: '📱' },
    { value: 'furniture', label: 'Furniture', icon: '🪑' },
    { value: 'jewelry', label: 'Jewelry & Watches', icon: '💎' },
    { value: 'machinery', label: 'Machinery & Equipment', icon: '⚙️' },
    { value: 'art', label: 'Art & Collectibles', icon: '🎨' }
  ];

  const conditions = [
    { value: 'new', label: 'New', description: 'Brand new, unused item' },
    { value: 'like-new', label: 'Like New', description: 'Barely used, excellent condition' },
    { value: 'good', label: 'Good', description: 'Used with minor wear' },
    { value: 'fair', label: 'Fair', description: 'Used with visible wear' },
    { value: 'damaged', label: 'Damaged', description: 'Needs repair or has defects' },
    { value: 'parts', label: 'For Parts', description: 'Not working, for parts only' }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      return validTypes.includes(file.type) && file.size <= maxSize;
    });
    
    if (validFiles.length !== files.length) {
      alert('Some files were skipped. Please upload only JPG/PNG files under 10MB.');
    }
    
    setUploadedImages(prev => [...prev, ...validFiles].slice(0, 10)); // Max 10 images
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleInputChange = (field: string, value: string) => {
    setProductData(prev => ({ ...prev, [field]: value }));
  };

  const addSpecification = (key: string, value: string) => {
    if (key && value) {
      setProductData(prev => ({
        ...prev,
        specifications: { ...prev.specifications, [key]: value }
      }));
    }
  };

  const removeSpecification = (key: string) => {
    setProductData(prev => {
      const newSpecs = { ...prev.specifications };
      delete newSpecs[key];
      return { ...prev, specifications: newSpecs };
    });
  };

  const addTag = (tag: string) => {
    if (tag && !productData.tags.includes(tag)) {
      setProductData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const removeTag = (tagToRemove: string) => {
    setProductData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Submit product
      alert('Product added successfully!');
      onNavigate('seller-dashboard');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Basic Information</h2>
              <p className="text-gray-600">Tell us about your product</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Product Title *</Label>
                <Input
                  id="title"
                  value={productData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter a descriptive title for your product"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={productData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <div className="flex items-center">
                          <span className="mr-2">{cat.icon}</span>
                          {cat.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="condition">Condition *</Label>
                <Select value={productData.condition} onValueChange={(value) => handleInputChange('condition', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {conditions.map((cond) => (
                      <SelectItem key={cond.value} value={cond.value}>
                        <div>
                          <div className="font-medium">{cond.label}</div>
                          <div className="text-sm text-gray-500">{cond.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={productData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Provide detailed description including any defects, history, or special features"
                  rows={4}
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Current Location *</Label>
                  <Input
                    id="location"
                    value={productData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="City, Egypt"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="pickupLocation">Pickup Location</Label>
                  <Input
                    id="pickupLocation"
                    value={productData.pickupLocation}
                    onChange={(e) => handleInputChange('pickupLocation', e.target.value)}
                    placeholder="Specific address or warehouse"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Product Images</h2>
              <p className="text-gray-600">Upload high-quality images of your product</p>
            </div>

            <div className="space-y-4">
              {/* Image Upload Area */}
              <div 
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => imageInputRef.current?.click()}
              >
                <input
                  ref={imageInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Camera className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium mb-2">Upload Product Images</h3>
                <p className="text-gray-600 mb-4">Drag and drop images or click to browse</p>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Choose Images
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  Maximum 10 images, 10MB each. JPG, PNG formats supported.
                </p>
              </div>

              {/* Uploaded Images Grid */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {uploadedImages.map((file, index) => (
                    <motion.div
                      key={index}
                      className="relative group"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Product ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {index === 0 && (
                        <Badge className="absolute top-2 left-2 bg-blue-500">
                          <Star className="w-3 h-3 mr-1" />
                          Main
                        </Badge>
                      )}
                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeImage(index)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Image Requirements */}
              <Alert>
                <Camera className="w-4 h-4" />
                <AlertDescription>
                  <strong>Photography Tips:</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• Take photos in good lighting conditions</li>
                    <li>• Show multiple angles and any defects clearly</li>
                    <li>• Include close-up shots of important details</li>
                    <li>• First image will be used as the main product image</li>
                  </ul>
                </AlertDescription>
              </Alert>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Pricing & Auction Settings</h2>
              <p className="text-gray-600">Set your pricing strategy and auction duration</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="startingPrice">Starting Price (EGP) *</Label>
                  <Input
                    id="startingPrice"
                    type="number"
                    value={productData.startingPrice}
                    onChange={(e) => handleInputChange('startingPrice', e.target.value)}
                    placeholder="1000"
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Minimum bidding amount</p>
                </div>

                <div>
                  <Label htmlFor="reservePrice">Reserve Price (EGP)</Label>
                  <Input
                    id="reservePrice"
                    type="number"
                    value={productData.reservePrice}
                    onChange={(e) => handleInputChange('reservePrice', e.target.value)}
                    placeholder="5000"
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Minimum acceptable selling price</p>
                </div>

                <div>
                  <Label htmlFor="estimatedValue">Estimated Value (EGP)</Label>
                  <Input
                    id="estimatedValue"
                    type="number"
                    value={productData.estimatedValue}
                    onChange={(e) => handleInputChange('estimatedValue', e.target.value)}
                    placeholder="8000"
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Market value estimate</p>
                </div>
              </div>

              <div>
                <Label htmlFor="auctionDuration">Auction Duration *</Label>
                <Select value={productData.auctionDuration} onValueChange={(value) => handleInputChange('auctionDuration', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select auction duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 Days</SelectItem>
                    <SelectItem value="5">5 Days</SelectItem>
                    <SelectItem value="7">7 Days (Recommended)</SelectItem>
                    <SelectItem value="10">10 Days</SelectItem>
                    <SelectItem value="14">14 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Shipping Options */}
              <div>
                <Label>Shipping & Delivery Options</Label>
                <div className="mt-2 space-y-2">
                  {[
                    { value: 'pickup', label: 'Buyer Pickup Only', icon: <MapPin className="w-4 h-4" /> },
                    { value: 'local', label: 'Local Delivery Available', icon: <Truck className="w-4 h-4" /> },
                    { value: 'nationwide', label: 'Nationwide Shipping', icon: <Package className="w-4 h-4" /> }
                  ].map((option) => (
                    <motion.div
                      key={option.value}
                      className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                        productData.shippingOptions.includes(option.value) 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => {
                        const isSelected = productData.shippingOptions.includes(option.value);
                        const newOptions = isSelected
                          ? productData.shippingOptions.filter(opt => opt !== option.value)
                          : [...productData.shippingOptions, option.value];
                        setProductData(prev => ({ ...prev, shippingOptions: newOptions }));
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center">
                        {option.icon}
                        <span className="ml-2">{option.label}</span>
                        {productData.shippingOptions.includes(option.value) && (
                          <CheckCircle className="w-4 h-4 ml-auto text-blue-500" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Pricing Strategy Tips */}
              <Alert className="border-blue-200 bg-blue-50">
                <DollarSign className="w-4 h-4 text-blue-600" />
                <AlertDescription className="text-blue-800">
                  <strong>Pricing Tips:</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• Set starting price 30-50% below market value to attract bidders</li>
                    <li>• Reserve price protects you from selling too low</li>
                    <li>• Research similar items to price competitively</li>
                  </ul>
                </AlertDescription>
              </Alert>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Review & Publish</h2>
              <p className="text-gray-600">Review your product details before publishing</p>
            </div>

            {/* Product Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="w-5 h-5 mr-2" />
                  Product Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Images */}
                  <div>
                    <h4 className="font-medium mb-2">Images ({uploadedImages.length})</h4>
                    {uploadedImages.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2">
                        {uploadedImages.slice(0, 4).map((file, index) => (
                          <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                            <img
                              src={URL.createObjectURL(file)}
                              alt={`Product ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-gray-500 text-sm">No images uploaded</div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-lg">{productData.title || 'Product Title'}</h4>
                      <Badge variant="outline">
                        {categories.find(c => c.value === productData.category)?.label || 'No Category'}
                      </Badge>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-600">Condition: </span>
                      <span className="font-medium">
                        {conditions.find(c => c.value === productData.condition)?.label || 'Not specified'}
                      </span>
                    </div>

                    <div>
                      <span className="text-sm text-gray-600">Starting Price: </span>
                      <span className="font-bold text-green-600">
                        EGP {productData.startingPrice || '0'}
                      </span>
                    </div>

                    {productData.reservePrice && (
                      <div>
                        <span className="text-sm text-gray-600">Reserve Price: </span>
                        <span className="font-medium">EGP {productData.reservePrice}</span>
                      </div>
                    )}

                    <div>
                      <span className="text-sm text-gray-600">Auction Duration: </span>
                      <span className="font-medium">{productData.auctionDuration} days</span>
                    </div>

                    <div>
                      <span className="text-sm text-gray-600">Location: </span>
                      <span>{productData.location || 'Not specified'}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-gray-600 text-sm">
                    {productData.description || 'No description provided'}
                  </p>
                </div>

                {productData.shippingOptions.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Shipping Options</h4>
                    <div className="flex flex-wrap gap-2">
                      {productData.shippingOptions.map((option) => (
                        <Badge key={option} variant="secondary">
                          {option === 'pickup' ? 'Buyer Pickup' :
                           option === 'local' ? 'Local Delivery' : 'Nationwide Shipping'}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Publishing Options */}
            <Card>
              <CardHeader>
                <CardTitle>Publishing Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Publish Immediately</h4>
                    <p className="text-sm text-gray-600">Auction will start immediately after approval</p>
                  </div>
                  <input type="radio" name="publish" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Save as Draft</h4>
                    <p className="text-sm text-gray-600">Save for later editing and publishing</p>
                  </div>
                  <input type="radio" name="publish" />
                </div>

                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    Your product will be reviewed by our team before going live. This typically takes 2-4 hours during business hours.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="add-product" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Step {step} of {totalSteps}</span>
              <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Content */}
          <Card>
            <CardContent className="p-8">
              {renderStep()}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button 
                  variant="outline" 
                  onClick={() => step > 1 ? setStep(step - 1) : onNavigate('seller-dashboard')}
                >
                  {step === 1 ? 'Cancel' : 'Previous'}
                </Button>
                
                <Button onClick={handleNext}>
                  {step === totalSteps ? 'Publish Product' : 'Continue'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}