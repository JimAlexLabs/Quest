import {
  WifiIcon,
  CreditCardIcon,
  TicketIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api.js';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    routers: 0,
    packages: 0,
    activeVouchers: 0,
    activeSessions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await api.get('/dashboard/stats');
      setStats(res.data);
    } catch (error) {
      // Optionally handle error
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      name: 'Routers',
      value: stats.routers,
      icon: WifiIcon,
      href: '/admin/routers',
      color: 'bg-blue-500',
    },
    {
      name: 'Packages',
      value: stats.packages,
      icon: CreditCardIcon,
      href: '/admin/packages',
      color: 'bg-green-500',
    },
    {
      name: 'Active Vouchers',
      value: stats.activeVouchers,
      icon: TicketIcon,
      href: '/admin/vouchers',
      color: 'bg-yellow-500',
    },
    {
      name: 'Active Sessions',
      value: stats.activeSessions,
      icon: UsersIcon,
      href: '/admin/sessions',
      color: 'bg-purple-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500" />
      </div>
    );
  }

  return (
    <div className="px-2 sm:px-4 md:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your Fiberix admin panel</p>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8 min-w-0 overflow-x-auto">
        {statCards.map((stat) => (
          <Link
            key={stat.name}
            to={stat.href}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow min-w-[220px]"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 p-3 rounded-md ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1 min-w-0">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage; 