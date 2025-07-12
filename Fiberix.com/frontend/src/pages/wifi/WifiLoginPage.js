import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WifiIcon } from '@heroicons/react/24/outline';

const WifiLoginPage = () => {
  const [macAddress, setMacAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Simulate MAC address detection (in real implementation, this would be detected by the router)
  const simulateMacDetection = () => {
    const macs = [
      '00:1B:44:11:3A:B7',
      '00:1B:44:11:3A:B8',
      '00:1B:44:11:3A:B9',
      '00:1B:44:11:3A:BA',
    ];
    const randomMac = macs[Math.floor(Math.random() * macs.length)];
    setMacAddress(randomMac);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!macAddress) {
      setError('Please enter your MAC address');
      return;
    }

    setLoading(true);
    setError('');

    // Store MAC address in session storage for the flow
    sessionStorage.setItem('macAddress', macAddress);
    
    // Simulate API call delay
    setTimeout(() => {
      setLoading(false);
      navigate('/wifi/packages');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center">
            <WifiIcon className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Welcome to Fiberix WiFi
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Enter your device information to get started
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="mac-address" className="block text-sm font-medium text-gray-700 mb-2">
              Device MAC Address
            </label>
            <div className="flex space-x-2">
              <input
                id="mac-address"
                name="mac-address"
                type="text"
                required
                className="flex-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
                placeholder="00:1B:44:11:3A:B7"
                value={macAddress}
                onChange={(e) => setMacAddress(e.target.value)}
              />
              <button
                type="button"
                onClick={simulateMacDetection}
                className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 border border-primary-200 rounded-md hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Auto
              </button>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Click &quot;Auto&quot; to simulate automatic MAC detection
            </p>
          </div>

          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-md">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Connecting...
                </div>
              ) : (
                'Continue to Packages'
              )}
            </button>
          </div>
        </form>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            By continuing, you agree to our terms of service and privacy policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default WifiLoginPage; 