import React, { useState, useEffect } from 'react';
import {
  Users,
  Activity,
  Shield,
  TrendingUp,
  Eye,
  UserPlus,
  Settings,
} from 'lucide-react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import LoadingSpinner from '../components/UI/LoadingSpinner';

interface Stats {
  totalUsers: number;
  activeUsers: number;
  totalAttempts: number;
  successfulAttempts: number;
}

interface AccessLog {
  id: number;
  user_id: number;
  timestamp: string;
  status: 'success' | 'failed';
  method: 'fingerprint' | 'keypad' | 'both';
  location: string | null;
  user_name: string | null;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    activeUsers: 0,
    totalAttempts: 0,
    successfulAttempts: 0,
  });
  const [recentLogs, setRecentLogs] = useState<AccessLog[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, logsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/admin/stats`),
        axios.get(`${API_BASE_URL}/api/admin/recent-logs`),
      ]);

      if (statsRes.data && statsRes.data.success) {
        setStats(statsRes.data.data);
      }

      if (logsRes.data && logsRes.data.success) {
        setRecentLogs(logsRes.data.data);
      }

      // Create demo 7-day chart data (placeholder – replace with real /api/admin/activity if added)
      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toISOString().split('T')[0];
      }).reverse();

      const mockData = last7Days.map((date) => ({
        date: new Date(date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        attempts: Math.floor(Math.random() * 50) + 10,
        success: Math.floor(Math.random() * 40) + 15,
      }));

      setChartData(mockData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const pieData = [
    { name: 'Successful', value: stats.successfulAttempts, color: '#22C55E' },
    { name: 'Failed', value: stats.totalAttempts - stats.successfulAttempts, color: '#EF4444' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Monitor and manage your dual-factor authentication system
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={Users} label="Total Users" value={stats.totalUsers} color="blue" />
          <StatCard icon={Activity} label="Active Users" value={stats.activeUsers} color="green" />
          <StatCard icon={Shield} label="Total Attempts" value={stats.totalAttempts} color="purple" />
          <StatCard
            icon={TrendingUp}
            label="Success Rate"
            value={`${stats.totalAttempts > 0
              ? Math.round((stats.successfulAttempts / stats.totalAttempts) * 100)
              : 0
            }%`}
            color="orange"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Bar chart */}
          <Card className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Authentication Activity
              </h3>
              <Button variant="secondary" size="sm">
                <Eye className="h-4 w-4 mr-1" /> View All
              </Button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="attempts" fill="#3B82F6" />
                <Bar dataKey="success" fill="#22C55E" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Pie chart */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Success Rate
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-4">
              {pieData.map((entry, i) => (
                <div key={i} className="flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{entry.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Actions + Recent logs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Button fullWidth variant="primary" size="sm">
                <UserPlus className="h-4 w-4 mr-2" /> Add New User
              </Button>
              <Button fullWidth variant="secondary" size="sm">
                <Eye className="h-4 w-4 mr-2" /> View All Logs
              </Button>
              <Button fullWidth variant="secondary" size="sm">
                <Settings className="h-4 w-4 mr-2" /> System Settings
              </Button>
            </div>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Activity
              </h3>
              <Button variant="secondary" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              {recentLogs.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                  No recent activity
                </p>
              ) : (
                recentLogs.slice(0, 5).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                          }`}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {log.user_name || `User ${log.user_id}`}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {log.method} • {log.status}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

/* Reusable StatCard */
const StatCard = ({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: any;
  label: string;
  value: string | number;
  color: string;
}) => (
  <Card className="p-6">
    <div className="flex items-center">
      <div className={`p-3 rounded-full bg-${color}-100 dark:bg-${color}-900`}>
        <Icon className={`h-6 w-6 text-${color}-600 dark:text-${color}-400`} />
      </div>
      <div className="ml-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  </Card>
);

export default AdminDashboard;
