import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  WifiIcon,
} from '@heroicons/react/24/outline';

const RoutersPage = () => {
  const [routers, setRouters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRouter, setEditingRouter] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    ip: '',
    api_user: '',
    api_pass: '',
    site: '',
  });

  useEffect(() => {
    fetchRouters();
  }, []);

  const fetchRouters = async () => {
    try {
      const response = await api.get('/routers');
      setRouters(response.data.routers || []);
    } catch (error) {
      console.error('Error fetching routers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRouter) {
        await api.put(`/routers/${editingRouter.id}`, formData);
      } else {
        await api.post('/routers', formData);
      }
      setShowModal(false);
      setEditingRouter(null);
      resetForm();
      fetchRouters();
    } catch (error) {
      console.error('Error saving router:', error);
    }
  };

  const handleEdit = (router) => {
    setEditingRouter(router);
    setFormData({
      name: router.name,
      ip: router.ip,
      api_user: router.api_user,
      api_pass: router.api_pass,
      site: router.site,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this router?')) {
      try {
        await api.delete(`/routers/${id}`);
        fetchRouters();
      } catch (error) {
        console.error('Error deleting router:', error);
      }
    }
  };

  const handleTestConnection = async (id) => {
    try {
      const response = await api.get(`/routers/${id}/test`);
      alert(response.data.message);
    } catch (error) {
      alert('Connection failed');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      ip: '',
      api_user: '',
      api_pass: '',
      site: '',
    });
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
        <h1 className="text-2xl font-semibold text-gray-900">Routers</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Router
        </button>
      </div>

      {/* Routers Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                IP Address
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Site
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {routers.map((router) => (
              <tr key={router.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <WifiIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <div className="text-sm font-medium text-gray-900">
                      {router.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {router.ip}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {router.site}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleTestConnection(router.id)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Test
                    </button>
                    <button
                      onClick={() => handleEdit(router)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(router.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingRouter ? 'Edit Router' : 'Add Router'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="router-name" className="block text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <input
                      id="router-name"
                      type="text"
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="router-ip" className="block text-sm font-medium text-gray-700">
                      IP Address
                    </label>
                    <input
                      id="router-ip"
                      type="text"
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.ip}
                      onChange={(e) => setFormData({ ...formData, ip: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="router-api-user" className="block text-sm font-medium text-gray-700">
                      API Username
                    </label>
                    <input
                      id="router-api-user"
                      type="text"
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.api_user}
                      onChange={(e) => setFormData({ ...formData, api_user: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="router-api-pass" className="block text-sm font-medium text-gray-700">
                      API Password
                    </label>
                    <input
                      id="router-api-pass"
                      type="password"
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.api_pass}
                      onChange={(e) => setFormData({ ...formData, api_pass: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="router-site" className="block text-sm font-medium text-gray-700">
                      Site
                    </label>
                    <input
                      id="router-site"
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      value={formData.site}
                      onChange={(e) => setFormData({ ...formData, site: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingRouter(null);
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
                    {editingRouter ? 'Update' : 'Add'}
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

export default RoutersPage; 