import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, TrendingUp, CloudRain, MessageSquare, BarChart3, Calendar } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DashboardCard from '@/components/DashboardCard';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const dashboardItems = [
    {
      title: t('cropRecommendation'),
      description: 'Get AI-powered crop suggestions based on your soil and location',
      icon: Sprout,
      to: '/crop-recommendation',
      emoji: '🌱',
      disabled: false,
    },
    {
      title: t('fertilizerGuide'),
      description: 'Optimal NPK ratios and organic fertilizer recommendations',
      icon: TrendingUp,
      to: '/fertilizer-guide',
      emoji: '💧',
      disabled: false,
    },
    {
      title: t('weather'),
      description: 'Real-time weather updates and 7-day forecasts',
      icon: CloudRain,
      to: '/weather',
      emoji: '🌦️',
      disabled: false,
    },
    {
      title: t('askExpert'),
      description: 'Get answers from agricultural experts',
      icon: MessageSquare,
      to: '/ask-expert',
      emoji: '🎤',
      disabled: false,
    },
    {
      title: 'Farm Analytics',
      description: 'Track your farm performance and insights',
      icon: BarChart3,
      to: '/analytics',
      emoji: '📊',
      disabled: true,
    },
    {
      title: 'Crop Calendar',
      description: 'Plan your agricultural activities',
      icon: Calendar,
      to: '/calendar',
      emoji: '📅',
      disabled: true,
    },
  ];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 py-12 px-4">
        <div className="container mx-auto">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="bg-gradient-hero rounded-2xl p-8 text-white shadow-large">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, {user?.name}! 👨‍🌾
              </h1>
              <p className="text-white/90 text-lg">
                {t('welcomeMessage')}
              </p>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-white/80 text-sm">State</p>
                  <p className="font-semibold text-lg">{user?.state}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-white/80 text-sm">District</p>
                  <p className="font-semibold text-lg">{user?.district}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-white/80 text-sm">Soil Type</p>
                  <p className="font-semibold text-lg">{user?.soilType}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-white/80 text-sm">Status</p>
                  <p className="font-semibold text-lg">✅ Active</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Cards */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Your Advisory Tools 🛠️</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dashboardItems.map((item, index) => (
                <DashboardCard key={index} {...item} index={index} />
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-accent/30 rounded-xl p-6 border border-border"
          >
            <h3 className="text-xl font-bold mb-4">💡 Today's Farming Tips</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">🌱</span>
                <p className="text-muted-foreground">
                  Check soil moisture before irrigation to save water and improve crop yield
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">🌦️</span>
                <p className="text-muted-foreground">
                  Monitor weather forecasts regularly to plan your agricultural activities
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">🐄</span>
                <p className="text-muted-foreground">
                  Use organic fertilizers to improve soil health and reduce chemical dependency
                </p>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
