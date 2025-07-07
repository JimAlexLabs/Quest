import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WifiIcon, ClockIcon, SignalIcon, XMarkIcon } from '@heroicons/react/24/outline';
import api from '../../utils/api.js';

const SessionPage = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [dataUsed, setDataUsed] = useState(0);
  const [disconnecting, setDisconnecting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Get session data from session storage (in real implementation, this would come from API)
    const packageData = sessionStorage.getItem('selectedPackage');
    const macAddress = sessionStorage.getItem('macAddress');
    
    if (packageData && macAddress) {
      const packageInfo = JSON.parse(packageData);
      const mockSession = {
        id: 'session-' + Date.now(),
        package: packageInfo,
        mac_address: macAddress,
        start_time: new Date(),
        end_time: packageInfo.time_limit ? 
          new Date(Date.now() + packageInfo.time_limit * 60 * 1000) : null,
        data_used: 0,
        data_limit: packageInfo.data_limit,
        speed_limit: packageInfo.speed_limit,
      };
      setSession(mockSession);
      setTimeRemaining(packageInfo.time_limit || 0);
    }
    
    setLoading(false);
  }, []);

  useEffect(() => {
    if (session && session.end_time) {
      const interval = setInterval(() => {
        const now = new Date();
        const end = new Date(session.end_time);
        const remaining = Math.max(0, Math.floor((end - now) / 1000 / 60));
        setTimeRemaining(remaining);
        
        if (remaining <= 0) {
          handleSessionExpired();
        }
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [session]);

  useEffect(() => {
    // Simulate data usage increase
    if (session) {
      const interval = setInterval(() => {
        setDataUsed(prev => prev + Math.random() * 2); // Random data usage increase
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [session]);

  const handleDisconnect = async () => {
    if (window.confirm('Are you sure you want to disconnect?')) {
      setDisconnecting(true);
      try {
        // In real implementation, call API to disconnect
        await api.post(`/sessions/${session.id}/disconnect`);
        sessionStorage.removeItem('selectedPackage');
        sessionStorage.removeItem('macAddress');
        navigate('/wifi');
      } catch (error) {
        console.error('Error disconnecting:', error);
      } finally {
        setDisconnecting(false);
      }
    }
  };

  const handleSessionExpired = () => {
    alert('Your session has expired. You will be redirected to the login page.');
    sessionStorage.removeItem('selectedPackage');
    sessionStorage.removeItem('macAddress');
    navigate('/wifi');
  };

  const formatTime = (minutes) => {
    if (minutes < 60) {
      return `${minutes} minutes`;
    } else {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours}h ${mins}m`;
    }
  };

  const formatData = (mb) => {
    if (mb < 1024) {
      return `${mb.toFixed(1)} MB`;
    } else {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Active Session</h2>
          <p className="text-gray-600">Please start a new session.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-green-600 rounded-full flex items-center justify-center">
            <WifiIcon className="h-8 w-8 text-white" />
          </div>
          <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
            You're Connected!
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Enjoy your internet connection
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6 space-y-6">
          {/* Package Info */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {session.package.name}
            </h2>
            <p className="text-sm text-gray-500">
              {session.package.type.charAt(0).toUpperCase() + session.package.type.slice(1)} Package
            </p>
          </div>

          {/* Time Remaining */}
          {session.end_time && (
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-center mb-2">
                <ClockIcon className="h-5 w-5 text-blue-500 mr-2" />
                <span className="text-sm font-medium text-blue-700">Time Remaining</span>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-900">
                  {formatTime(timeRemaining)}
                </div>
                {timeRemaining < 5 && (
                  <div className="text-sm text-red-600 mt-1">
                    Session expiring soon!
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Data Usage */}
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <SignalIcon className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-sm font-medium text-green-700">Data Usage</span>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-900">
                {formatData(dataUsed)}
              </div>
              {session.data_limit && (
                <div className="text-sm text-green-600 mt-1">
                  of {formatData(session.data_limit)}
                </div>
              )}
            </div>
            {session.data_limit && (
              <div className="mt-3">
                <div className="w-full bg-green-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((dataUsed / session.data_limit) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {/* Speed Info */}
          {session.speed_limit && (
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center justify-center mb-2">
                <WifiIcon className="h-5 w-5 text-purple-500 mr-2" />
                <span className="text-sm font-medium text-purple-700">Speed Limit</span>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-900">
                  {session.speed_limit} kbps
                </div>
              </div>
            </div>
          )}

          {/* Device Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-center">
              <div className="text-sm font-medium text-gray-700 mb-1">Connected Device</div>
              <div className="text-sm text-gray-900 font-mono">
                {session.mac_address}
              </div>
            </div>
          </div>

          {/* Disconnect Button */}
          <button
            onClick={handleDisconnect}
            disabled={disconnecting}
            className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
          >
            {disconnecting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Disconnecting...
              </div>
            ) : (
              <>
                <XMarkIcon className="h-4 w-4 mr-2" />
                Disconnect
              </>
            )}
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Need help? Contact support at support@fiberix.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default SessionPage; 