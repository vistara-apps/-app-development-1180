import React, { useState } from 'react';
import { MapPin, Calendar, Users, ExternalLink, Search, Filter, Clock } from 'lucide-react';

const resources = [
  {
    id: 1,
    name: 'Mental Health First Aid Workshop',
    type: 'workshop',
    date: '2024-01-20',
    time: '10:00 AM',
    location: 'Community Center, Downtown',
    description: 'Learn essential skills to help someone developing a mental health problem or experiencing a mental health crisis.',
    website: 'https://example.com/mental-health-workshop',
    category: 'Education'
  },
  {
    id: 2,
    name: 'Free Counseling Services',
    type: 'service',
    location: 'Health Clinic, 123 Main St',
    description: 'Free mental health counseling services available to community members. Walk-ins welcome.',
    phone: '(555) 123-4567',
    website: 'https://example.com/counseling',
    category: 'Healthcare'
  },
  {
    id: 3,
    name: 'Mindfulness Meditation Group',
    type: 'event',
    date: '2024-01-15',
    time: '7:00 PM',
    location: 'Wellness Center, Uptown',
    description: 'Weekly meditation sessions for stress reduction and mindfulness practice. All levels welcome.',
    website: 'https://example.com/meditation-group',
    category: 'Wellness'
  },
  {
    id: 4,
    name: 'Youth Mental Health Support',
    type: 'service',
    location: 'Youth Center, 456 Oak Ave',
    description: 'Specialized mental health support services for teens and young adults.',
    phone: '(555) 987-6543',
    website: 'https://example.com/youth-support',
    category: 'Youth'
  },
  {
    id: 5,
    name: 'Community Wellness Fair',
    type: 'event',
    date: '2024-01-25',
    time: '9:00 AM',
    location: 'City Park, Central Plaza',
    description: 'Annual wellness fair featuring health screenings, mental health resources, and community organizations.',
    website: 'https://example.com/wellness-fair',
    category: 'Community'
  },
  {
    id: 6,
    name: 'Crisis Hotline & Text Support',
    type: 'service',
    location: '24/7 Phone & Text Support',
    description: '24/7 crisis intervention and emotional support via phone and text. Confidential and free.',
    phone: '988',
    website: 'https://example.com/crisis-support',
    category: 'Crisis'
  }
];

const categories = ['All', 'Healthcare', 'Education', 'Wellness', 'Youth', 'Community', 'Crisis'];

function CommunityResources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
    const matchesType = selectedType === 'All' || resource.type === selectedType;

    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'workshop':
      case 'event':
        return Calendar;
      case 'service':
        return Users;
      default:
        return Users;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'workshop':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'event':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'service':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Users className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-textPrimary">Community Resources</h2>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search resources, services, events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              {['All', 'Events', 'Services', 'Workshops'].map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type === 'All' ? 'All' : type.toLowerCase().slice(0, -1))}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedType === (type === 'All' ? 'All' : type.toLowerCase().slice(0, -1))
                      ? 'bg-accent text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map(resource => {
            const TypeIcon = getTypeIcon(resource.type);
            return (
              <div key={resource.id} className="border border-gray-200 rounded-lg p-6 card-hover">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <TypeIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-textPrimary">{resource.name}</h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(resource.type)}`}>
                        {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-textSecondary text-sm mb-4">{resource.description}</p>

                <div className="space-y-2 mb-4">
                  {resource.date && (
                    <div className="flex items-center space-x-2 text-sm text-textSecondary">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(resource.date).toLocaleDateString()} at {resource.time}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2 text-sm text-textSecondary">
                    <MapPin className="w-4 h-4" />
                    <span>{resource.location}</span>
                  </div>
                  {resource.phone && (
                    <div className="flex items-center space-x-2 text-sm text-textSecondary">
                      <span className="font-medium">Phone:</span>
                      <span>{resource.phone}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                    {resource.category}
                  </span>
                  <a
                    href={resource.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors flex items-center space-x-1 text-sm font-medium"
                  >
                    <span>Learn More</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-textPrimary mb-2">No resources found</h3>
            <p className="text-textSecondary">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CommunityResources;