import React from 'react';
import { 
  Activity, 
  Thermometer, 
  Zap, 
  Target, 
  TrendingUp, 
  Calendar 
} from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC = () => {
  // Farm performance data
  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
      {
        label: 'Farm Efficiency Score',
        data: [75, 82, 78, 85, 88, 92],
        borderColor: '#059669',
        backgroundColor: 'rgba(5, 150, 105, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const resourceData = {
    labels: ['Water Usage', 'Fertilizer', 'Equipment', 'Labor'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">FarmTech Pro Dashboard</h1>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Last sync: 2 minutes ago</span>
          <button className="btn-outline text-sm py-1">Sync Data</button>
        </div>
      </div>

      {/* Farm Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card flex items-center">
          <div className="rounded-full bg-emerald-100 p-3 mr-4">
            <Activity className="h-6 w-6 text-emerald-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Farm Efficiency</p>
            <p className="text-xl font-bold">92%</p>
            <p className="text-sm text-emerald-600">↑ 8% this week</p>
          </div>
        </div>

        <div className="card flex items-center">
          <div className="rounded-full bg-blue-100 p-3 mr-4">
            <Thermometer className="h-6 w-6 text-blue-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Climate Status</p>
            <p className="text-xl font-bold">Optimal</p>
            <p className="text-sm text-gray-600">26°C, 65% humidity</p>
          </div>
        </div>

        <div className="card flex items-center">
          <div className="rounded-full bg-orange-100 p-3 mr-4">
            <Zap className="h-6 w-6 text-orange-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Energy Usage</p>
            <p className="text-xl font-bold">Low</p>
            <p className="text-sm text-orange-600">15% below average</p>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Performance Trends</h2>
            <select className="text-sm border border-gray-300 rounded-md px-2 py-1">
              <option>Last 6 Weeks</option>
              <option>Last Quarter</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-64">
            <Line 
              data={performanceData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 100,
                  },
                },
              }} 
            />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Resource Distribution</h2>
            <span className="text-sm text-gray-500">Current Month</span>
          </div>
          <div className="h-64">
            <Doughnut 
              data={resourceData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
              }} 
            />
          </div>
        </div>
      </div>

      {/* Smart Insights & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Smart Insights</h2>
          <div className="space-y-4">
            <div className="flex items-start p-3 bg-emerald-50 rounded-md">
              <TrendingUp className="h-5 w-5 text-emerald-700 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="font-medium text-emerald-800">Efficiency Boost</p>
                <p className="text-sm text-gray-600">Your irrigation schedule optimization has improved water efficiency by 15%. Continue current pattern for best results.</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-blue-50 rounded-md">
              <Target className="h-5 w-5 text-blue-700 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="font-medium text-blue-800">Crop Optimization</p>
                <p className="text-sm text-gray-600">Field sensors indicate optimal conditions for harvesting in sector B. Recommended harvest window: next 3-5 days.</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-orange-50 rounded-md">
              <Zap className="h-5 w-5 text-orange-700 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="font-medium text-orange-800">Energy Savings</p>
                <p className="text-sm text-gray-600">Switch to solar-powered irrigation during peak hours to reduce energy costs by 25%. Optimal time: 11 AM - 3 PM.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Action Items</h2>
          <div className="space-y-3">
            <div className="border-l-4 border-emerald-500 pl-3">
              <p className="font-medium">Equipment Check</p>
              <p className="text-sm text-gray-500">Due: Tomorrow</p>
              <p className="text-sm text-gray-600 mt-1">Monthly tractor maintenance</p>
            </div>
            <div className="border-l-4 border-blue-500 pl-3">
              <p className="font-medium">Soil Testing</p>
              <p className="text-sm text-gray-500">Due: This Week</p>
              <p className="text-sm text-gray-600 mt-1">pH and nutrient analysis</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-3">
              <p className="font-medium">Harvest Planning</p>
              <p className="text-sm text-gray-500">Due: Next Week</p>
              <p className="text-sm text-gray-600 mt-1">Prepare harvest schedule</p>
            </div>
          </div>
          <button className="w-full btn-outline mt-4 text-sm">View All Tasks</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;