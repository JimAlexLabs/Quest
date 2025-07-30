import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  WifiIcon,
} from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';
import api from '../../utils/api.js';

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
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRouters();
  }, []);

  const fetchRouters = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/routers');
      setRouters(response.data.routers || []);
    } catch (err) {
      setError('Failed to load routers');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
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
    } catch (err) {
      setError('Failed to save router');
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
      } catch (err) {
        setError('Failed to delete router');
      }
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
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Routers</h1>
        <button
          onClick={() => {
            resetForm();
            setEditingRouter(null);
            setShowModal(true);
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Router
        </button>
      </div>
      {error && <div className="mb-4 text-red-600">{error}</div>}
      {/* Routers Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {routers.map((router) => (
          <div key={router.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <WifiIcon className="h-8 w-8 text-blue-500 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{router.name}</h3>
                  <p className="text-sm text-gray-500">{router.site}</p>
                </div>
              </div>
              <div className="flex space-x-2">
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
            </div>
            <div className="text-sm text-gray-700">
              <div>IP: {router.ip}</div>
              <div>User: {router.api_user}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              {editingRouter ? 'Edit Router' : 'Add Router'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="router-name" className="block text-sm font-medium">Name</label>
                <input
                  id="router-name"
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="router-ip" className="block text-sm font-medium">IP Address</label>
                <input
                  id="router-ip"
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={formData.ip}
                  onChange={(e) => setFormData({ ...formData, ip: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="router-api-user" className="block text-sm font-medium">API User</label>
                <input
                  id="router-api-user"
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={formData.api_user}
                  onChange={(e) => setFormData({ ...formData, api_user: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="router-api-pass" className="block text-sm font-medium">API Password</label>
                <input
                  id="router-api-pass"
                  type="password"
                  className="border rounded px-2 py-1 w-full"
                  value={formData.api_pass}
                  onChange={(e) => setFormData({ ...formData, api_pass: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="router-site" className="block text-sm font-medium">Site</label>
                <input
                  id="router-site"
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={formData.site}
                  onChange={(e) => setFormData({ ...formData, site: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-primary-600 text-white hover:bg-primary-700"
                >
                  {editingRouter ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoutersPage; 