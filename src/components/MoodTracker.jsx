import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import { format, subDays, startOfDay } from 'date-fns';
import { TrendingUp, Calendar, BarChart3 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const moodValues = {
  happy: 5,
  energetic: 4,
  calm: 3,
  focused: 3,
  nostalgic: 2,
  romantic: 3,
  anxious: 1,
  sad: 1
};

const moodColors = {
  happy: '#FCD34D',
  energetic: '#F97316',
  calm: '#10B981',
  focused: '#8B5CF6',
  nostalgic: '#6366F1',
  romantic: '#EC4899',
  anxious: '#EF4444',
  sad: '#3B82F6'
};

function MoodTracker({ moodLogs }) {
  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = startOfDay(subDays(new Date(), i));
      return date;
    }).reverse();

    const dailyMoods = last7Days.map(date => {
      const dayLogs = moodLogs.filter(log => {
        const logDate = startOfDay(new Date(log.timestamp));
        return logDate.getTime() === date.getTime();
      });

      if (dayLogs.length === 0) return null;

      const avgMood = dayLogs.reduce((sum, log) => sum + moodValues[log.mood], 0) / dayLogs.length;
      return avgMood;
    });

    return {
      labels: last7Days.map(date => format(date, 'MMM dd')),
      datasets: [
        {
          label: 'Mood Score',
          data: dailyMoods,
          borderColor: '#667eea',
          backgroundColor: '#667eea20',
          tension: 0.4,
          pointBackgroundColor: '#667eea',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6,
        },
      ],
    };
  }, [moodLogs]);

  const moodDistribution = useMemo(() => {
    const distribution = {};
    moodLogs.forEach(log => {
      distribution[log.mood] = (distribution[log.mood] || 0) + 1;
    });
    return distribution;
  }, [moodLogs]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#667eea',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: '#6B7280',
          callback: function(value) {
            const labels = ['', 'Low', 'Mild', 'Neutral', 'Good', 'Great'];
            return labels[value] || '';
          }
        },
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: '#6B7280',
        },
      },
    },
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-textPrimary">Emotional Insights</h2>
        </div>

        {moodLogs.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-textPrimary mb-2">No mood data yet</h3>
            <p className="text-textSecondary">Start tracking your mood to see insights and patterns over time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">7-Day Mood Trend</h3>
              <div className="h-64">
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Mood Distribution</h3>
              <div className="space-y-3">
                {Object.entries(moodDistribution).map(([mood, count]) => (
                  <div key={mood} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: moodColors[mood] }}
                      ></div>
                      <span className="capitalize text-textPrimary">{mood}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-full rounded-full"
                          style={{ 
                            backgroundColor: moodColors[mood],
                            width: `${(count / moodLogs.length) * 100}%`
                          }}
                        ></div>
                      </div>
                      <span className="text-sm text-textSecondary w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm">Total Logs</p>
              <p className="text-2xl font-bold text-textPrimary">{moodLogs.length}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm">This Week</p>
              <p className="text-2xl font-bold text-textPrimary">
                {moodLogs.filter(log => 
                  new Date(log.timestamp) > subDays(new Date(), 7)
                ).length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm">Avg Mood</p>
              <p className="text-2xl font-bold text-textPrimary">
                {moodLogs.length > 0 
                  ? (moodLogs.reduce((sum, log) => sum + moodValues[log.mood], 0) / moodLogs.length).toFixed(1)
                  : '0.0'
                }
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MoodTracker;