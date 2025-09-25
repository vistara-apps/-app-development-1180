import React, { useState } from 'react';
import { Megaphone, FileText, Users, ExternalLink, Heart, MessageCircle, Share, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const campaigns = [
  {
    id: 1,
    title: 'Mental Health Parity Act Support',
    description: 'Support legislation requiring insurance companies to provide equal coverage for mental health services.',
    supporters: 2847,
    goal: 5000,
    category: 'Legislation',
    urgent: true,
    action: 'Sign Petition'
  },
  {
    id: 2,
    title: 'Community Mental Health Funding',
    description: 'Advocate for increased federal funding for community mental health centers nationwide.',
    supporters: 1523,
    goal: 3000,
    category: 'Funding',
    urgent: false,
    action: 'Contact Representatives'
  },
  {
    id: 3,
    title: 'School Mental Health Programs',
    description: 'Push for mandatory mental health education and counseling services in all public schools.',
    supporters: 4156,
    goal: 6000,
    category: 'Education',
    urgent: true,
    action: 'Join Movement'
  },
  {
    id: 4,
    title: 'Workplace Mental Health Standards',
    description: 'Establish new workplace standards for mental health support and employee well-being.',
    supporters: 892,
    goal: 2000,
    category: 'Workplace',
    urgent: false,
    action: 'Share Campaign'
  }
];

const actions = [
  {
    id: 1,
    title: 'Contact Your Representatives',
    description: 'Send pre-written letters to your local and federal representatives about mental health issues.',
    icon: FileText,
    premium: false
  },
  {
    id: 2,
    title: 'Join Local Advocacy Groups',
    description: 'Connect with grassroots organizations in your area working on mental health advocacy.',
    icon: Users,
    premium: false
  },
  {
    id: 3, 
    title: 'Attend Virtual Town Halls',
    description: 'Participate in online town halls and forums to voice your concerns directly to officials.',
    icon: MessageCircle,
    premium: true
  },
  {
    id: 4,
    title: 'Social Media Campaigns',
    description: 'Access pre-designed graphics and messaging for social media advocacy campaigns.',
    icon: Share,
    premium: true
  }
];

function AdvocacyTools() {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showPremium, setShowPremium] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePremiumAccess = async () => {
    try {
      await createSession();
      setShowPremium(false);
      alert('Premium advocacy tools unlocked! You now have access to advanced campaign features.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleActionClick = (action) => {
    if (action.premium) {
      setShowPremium(true);
    } else {
      alert(`${action.title} feature activated! This would typically open the relevant tool or guide.`);
    }
  };

  const handleCampaignAction = (campaign) => {
    if (campaign.action === 'Sign Petition') {
      alert(`You've signed the petition for "${campaign.title}"! Your support has been recorded.`);
    } else {
      alert(`${campaign.action} feature activated for "${campaign.title}"!`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Megaphone className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-textPrimary">Advocacy & Action</h2>
          </div>
          <button
            onClick={() => setShowPremium(true)}
            className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors flex items-center space-x-2"
          >
            <DollarSign className="w-4 h-4" />
            <span>Premium Tools ($0.50)</span>
          </button>
        </div>

        <p className="text-textSecondary mb-6">
          Make your voice heard and drive positive change in public health policy and community welfare.
        </p>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {actions.map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => handleActionClick(action)}
                className={`p-4 rounded-lg border transition-all card-hover text-left ${
                  action.premium 
                    ? 'border-accent/30 bg-accent/5 hover:bg-accent/10' 
                    : 'border-gray-200 hover:border-primary/30 hover:bg-primary/5'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-6 h-6 ${action.premium ? 'text-accent' : 'text-primary'}`} />
                  {action.premium && (
                    <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">Premium</span>
                  )}
                </div>
                <h3 className="font-semibold text-textPrimary text-sm mb-2">{action.title}</h3>
                <p className="text-textSecondary text-xs">{action.description}</p>
              </button>
            );
          })}
        </div>

        {/* Active Campaigns */}
        <div>
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Active Campaigns</h3>
          <div className="space-y-4">
            {campaigns.map(campaign => (
              <div key={campaign.id} className="border border-gray-200 rounded-lg p-6 card-hover">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-textPrimary">{campaign.title}</h4>
                      {campaign.urgent && (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                          Urgent
                        </span>
                      )}
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        {campaign.category}
                      </span>
                    </div>
                    <p className="text-textSecondary text-sm mb-4">{campaign.description}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-textSecondary">Progress</span>
                    <span className="text-sm font-medium text-textPrimary">
                      {campaign.supporters.toLocaleString()} / {campaign.goal.toLocaleString()} supporters
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${(campaign.supporters / campaign.goal) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-textSecondary">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{campaign.supporters.toLocaleString()} supporters</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCampaignAction(campaign)}
                    className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  >
                    {campaign.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Modal */}
      {showPremium && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold text-textPrimary mb-4">Unlock Premium Advocacy Tools</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Access to virtual town halls and forums</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Pre-designed social media campaign materials</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Direct messaging to representatives</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Campaign analytics and impact tracking</span>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowPremium(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-textSecondary rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePremiumAccess}
                className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
              >
                Pay $0.50
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdvocacyTools;