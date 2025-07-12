import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CreditCardIcon,
} from '@heroicons/react/24/outline';

const PackagesPage = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'hourly',
    price: '',
    time_limit: '',
    data_limit: '',
    speed_limit: '',
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        time_limit: formData.time_limit ? parseInt(formData.time_limit) : null,
        data_limit: formData.data_limit ? parseInt(formData.data_limit) : null,
        speed_limit: formData.speed_limit ? parseInt(formData.speed_limit) : null,
      };

      if (editingPackage) {
        await api.put(`/packages/${editingPackage.id}`, submitData);
      } else {
        await api.post('/packages', submitData);
      }
      setShowModal(false);
      setEditingPackage(null);
      resetForm();
      fetchPackages();
    } catch (error) {
      console.error('Error saving package:', error);
    }
  };

  const handleEdit = (packageData) => {
    setEditingPackage(packageData);
    setFormData({
      name: packageData.name,
      type: packageData.type,
      price: packageData.price.toString(),
      time_limit: packageData.time_limit?.toString() || '',
      data_limit: packageData.data_limit?.toString() || '',
      speed_limit: packageData.speed_limit?.toString() || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        await api.delete(`/packages/${id}`);
        fetchPackages();
      } catch (error) {
        console.error('Error deleting package:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'hourly',
      price: '',
      time_limit: '',
      data_limit: '',
      speed_limit: '',
    });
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Packages</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Package
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((packageData) => (
          <div key={packageData.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <CreditCardIcon className="h-8 w-8 text-green-500 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{packageData.name}</h3>
                  <p className="text-sm text-gray-500">{getTypeLabel(packageData.type)}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(packageData)}
                  className="text-indigo-600 hover:text-indigo-900"
                >
                  <PencilIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(packageData.id)}
                  className="text-red-600 hover:text-red-900"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Price:</span>
                <span className="text-sm font-medium text-gray-900">${packageData.price}</span>
              </div>
              {packageData.time_limit && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Time Limit:</span>
                  <span className="text-sm font-medium text-gray-900">{packageData.time_limit} minutes</span>
                </div>
              )}
              {packageData.data_limit && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Data Limit:</span>
                  <span className="text-sm font-medium text-gray-900">{packageData.data_limit} MB</span>
                </div>
              )}
              {packageData.speed_limit && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Speed Limit:</span>
                  <span className="text-sm font-medium text-gray-900">{packageData.speed_limit} kbps</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingPackage ? 'Edit Package' : 'Add Package'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="package-name" className="block text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      id="package-name"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="package-type" className="block text-sm font-medium text-gray-700">
                      Type
                    </label>
                    <select
                      required
                      id="package-type"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="hourly">Hourly</option>
                      <option value="daily">Daily</option>
                      <option value="monthly">Monthly</option>
                      <option value="data">Data</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="package-price" className="block text-sm font-medium text-gray-700">
                      Price ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      id="package-price"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="package-time-limit" className="block text-sm font-medium text-gray-700">
                      Time Limit (minutes)
                    </label>
                    <input
                      type="number"
                      id="package-time-limit"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.time_limit}
                      onChange={(e) => setFormData({ ...formData, time_limit: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="package-data-limit" className="block text-sm font-medium text-gray-700">
                      Data Limit (MB)
                    </label>
                    <input
                      type="number"
                      id="package-data-limit"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.data_limit}
                      onChange={(e) => setFormData({ ...formData, data_limit: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="package-speed-limit" className="block text-sm font-medium text-gray-700">
                      Speed Limit (kbps)
                    </label>
                    <input
                      type="number"
                      id="package-speed-limit"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.speed_limit}
                      onChange={(e) => setFormData({ ...formData, speed_limit: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingPackage(null);
                      resetForm();
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700"
                  >
                    {editingPackage ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PackagesPage; 