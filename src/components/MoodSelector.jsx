import React from 'react';
import { Music, Loader2 } from 'lucide-react';

const moods = [
  { id: 'happy', label: 'Happy', emoji: '😊', color: 'bg-yellow-100 border-yellow-300 text-yellow-800' },
  { id: 'sad', label: 'Sad', emoji: '😢', color: 'bg-blue-100 border-blue-300 text-blue-800' },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', color: 'bg-orange-100 border-orange-300 text-orange-800' },
  { id: 'calm', label: 'Calm', emoji: '😌', color: 'bg-green-100 border-green-300 text-green-800' },
  { id: 'focused', label: 'Focused', emoji: '🎯', color: 'bg-purple-100 border-purple-300 text-purple-800' },
  { id: 'anxious', label: 'Anxious', emoji: '😰', color: 'bg-red-100 border-red-300 text-red-800' },
  { id: 'romantic', label: 'Romantic', emoji: '💕', color: 'bg-pink-100 border-pink-300 text-pink-800' },
  { id: 'nostalgic', label: 'Nostalgic', emoji: '🌅', color: 'bg-indigo-100 border-indigo-300 text-indigo-800' }
];

function MoodSelector({ currentMood, onMoodSelect, onGenerateMusic, isGenerating }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-textPrimary mb-4">How are you feeling right now?</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => onMoodSelect(mood.id)}
              className={`p-4 rounded-lg border-2 transition-all card-hover ${
                currentMood === mood.id
                  ? mood.color
                  : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              <div className="text-2xl mb-2">{mood.emoji}</div>
              <div className="text-sm font-medium">{mood.label}</div>
            </button>
          ))}
        </div>
      </div>

      {currentMood && (
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textPrimary font-medium">
                Mood selected: <span className="capitalize">{currentMood}</span>
              </p>
              <p className="text-textSecondary text-sm">Ready to generate your personalized playlist?</p>
            </div>
            <button
              onClick={() => onGenerateMusic(currentMood)}
              disabled={isGenerating}
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Music className="w-4 h-4" />
                  <span>Generate Playlist</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MoodSelector;