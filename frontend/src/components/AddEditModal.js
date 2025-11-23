import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddEditModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ name: '', unit: '', category: '', brand: '', stock: 0, status: 'In Stock', image: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Assuming a POST API for add; implement if needed
      toast.info('Add functionality not fully implemented');
      onSave();
      onClose();
    } catch (err) {
      toast.error('Save failed');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl mb-4">Add Product</h2>
        <form onSubmit={handleSubmit}>
          <input className="w-full p-2 mb-2 border" placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          <input className="w-full p-2 mb-2 border" placeholder="Unit" value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })} required />
          <input className="w-full p-2 mb-2 border" placeholder="Category" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required />
          <input className="w-full p-2 mb-2 border" placeholder="Brand" value={formData.brand} onChange={(e) => setFormData({ ...formData, brand: e.target.value })} required />
          <input className="w-full p-2 mb-2 border" type="number" placeholder="Stock" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })} required />
          <select className="w-full p-2 mb-2 border" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} required>
            <option value="In Stock">In Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
          <input className="w-full p-2 mb-4 border" placeholder="Image URL" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditModal;
