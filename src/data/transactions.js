const generateTransactions = () => {
  const types = ['Purchase', 'Sale', 'Transfer', 'Reward', 'Refund'];
  const statuses = ['Completed', 'Pending', 'Failed'];
  const transactions = [];
  
  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    date.setHours(Math.floor(Math.random() * 24));
    date.setMinutes(Math.floor(Math.random() * 60));
    
    const amount = (Math.random() * 5 + 0.01).toFixed(8);
    const price = 45000 + (Math.random() - 0.5) * 5000;
    const value = (parseFloat(amount) * price).toFixed(2);
    
    transactions.push({
      id: `TX${String(i + 1).padStart(6, '0')}`,
      type: types[Math.floor(Math.random() * types.length)],
      amount: parseFloat(amount),
      price: Math.round(price),
      value: parseFloat(value),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: date.toISOString(),
      from: `wallet_${Math.random().toString(36).substr(2, 9)}`,
      to: `wallet_${Math.random().toString(36).substr(2, 9)}`,
      fee: (Math.random() * 0.001 + 0.0001).toFixed(8),
    });
  }
  
  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const transactions = generateTransactions();
