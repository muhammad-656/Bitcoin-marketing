import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { transactions } from '../data/transactions';
import { HiSearch, HiArrowUp, HiArrowDown, HiEye } from 'react-icons/hi';

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    const colors = {
      Completed: 'bg-green-500',
      Pending: 'bg-yellow-500',
      Failed: 'bg-red-500',
    };
    return colors[status] || colors.Pending;
  };

  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = transactions.filter(transaction => {
      const matchesSearch = 
        transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.status.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = filter === 'all' || transaction.status === filter;
      
      return matchesSearch && matchesFilter;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [searchTerm, sortConfig, filter]);

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? (
      <HiArrowUp className="w-4 h-4 inline ml-1" />
    ) : (
      <HiArrowDown className="w-4 h-4 inline ml-1" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Transactions</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage Bitcoin transactions</p>
        </div>
        <div className="flex gap-2">
          {['all', 'Completed', 'Pending', 'Failed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-bitcoin-gold text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions by ID, type, or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin-gold focus:border-transparent"
          />
        </div>
      </Card>

      {/* Transactions Table */}
      <Card className="overflow-x-auto">
        <div className="min-w-full">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th
                  className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => handleSort('id')}
                >
                  Transaction ID
                  <SortIcon columnKey="id" />
                </th>
                <th
                  className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => handleSort('type')}
                >
                  Type
                  <SortIcon columnKey="type" />
                </th>
                <th
                  className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => handleSort('amount')}
                >
                  Amount (BTC)
                  <SortIcon columnKey="amount" />
                </th>
                <th
                  className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => handleSort('value')}
                >
                  Value (USD)
                  <SortIcon columnKey="value" />
                </th>
                <th
                  className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => handleSort('status')}
                >
                  Status
                  <SortIcon columnKey="status" />
                </th>
                <th
                  className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => handleSort('date')}
                >
                  Date
                  <SortIcon columnKey="date" />
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedTransactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="py-3 px-4">
                    <span className="font-mono text-sm text-gray-900 dark:text-white">
                      {transaction.id}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-900 dark:text-white">{transaction.type}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-900 dark:text-white font-semibold">
                      {transaction.amount.toFixed(8)} ₿
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-900 dark:text-white font-semibold">
                      ${transaction.value.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(transaction.status)}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                      {new Date(transaction.date).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => setSelectedTransaction(transaction)}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <HiEye className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filteredAndSortedTransactions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">No transactions found</p>
            </div>
          )}
        </div>
      </Card>

      {/* Transaction Detail Modal */}
      <Modal
        isOpen={selectedTransaction !== null}
        onClose={() => setSelectedTransaction(null)}
        title={`Transaction ${selectedTransaction?.id}`}
      >
        {selectedTransaction && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Type</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedTransaction.type}</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(selectedTransaction.status)}`}>
                  {selectedTransaction.status}
                </span>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Amount</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {selectedTransaction.amount.toFixed(8)} ₿
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Value</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  ${selectedTransaction.value.toLocaleString()}
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">From</p>
              <p className="font-mono text-sm text-gray-900 dark:text-white break-all">
                {selectedTransaction.from}
              </p>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">To</p>
              <p className="font-mono text-sm text-gray-900 dark:text-white break-all">
                {selectedTransaction.to}
              </p>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Fee</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {selectedTransaction.fee} ₿
              </p>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Date</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {new Date(selectedTransaction.date).toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Transactions;
