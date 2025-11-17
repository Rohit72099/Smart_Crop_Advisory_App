import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sprout, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { apiService } from '@/services/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LoadingSpinner from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';

const states = ['Maharashtra', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Karnataka'];
const soilTypes = ['Black Soil', 'Red Soil', 'Alluvial Soil', 'Clay Soil', 'Loamy Soil', 'Sandy Soil'];

interface Crop {
  name: string;
  season: string;
  waterRequirement: string;
  duration: string;
  yield: string;
}

const CropRecommendation = () => {
  const [soilType, setSoilType] = useState('');
  const [state, setState] = useState('');
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!soilType || !state) {
      toast.error('Please select both soil type and state');
      return;
    }

    setLoading(true);
    try {
      const response: any = await apiService.getCropRecommendations(soilType, state);
      setCrops(response.data as Crop[]);
      toast.success('Crop recommendations generated! 🌾');
    } catch (error) {
      toast.error('Failed to get recommendations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="bg-gradient-primary p-4 rounded-2xl text-white w-fit mx-auto mb-4">
              <Sprout className="h-12 w-12" />
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">
              Crop Recommendation System 🌱
            </h1>
            <p className="text-lg text-muted-foreground">
              Get AI-powered crop suggestions based on your soil and location
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-dark shadow-large mb-8">
              <CardHeader>
                <CardTitle>Enter Your Farm Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="soilType" className="text-sm font-medium">
                        Soil Type
                      </Label>
                      <Select onValueChange={setSoilType} value={soilType}>
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Select your soil type" />
                        </SelectTrigger>
                        <SelectContent>
                          {soilTypes.map((soil) => (
                            <SelectItem key={soil} value={soil}>
                              {soil}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="state" className="text-sm font-medium">
                        State
                      </Label>
                      <Select onValueChange={setState} value={state}>
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Select your state" />
                        </SelectTrigger>
                        <SelectContent>
                          {states.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? (
                      'Getting Recommendations...'
                    ) : (
                      <>
                        <Search className="mr-2 h-5 w-5" />
                        Get Crop Recommendations
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {loading && <LoadingSpinner />}

            {!loading && crops.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="glass-dark shadow-large">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      Recommended Crops 🌾
                      <span className="text-sm font-normal text-muted-foreground">
                        ({crops.length} crops found)
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Crop Name</TableHead>
                            <TableHead>Season</TableHead>
                            <TableHead>Water Requirement</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Expected Yield</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {crops.map((crop, index) => (
                            <TableRow key={index} className="hover:bg-accent/50">
                              <TableCell className="font-semibold">{crop.name}</TableCell>
                              <TableCell>{crop.season}</TableCell>
                              <TableCell>{crop.waterRequirement}</TableCell>
                              <TableCell>{crop.duration}</TableCell>
                              <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  crop.yield === 'High' ? 'bg-primary/20 text-primary' :
                                  crop.yield === 'Medium' ? 'bg-secondary/20 text-secondary' :
                                  'bg-muted text-muted-foreground'
                                }`}>
                                  {crop.yield}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="mt-6 bg-accent/30 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        💡 <strong>Tip:</strong> Consider crop rotation to maintain soil health and prevent pest buildup.
                        Diversifying crops also helps in managing market risks.
                      </p>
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

export default CropRecommendation;
