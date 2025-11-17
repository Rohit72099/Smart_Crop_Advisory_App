import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Droplet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apiService } from '@/services/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LoadingSpinner from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';

const crops = ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Maize', 'Bajra', 'Jowar'];

interface FertilizerData {
  crop: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  organic: string;
}

const FertilizerGuide = () => {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [fertilizerData, setFertilizerData] = useState<FertilizerData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCrop) {
      toast.error('Please select a crop');
      return;
    }

    setLoading(true);
    try {
      const response: any = await apiService.getFertilizerGuide(selectedCrop);
      setFertilizerData(response.data as FertilizerData);
      toast.success('Fertilizer recommendations generated! 💧');
    } catch (error) {
      toast.error('Failed to get fertilizer guide');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="bg-gradient-secondary p-4 rounded-2xl text-white w-fit mx-auto mb-4">
              <Droplet className="h-12 w-12" />
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">
              Fertilizer Guide 💧
            </h1>
            <p className="text-lg text-muted-foreground">
              Get optimal NPK ratios and organic fertilizer recommendations
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-dark shadow-large mb-8">
              <CardHeader>
                <CardTitle>Select Your Crop</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="crop" className="text-sm font-medium">
                      Crop Type
                    </Label>
                    <Select onValueChange={setSelectedCrop} value={selectedCrop}>
                      <SelectTrigger className="mt-2 h-12">
                        <SelectValue placeholder="Select crop for fertilizer recommendation" />
                      </SelectTrigger>
                      <SelectContent>
                        {crops.map((crop) => (
                          <SelectItem key={crop} value={crop}>
                            {crop}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? 'Getting Recommendations...' : 'Get Fertilizer Guide'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {loading && <LoadingSpinner />}

            {!loading && fertilizerData && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <Card className="glass-dark shadow-large">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-primary" />
                      NPK Requirements for {fertilizerData.crop}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-primary/10 rounded-lg p-6 text-center border-2 border-primary/20">
                        <div className="text-4xl font-bold text-primary mb-2">N</div>
                        <p className="text-sm text-muted-foreground mb-2">Nitrogen</p>
                        <p className="text-xl font-semibold">{fertilizerData.nitrogen}</p>
                      </div>
                      
                      <div className="bg-secondary/10 rounded-lg p-6 text-center border-2 border-secondary/20">
                        <div className="text-4xl font-bold text-secondary mb-2">P</div>
                        <p className="text-sm text-muted-foreground mb-2">Phosphorus</p>
                        <p className="text-xl font-semibold">{fertilizerData.phosphorus}</p>
                      </div>
                      
                      <div className="bg-accent rounded-lg p-6 text-center border-2 border-primary/20">
                        <div className="text-4xl font-bold text-primary mb-2">K</div>
                        <p className="text-sm text-muted-foreground mb-2">Potassium</p>
                        <p className="text-xl font-semibold">{fertilizerData.potassium}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-dark shadow-large">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Droplet className="h-6 w-6 text-secondary" />
                      Organic Fertilizer Recommendation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-secondary/10 rounded-lg p-6 border-2 border-secondary/20">
                      <p className="text-2xl font-bold text-secondary mb-2">{fertilizerData.organic}</p>
                      <p className="text-muted-foreground">
                        Apply organic manure to improve soil structure and microbial activity
                      </p>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="bg-accent/30 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">🌱 Application Tips:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Apply fertilizers in split doses for better nutrient uptake</li>
                          <li>• Ensure soil moisture is adequate before fertilizer application</li>
                          <li>• Mix organic and chemical fertilizers for balanced nutrition</li>
                          <li>• Apply fertilizers 5-7 cm away from plant base to avoid root burn</li>
                        </ul>
                      </div>

                      <div className="bg-primary/10 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">⚠️ Important Precautions:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Always conduct soil testing before fertilizer application</li>
                          <li>• Avoid over-fertilization as it can harm crops and soil</li>
                          <li>• Use protective gear when handling chemical fertilizers</li>
                          <li>• Store fertilizers in a cool, dry place away from moisture</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FertilizerGuide;
