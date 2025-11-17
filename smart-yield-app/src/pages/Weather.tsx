import { useState } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Droplets, Thermometer, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apiService } from '@/services/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LoadingSpinner from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  condition: string;
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
    rainfall: number;
  }>;
}

const Weather = () => {
  const [district, setDistrict] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!district) {
      toast.error('Please enter your district');
      return;
    }

    setLoading(true);
    try {
      const response: any = await apiService.getWeatherInfo(district);
      setWeatherData(response.data as WeatherData);
      toast.success('Weather information loaded! 🌦️');
    } catch (error) {
      toast.error('Failed to get weather information');
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return '☀️';
      case 'cloudy':
      case 'partly cloudy':
        return '⛅';
      case 'rainy':
        return '🌧️';
      default:
        return '🌤️';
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
              <CloudRain className="h-12 w-12" />
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">
              Weather Information 🌦️
            </h1>
            <p className="text-lg text-muted-foreground">
              Get real-time weather updates and forecasts for your region
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-dark shadow-large mb-8">
              <CardHeader>
                <CardTitle>Enter Your Location</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="district" className="text-sm font-medium">
                      District Name
                    </Label>
                    <Input
                      id="district"
                      type="text"
                      placeholder="Enter your district name"
                      className="mt-2 h-12 text-base"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? 'Getting Weather Data...' : 'Get Weather Information'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {loading && <LoadingSpinner />}

            {!loading && weatherData && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                {/* Current Weather */}
                <Card className="glass-dark shadow-large overflow-hidden">
                  <div className="bg-gradient-hero p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">
                      Current Weather - {district}
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="text-6xl">{getWeatherIcon(weatherData.condition)}</span>
                      <div>
                        <p className="text-5xl font-bold">{weatherData.temperature}°C</p>
                        <p className="text-xl text-white/90">{weatherData.condition}</p>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="flex items-center gap-4 bg-accent/30 rounded-lg p-4">
                        <div className="bg-primary/20 p-3 rounded-lg">
                          <Thermometer className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Temperature</p>
                          <p className="text-2xl font-bold">{weatherData.temperature}°C</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 bg-accent/30 rounded-lg p-4">
                        <div className="bg-secondary/20 p-3 rounded-lg">
                          <Droplets className="h-6 w-6 text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Humidity</p>
                          <p className="text-2xl font-bold">{weatherData.humidity}%</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 bg-accent/30 rounded-lg p-4">
                        <div className="bg-primary/20 p-3 rounded-lg">
                          <CloudRain className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Rainfall</p>
                          <p className="text-2xl font-bold">{weatherData.rainfall} mm</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Forecast */}
                <Card className="glass-dark shadow-large">
                  <CardHeader>
                    <CardTitle>3-Day Forecast</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {weatherData.forecast.map((day, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-6 text-center border-2 border-primary/20 hover:border-primary/40 transition-colors"
                        >
                          <p className="text-lg font-semibold mb-3">{day.day}</p>
                          <div className="text-5xl mb-3">{getWeatherIcon(day.condition)}</div>
                          <p className="text-3xl font-bold mb-2">{day.temp}°C</p>
                          <p className="text-sm text-muted-foreground mb-2">{day.condition}</p>
                          <div className="flex items-center justify-center gap-2 text-sm">
                            <CloudRain className="h-4 w-4 text-primary" />
                            <span>{day.rainfall} mm</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 bg-accent/30 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        💡 <strong>Farming Tip:</strong> Plan your irrigation and spraying activities based on the
                        weather forecast. Avoid applying pesticides before expected rainfall.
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

export default Weather;
