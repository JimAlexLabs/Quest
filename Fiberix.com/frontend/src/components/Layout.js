import {
  HomeIcon,
  WifiIcon,
  CreditCardIcon,
  TicketIcon,
  UsersIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../contexts/AuthContext.js';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, tenant, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
const navigation = [
  { name: 'Dashboard', href: '/admin', icon: HomeIcon },
  { name: 'Routers', href: '/admin/routers', icon: WifiIcon },
  { name: 'Packages', href: '/admin/packages', icon: CreditCardIcon },
  { name: 'Vouchers', href: '/admin/vouchers', icon: TicketIcon },
  { name: 'Sessions', href: '/admin/sessions', icon: UsersIcon },
  { name: 'Payments', href: '/admin/payments', icon: CreditCardIcon },
];

const handleLogout = () => {
  logout();
  navigate('/login');
};

return (
  <div className="h-screen flex overflow-hidden bg-gray-100">
    {/* Sidebar overlay for mobile */}
    <div
      className={`fixed inset-0 z-40 bg-black bg-opacity-30 transition-opacity duration-300 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}
      onClick={() => setSidebarOpen(false)}
    />
    {/* Sidebar */}
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <div className="flex items-center">
          <h1 className="text-xl font-semibold text-gray-900">Fiberix</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
      </div>
      <nav className="mt-5 px-2 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                isActive
                  ? 'bg-primary-100 text-primary-900'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon
                className={`mr-3 h-6 w-6 ${
                  isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                }`}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      {/* User info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-900">{user?.email}</p>
          <p className="text-xs text-gray-500">{tenant?.name}</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Logout
        </button>
      </div>
    </div>
    {/* Main content */}
    <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
      {/* Top bar */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between h-16 px-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
          <div className="flex-1" />
        </div>
      </div>
      {/* Page content */}
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  </div>
);
};

Layout.propTypes = {
  children: PropTypes.node
};

export default Layout; 