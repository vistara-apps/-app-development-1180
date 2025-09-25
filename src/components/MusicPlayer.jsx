import React, { useState } from 'react';
import { Play, Pause, Volume2, Heart, Share, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

function MusicPlayer({ music }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePremiumAccess = async () => {
    try {
      await createSession();
      setShowPremium(false);
      alert('Premium features unlocked! You now have access to full-length tracks and advanced mood analysis.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-textPrimary">Your Generated Playlist</h3>
        <button
          onClick={() => setShowPremium(true)}
          className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors flex items-center space-x-2"
        >
          <DollarSign className="w-4 h-4" />
          <span>Premium ($0.50)</span>
        </button>
      </div>

      <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Volume2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-textPrimary">{music.title}</h4>
            <p className="text-textSecondary">AI-Generated • {music.duration}</p>
            <p className="text-sm text-textSecondary mt-1">{music.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-primary" />
              ) : (
                <Play className="w-6 h-6 text-primary ml-1" />
              )}
            </button>
            <div className="w-32 sm:w-48 h-2 bg-white/50 rounded-full">
              <div className="w-1/3 h-full bg-primary rounded-full"></div>
            </div>
            <span className="text-sm text-textSecondary">1:15 / {music.duration}</span>
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2 text-textSecondary hover:text-primary transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 text-textSecondary hover:text-primary transition-colors">
              <Share className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {showPremium && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold text-textPrimary mb-4">Unlock Premium Features</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Full-length music tracks (3-5 minutes)</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Download tracks for offline listening</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Advanced mood analysis insights</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textSecondary">Unlimited playlist generations</span>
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

export default MusicPlayer;