import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import { campaigns } from '../data/campaigns';
import {
  HiEye,
  HiPencil,
  HiTrash,
  HiPlay,
  HiPause,
  HiPlus,
  HiSearch,
  HiFilter,
  HiSortAscending,
  HiSortDescending,
  HiViewGrid,
  HiViewList,
  HiDownload,
  HiCheck,
  HiX
} from 'react-icons/hi';

const Campaigns = () => {
  const [campaignsList, setCampaignsList] = useState(campaigns);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Stats calculations
  const stats = useMemo(() => {
    const total = campaignsList.length;
    const active = campaignsList.filter(c => c.status === 'active').length;
    const totalBudget = campaignsList.reduce((sum, c) => sum + c.budget, 0);
    const totalSpent = campaignsList.reduce((sum, c) => sum + c.spent, 0);
    const totalImpressions = campaignsList.reduce((sum, c) => sum + c.impressions, 0);
    const totalConversions = campaignsList.reduce((sum, c) => sum + c.conversions, 0);

    return {
      total,
      active,
      totalBudget,
      totalSpent,
      totalImpressions,
      totalConversions,
      avgRoi: totalSpent > 0 ? ((totalConversions * 100) / totalSpent).toFixed(2) : 0
    };
  }, [campaignsList]);

  // Filtered and sorted campaigns
  const processedCampaigns = useMemo(() => {
    let filtered = campaignsList.filter(campaign => {
      const matchesFilter = filter === 'all' || campaign.status === filter;
      const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });

    filtered.sort((a, b) => {
      let aValue, bValue;
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'budget':
          aValue = a.budget;
          bValue = b.budget;
          break;
        case 'spent':
          aValue = a.spent;
          bValue = b.spent;
          break;
        case 'impressions':
          aValue = a.impressions;
          bValue = b.impressions;
          break;
        case 'conversions':
          aValue = a.conversions;
          bValue = b.conversions;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [campaignsList, filter, searchTerm, sortBy, sortOrder]);

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-500',
      paused: 'bg-yellow-500',
      completed: 'bg-blue-500',
      draft: 'bg-gray-500',
    };
    return colors[status] || colors.draft;
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(campaignsList);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setCampaignsList(items);
  };

  const toggleCampaignStatus = (id) => {
    setCampaignsList(campaignsList.map(campaign =>
      campaign.id === id
        ? { ...campaign, status: campaign.status === 'active' ? 'paused' : 'active' }
        : campaign
    ));
  };

  const deleteCampaign = (id) => {
    setCampaignsList(campaignsList.filter(c => c.id !== id));
    setSelectedCampaigns(selectedCampaigns.filter(id => id !== id));
  };

  const toggleCampaignSelection = (id) => {
    setSelectedCampaigns(prev =>
      prev.includes(id)
        ? prev.filter(campaignId => campaignId !== id)
        : [...prev, id]
    );
  };

  const bulkAction = (action) => {
    setCampaignsList(campaignsList.map(campaign =>
      selectedCampaigns.includes(campaign.id)
        ? action === 'activate' ? { ...campaign, status: 'active' }
          : action === 'pause' ? { ...campaign, status: 'paused' }
          : action === 'delete' ? null : campaign
        : campaign
    ).filter(Boolean));
    setSelectedCampaigns([]);
  };

  const exportCampaigns = () => {
    const dataStr = JSON.stringify(processedCampaigns, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'campaigns-export.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Campaigns</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage and optimize your marketing campaigns</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2"
          >
            <HiPlus className="w-4 h-4" />
            New Campaign
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={exportCampaigns}
            className="flex items-center gap-2"
          >
            <HiDownload className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Campaigns</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
            </div>
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <HiViewGrid className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Campaigns</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.active}</p>
            </div>
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <HiPlay className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">${stats.totalBudget.toLocaleString()}</p>
            </div>
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <HiCheck className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg. ROI</p>
              <p className="text-2xl font-bold text-bitcoin-gold">{stats.avgRoi}%</p>
            </div>
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <HiSortAscending className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Controls */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
              <option value="draft">Draft</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name">Name</option>
              <option value="budget">Budget</option>
              <option value="spent">Spent</option>
              <option value="impressions">Impressions</option>
              <option value="conversions">Conversions</option>
              <option value="status">Status</option>
            </select>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center gap-2"
            >
              {sortOrder === 'asc' ? <HiSortAscending className="w-4 h-4" /> : <HiSortDescending className="w-4 h-4" />}
              {sortOrder === 'asc' ? 'Asc' : 'Desc'}
            </Button>

            <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <HiViewGrid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <HiViewList className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedCampaigns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700 dark:text-blue-300">
                {selectedCampaigns.length} campaign{selectedCampaigns.length > 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => bulkAction('activate')}
                  className="flex items-center gap-2"
                >
                  <HiPlay className="w-4 h-4" />
                  Activate
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => bulkAction('pause')}
                  className="flex items-center gap-2"
                >
                  <HiPause className="w-4 h-4" />
                  Pause
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => bulkAction('delete')}
                  className="flex items-center gap-2"
                >
                  <HiTrash className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </Card>

      {/* Campaigns Display */}
      {viewMode === 'grid' ? (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="campaigns" direction="horizontal">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {processedCampaigns.map((campaign, index) => (
                    <Draggable key={campaign.id} draggableId={String(campaign.id)} index={index}>
                      {(provided, snapshot) => (
                        <motion.div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{
                            opacity: 1,
                            scale: snapshot.isDragging ? 1.05 : 1,
                          }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Card
                            hover
                            className={`h-full ${snapshot.isDragging ? 'shadow-2xl' : ''} ${selectedCampaigns.includes(campaign.id) ? 'ring-2 ring-blue-500' : ''}`}
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={selectedCampaigns.includes(campaign.id)}
                                  onChange={() => toggleCampaignSelection(campaign.id)}
                                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                />
                                <span className={`w-2 h-2 rounded-full ${getStatusColor(campaign.status)}`} />
                                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                                  {campaign.status}
                                </span>
                              </div>
                            </div>

                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                {campaign.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                                {campaign.description}
                              </p>

                              <div className="space-y-3 mb-4">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600 dark:text-gray-400">Budget</span>
                                  <span className="font-semibold text-gray-900 dark:text-white">
                                    ${campaign.budget.toLocaleString()}
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                                    transition={{ duration: 1 }}
                                    className="bg-bitcoin-gold h-2 rounded-full"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                  <div>
                                    <p className="text-gray-600 dark:text-gray-400">Impressions</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                      {campaign.impressions.toLocaleString()}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-gray-600 dark:text-gray-400">Conversions</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                      {campaign.conversions.toLocaleString()}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                                <button
                                  onClick={() => setSelectedCampaign(campaign)}
                                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors text-sm font-medium"
                                >
                                  <HiEye className="w-4 h-4" />
                                  View
                                </button>
                                <button
                                  onClick={() => toggleCampaignStatus(campaign.id)}
                                  className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                                    campaign.status === 'active'
                                      ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 hover:bg-yellow-200 dark:hover:bg-yellow-800'
                                      : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800'
                                  }`}
                                >
                                  {campaign.status === 'active' ? (
                                    <>
                                      <HiPause className="w-4 h-4" />
                                      Pause
                                    </>
                                  ) : (
                                    <>
                                      <HiPlay className="w-4 h-4" />
                                      Activate
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </Card>
                        </motion.div>
                      )}
                    </Draggable>
                  ))}
                </AnimatePresence>
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        /* List View */
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      checked={selectedCampaigns.length === processedCampaigns.length && processedCampaigns.length > 0}
                      onChange={() => {
                        if (selectedCampaigns.length === processedCampaigns.length) {
                          setSelectedCampaigns([]);
                        } else {
                          setSelectedCampaigns(processedCampaigns.map(c => c.id));
                        }
                      }}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Campaign</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Budget</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Spent</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Impressions</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Conversions</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {processedCampaigns.map((campaign) => (
                  <tr key={campaign.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${selectedCampaigns.includes(campaign.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedCampaigns.includes(campaign.id)}
                        onChange={() => toggleCampaignSelection(campaign.id)}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{campaign.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{campaign.description}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        campaign.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                        campaign.status === 'paused' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                        campaign.status === 'completed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      ${campaign.budget.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      ${campaign.spent.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {campaign.impressions.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {campaign.conversions.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedCampaign(campaign)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          <HiEye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => toggleCampaignStatus(campaign.id)}
                          className={campaign.status === 'active' ? 'text-yellow-600 hover:text-yellow-900 dark:text-yellow-400 dark:hover:text-yellow-300' : 'text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300'}
                        >
                          {campaign.status === 'active' ? <HiPause className="w-5 h-5" /> : <HiPlay className="w-5 h-5" />}
                        </button>
                        <button
                          onClick={() => deleteCampaign(campaign.id)}
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                        >
                          <HiTrash className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Campaign Detail Modal */}
      <Modal
        isOpen={selectedCampaign !== null}
        onClose={() => setSelectedCampaign(null)}
        title={selectedCampaign?.name}
        size="lg"
      >
        {selectedCampaign && (
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${getStatusColor(selectedCampaign.status)}`} />
              <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase">
                {selectedCampaign.status}
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-400">{selectedCampaign.description}</p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Budget</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${selectedCampaign.budget.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Spent</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${selectedCampaign.spent.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Impressions</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedCampaign.impressions.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Clicks</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedCampaign.clicks.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Conversions</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedCampaign.conversions.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">CTR</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedCampaign.ctr}%
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Target Audience</p>
              <p className="font-semibold text-gray-900 dark:text-white">{selectedCampaign.targetAudience}</p>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Duration</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {new Date(selectedCampaign.startDate).toLocaleDateString()} - {new Date(selectedCampaign.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Campaign Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Campaign"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Campaign Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter campaign name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter campaign description"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Budget
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="50000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Target Audience
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Crypto enthusiasts"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setShowCreateModal(false)}>
              Create Campaign
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Campaigns;
