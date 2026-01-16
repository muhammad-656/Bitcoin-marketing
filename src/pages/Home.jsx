import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { getCurrentPrice, marketStats } from '../data/bitcoinData';
import { HiTrendingUp, HiTrendingDown, HiChartBar, HiUsers, HiLightningBolt } from 'react-icons/hi';

const Home = () => {
  const currentPrice = getCurrentPrice();
  const isPositive = parseFloat(currentPrice.change) >= 0;

  const features = [
    {
      icon: HiChartBar,
      title: 'Real-time Analytics',
      description: 'Track your marketing campaigns with live data and insights',
    },
    {
      icon: HiTrendingUp,
      title: 'Campaign Management',
      description: 'Create, manage, and optimize your Bitcoin marketing campaigns',
    },
    {
      icon: HiUsers,
      title: 'Audience Insights',
      description: 'Understand your target audience and improve engagement',
    },
    {
      icon: HiLightningBolt,
      title: 'Fast & Secure',
      description: 'Built with modern technology for speed and security',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-bitcoin-gold via-yellow-600 to-orange-600 py-20 lg:py-32">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 rounded-full mb-6">
              <span className="text-white font-bold text-4xl">₿</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
              Bitcoin Marketing Dashboard
            </h1>
            <p className="text-xl lg:text-2xl text-white text-opacity-90 mb-8">
              Powerful tools to manage, analyze, and optimize your Bitcoin marketing campaigns
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-white text-bitcoin-gold hover:bg-gray-100">
                  Get Started
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-bitcoin-gold">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Market Insights Section */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Bitcoin Market Insights
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Stay updated with the latest Bitcoin market data
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Price</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${currentPrice.price.toLocaleString()}
                  </p>
                  <div className={`flex items-center gap-1 mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? <HiTrendingUp /> : <HiTrendingDown />}
                    <span className="text-sm font-semibold">{Math.abs(parseFloat(currentPrice.change))}%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-bitcoin-gold bg-opacity-20 rounded-full flex items-center justify-center">
                  <span className="text-bitcoin-gold text-xl font-bold">₿</span>
                </div>
              </div>
            </Card>

            <Card hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">24h Volume</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${(marketStats.totalVolume / 1e9).toFixed(2)}B
                  </p>
                </div>
                <HiChartBar className="w-12 h-12 text-bitcoin-gold opacity-50" />
              </div>
            </Card>

            <Card hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Market Dominance</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {marketStats.dominance}%
                  </p>
                </div>
                <HiTrendingUp className="w-12 h-12 text-bitcoin-gold opacity-50" />
              </div>
            </Card>

            <Card hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Addresses</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {(marketStats.activeAddresses / 1e6).toFixed(2)}M
                  </p>
                </div>
                <HiUsers className="w-12 h-12 text-bitcoin-gold opacity-50" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Everything you need to succeed in Bitcoin marketing
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card hover className="h-full">
                    <div className="w-12 h-12 bg-bitcoin-gold bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-bitcoin-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-bitcoin-gold to-yellow-600">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of marketers using our platform to grow their Bitcoin campaigns
            </p>
            <Link to="/signup">
              <Button size="lg" className="bg-white text-bitcoin-gold hover:bg-gray-100">
                Create Free Account
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
