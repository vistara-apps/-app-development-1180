import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Music, 
  Heart, 
  Users, 
  Megaphone, 
  TrendingUp,
  Calendar,
  MapPin,
  ExternalLink,
  Play,
  Pause,
  Volume2
} from 'lucide-react';
import MoodSelector from './components/MoodSelector';
import MoodTracker from './components/MoodTracker';
import CommunityResources from './components/CommunityResources';
import AdvocacyTools from './components/AdvocacyTools';
import MusicPlayer from './components/MusicPlayer';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('mood');
  const [currentMood, setCurrentMood] = useState('');
  const [moodLogs, setMoodLogs] = useState([]);
  const [generatedMusic, setGeneratedMusic] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Load mood logs from localStorage
  useEffect(() => {
    const savedLogs = localStorage.getItem('healthharmony-mood-logs');
    if (savedLogs) {
      setMoodLogs(JSON.parse(savedLogs));
    }
  }, []);

  // Save mood logs to localStorage
  const saveMoodLog = (mood, notes = '') => {
    const newLog = {
      id: Date.now(),
      mood,
      timestamp: new Date().toISOString(),
      notes
    };
    const updatedLogs = [newLog, ...moodLogs].slice(0, 30); // Keep last 30 logs
    setMoodLogs(updatedLogs);
    localStorage.setItem('healthharmony-mood-logs', JSON.stringify(updatedLogs));
  };

  const tabs = [
    { id: 'mood', label: 'Mood Music', icon: Music },
    { id: 'tracker', label: 'Insights', icon: TrendingUp },
    { id: 'community', label: 'Resources', icon: Users },
    { id: 'advocacy', label: 'Advocate', icon: Megaphone }
  ];

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-screen-xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg font-bold">HealthHarmony</h1>
                <p className="text-white/80 text-sm">Your mood, your music, your community</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-t-lg transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white/20 text-white border-b-2 border-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 py-6">
        {activeTab === 'mood' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-card p-6">
              <h2 className="text-2xl font-bold text-textPrimary mb-4">AI-Powered Mood Music</h2>
              <p className="text-textSecondary mb-6">Select your current mood and let AI generate the perfect playlist for you.</p>
              
              <MoodSelector
                currentMood={currentMood}
                onMoodSelect={setCurrentMood}
                onGenerateMusic={(mood) => {
                  setIsGenerating(true);
                  // Simulate AI music generation
                  setTimeout(() => {
                    setGeneratedMusic({
                      mood,
                      title: `${mood.charAt(0).toUpperCase() + mood.slice(1)} Vibes`,
                      duration: '3:45',
                      description: `AI-generated music perfectly matched to your ${mood} mood.`
                    });
                    setIsGenerating(false);
                    saveMoodLog(mood);
                  }, 2000);
                }}
                isGenerating={isGenerating}
              />
            </div>

            {generatedMusic && (
              <div className="bg-white rounded-lg shadow-card p-6 animate-slide-up">
                <MusicPlayer music={generatedMusic} />
              </div>
            )}
          </div>
        )}

        {activeTab === 'tracker' && (
          <MoodTracker moodLogs={moodLogs} />
        )}

        {activeTab === 'community' && (
          <CommunityResources />
        )}

        {activeTab === 'advocacy' && (
          <AdvocacyTools />
        )}
      </main>
    </div>
  );
}

export default App;