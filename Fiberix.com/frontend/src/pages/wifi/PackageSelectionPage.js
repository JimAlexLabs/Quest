import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClockIcon, WifiIcon, CreditCardIcon } from '@heroicons/react/24/outline';
import api from '../../utils/api.js';

const PackageSelectionPage = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await api.get('/packages');
      setPackages(response.data.packages || []);
    } catch (error) {
      console.error('Error fetching packages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePackageSelect = (packageData) => {
    setSelectedPackage(packageData);
  };

  const handleContinue = () => {
    if (selectedPackage) {
      sessionStorage.setItem('selectedPackage', JSON.stringify(selectedPackage));
      navigate('/wifi/payment');
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'hourly':
        return <ClockIcon className="h-6 w-6" />;
      case 'daily':
        return <ClockIcon className="h-6 w-6" />;
      case 'monthly':
        return <ClockIcon className="h-6 w-6" />;
      case 'data':
        return <WifiIcon className="h-6 w-6" />;
      default:
        return <CreditCardIcon className="h-6 w-6" />;
    }
  };

  const getTypeLabel = (type) => {
    const types = {
      hourly: 'Hourly',
      daily: 'Daily',
      monthly: 'Monthly',
      data: 'Data',
    };
    return types[type] || type;
  };

  const getTypeColor = (type) => {
    const colors = {
      hourly: 'bg-blue-500',
      daily: 'bg-green-500',
      monthly: 'bg-purple-500',
      data: 'bg-orange-500',
    };
    return colors[type] || 'bg-gray-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Choose Your Internet Package
          </h1>
          <p className="text-lg text-gray-600">
            Select the package that best fits your needs
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((packageData) => (
            <div
              key={packageData.id}
              className={`relative bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all duration-200 ${
                selectedPackage?.id === packageData.id
                  ? 'ring-2 ring-primary-500 transform scale-105'
                  : 'hover:shadow-xl hover:scale-105'
              }`}
              role="button"
              tabIndex={0}
              onClick={() => handlePackageSelect(packageData)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handlePackageSelect(packageData); }}
            >
              {selectedPackage?.id === packageData.id && (
                <div className="absolute -top-2 -right-2 bg-primary-500 text-white rounded-full p-1">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}

              <div className="text-center">
                <div className={`mx-auto h-12 w-12 ${getTypeColor(packageData.type)} rounded-full flex items-center justify-center text-white mb-4`}>
                  {getTypeIcon(packageData.type)}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {packageData.name}
                </h3>
                
                <p className="text-sm text-gray-500 mb-4">
                  {getTypeLabel(packageData.type)} Package
                </p>

                <div className="text-3xl font-bold text-primary-600 mb-6">
                  ${packageData.price}
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  {packageData.time_limit && (
                    <div className="flex items-center justify-center">
                      <ClockIcon className="h-4 w-4 mr-2" />
                      {packageData.time_limit} minutes
                    </div>
                  )}
                  {packageData.data_limit && (
                    <div className="flex items-center justify-center">
                      <WifiIcon className="h-4 w-4 mr-2" />
                      {packageData.data_limit} MB
                    </div>
                  )}
                  {packageData.speed_limit && (
                    <div className="flex items-center justify-center">
                      <WifiIcon className="h-4 w-4 mr-2" />
                      {packageData.speed_limit} kbps
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedPackage}
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CreditCardIcon className="h-5 w-5 mr-2" />
            Continue to Payment
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Need help? Contact support at support@fiberix.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default PackageSelectionPage; 