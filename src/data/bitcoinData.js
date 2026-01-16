// Generate mock Bitcoin price data
const generatePriceHistory = (days = 30) => {
  const data = [];
  const basePrice = 45000;
  const now = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const variation = (Math.random() - 0.5) * 5000;
    const price = basePrice + variation + Math.sin(i / 5) * 2000;
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price),
      volume: Math.round(Math.random() * 1000000000 + 500000000),
    });
  }
  
  return data;
};

export const bitcoinPriceData = generatePriceHistory(30);

export const getCurrentPrice = () => {
  const latest = bitcoinPriceData[bitcoinPriceData.length - 1];
  return {
    price: latest.price,
    change: ((latest.price - bitcoinPriceData[bitcoinPriceData.length - 2].price) / bitcoinPriceData[bitcoinPriceData.length - 2].price * 100).toFixed(2),
    volume24h: latest.volume,
    marketCap: 850000000000,
    high24h: latest.price * 1.05,
    low24h: latest.price * 0.95,
  };
};

export const marketStats = {
  totalVolume: 28500000000,
  dominance: 52.3,
  activeAddresses: 1250000,
  hashRate: 450,
};
