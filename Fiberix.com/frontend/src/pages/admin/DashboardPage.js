import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api.js';
import {
  WifiIcon,
  CreditCardIcon,
  TicketIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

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
    try {
      const [routersRes, packagesRes, vouchersRes, sessionsRes] = await Promise.all([
        api.get('/routers'),
        api.get('/packages'),
        api.get('/vouchers?status=active'),
        api.get('/sessions?status=active'),
      ]);

      setStats({
        routers: routersRes.data.routers?.length || 0,
        packages: packagesRes.data.packages?.length || 0,
        activeVouchers: vouchersRes.data.total || 0,
        activeSessions: sessionsRes.data.sessions?.length || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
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
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your Fiberix admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((stat) => (
          <Link
            key={stat.name}
            to={stat.href}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 p-3 rounded-md ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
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

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/admin/routers"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <WifiIcon className="h-8 w-8 text-blue-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Add Router</h3>
              <p className="text-sm text-gray-500">Configure new MikroTik router</p>
            </div>
          </Link>

          <Link
            to="/admin/packages"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <CreditCardIcon className="h-8 w-8 text-green-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Create Package</h3>
              <p className="text-sm text-gray-500">Add new internet package</p>
            </div>
          </Link>

          <Link
            to="/admin/vouchers"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <TicketIcon className="h-8 w-8 text-yellow-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Generate Vouchers</h3>
              <p className="text-sm text-gray-500">Create access vouchers</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage; 