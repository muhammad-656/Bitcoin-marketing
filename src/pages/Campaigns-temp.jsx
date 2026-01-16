import { useState } from 'react';
import Card from '../components/ui/Card';
import { campaigns } from '../data/campaigns';

const Campaigns = () => {
  const [campaignsList, setCampaignsList] = useState(campaigns);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Campaigns</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaignsList.map((campaign) => (
          <Card key={campaign.id} hover className="h-full">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {campaign.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {campaign.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Campaigns;