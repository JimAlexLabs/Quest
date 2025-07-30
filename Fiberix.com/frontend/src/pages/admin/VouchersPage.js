import React, { useEffect, useState } from 'react';
import api from '../../utils/api.js';

const VouchersPage = () => {
  const [vouchers, setVouchers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ package_id: '', count: 1, expires_in_days: 30 });
  const [message, setMessage] = useState('');

  // Fetch vouchers and packages on mount
  useEffect(() => {
    fetchVouchers();
    fetchPackages();
  }, []);

  const fetchVouchers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/vouchers');
      setVouchers(res.data.vouchers || []);
    } catch (err) {
      setMessage('Failed to load vouchers');
    }
    setLoading(false);
  };

  const fetchPackages = async () => {
    try {
      const res = await api.get('/packages');
      setPackages(res.data.packages || []);
    } catch (err) {
      setMessage('Failed to load packages');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/vouchers/generate', {
        package_id: form.package_id,
        count: Number(form.count),
        expires_in_days: Number(form.expires_in_days),
      });
      setMessage('Vouchers generated!');
      fetchVouchers();
    } catch (err) {
      setMessage('Failed to generate vouchers');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Vouchers</h1>

      {/* Generate Vouchers Form */}
      <form onSubmit={handleGenerate} className="mb-6 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-sm font-medium">Package</label>
          <select
            name="package_id"
            value={form.package_id}
            onChange={handleChange}
            required
            className="border rounded px-2 py-1"
          >
            <option value="">Select package</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Count</label>
          <input
            type="number"
            name="count"
            min="1"
            value={form.count}
            onChange={handleChange}
            className="border rounded px-2 py-1"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Expires in (days)</label>
          <input
            type="number"
            name="expires_in_days"
            min="1"
            value={form.expires_in_days}
            onChange={handleChange}
            className="border rounded px-2 py-1"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
        >
          Generate
        </button>
      </form>

      {message && <div className="mb-4 text-red-600">{message}</div>}

      {/* Vouchers Table */}
      {loading ? (
        <div>Loading vouchers...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr>
                <th className="px-2 py-1 border">Code</th>
                <th className="px-2 py-1 border">Package</th>
                <th className="px-2 py-1 border">Expires At</th>
                <th className="px-2 py-1 border">Used</th>
              </tr>
            </thead>
            <tbody>
              {vouchers.map((v) => (
                <tr key={v.id}>
                  <td className="px-2 py-1 border">{v.code}</td>
                  <td className="px-2 py-1 border">{v.Package?.name || ''}</td>
                  <td className="px-2 py-1 border">{v.expires_at ? new Date(v.expires_at).toLocaleDateString() : ''}</td>
                  <td className="px-2 py-1 border">{v.is_used ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VouchersPage; 