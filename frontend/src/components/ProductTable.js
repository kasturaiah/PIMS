import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ProductTable = ({ products, onSelect, onUpdate }) => {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditData(product);
  };

  const handleSave = async () => {
    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/api/products/${editingId}`, editData);
      toast.success('Product updated');
      setEditingId(null);
      onUpdate();
    } catch (err) {
      toast.error('Update failed');
    }
  };

  const handleDelete = async (id) => {
    // Assuming a DELETE API; add if needed
    toast.info('Delete not implemented');
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow-md rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-4">Image</th>
            <th className="p-4">Name</th>
            <th className="p-4">Unit</th>
            <th className="p-4">Category</th>
            <th className="p-4">Brand</th>
            <th className="p-4">Stock</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b hover:bg-gray-50" onClick={() => onSelect(product)}>
              <td className="p-4">
                {editingId === product.id ? (
                  <input
                    value={editData.image || ''}
                    onChange={(e) => setEditData({ ...editData, image: e.target.value })}
                    className="w-full p-1 border"
                  />
                ) : (
                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover" />
                )}
              </td>
              <td className="p-4">
                {editingId === product.id ? (
                  <input
                    value={editData.name || ''}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full p-1 border"
                  />
                ) : (
                  product.name
                )}
              </td>
              <td className="p-4">
                {editingId === product.id ? (
                  <input
                    value={editData.unit || ''}
                    onChange={(e) => setEditData({ ...editData, unit: e.target.value })}
                    className="w-full p-1 border"
                  />
                ) : (
                  product.unit
                )}
              </td>
              <td className="p-4">
                {editingId === product.id ? (
                  <input
                    value={editData.category || ''}
                    onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                    className="w-full p-1 border"
                  />
                ) : (
                  product.category
                )}
              </td>
              <td className="p-4">
                {editingId === product.id ? (
                  <input
                    value={editData.brand || ''}
                    onChange={(e) => setEditData({ ...editData, brand: e.target.value })}
                    className="w-full p-1 border"
                  />
                ) : (
                  product.brand
                )}
              </td>
              <td className="p-4">
                {editingId === product.id ? (
                  <input
                    type="number"
                    value={editData.stock || 0}
                    onChange={(e) => setEditData({ ...editData, stock: parseInt(e.target.value) })}
                    className="w-full p-1 border"
                  />
                ) : (
                  product.stock
                )}
              </td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded ${product.status === 'In Stock' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                  {product.status}
                </span>
              </td>
              <td className="p-4">
                {editingId === product.id ? (
                  <>
                    <button onClick={handleSave} className="bg-blue-500 text-white px-2 py-1 mr-2">Save</button>
                    <button onClick={() => setEditingId(null)} className="bg-gray-500 text-white px-2 py-1">Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(product)} className="bg-yellow-500 text-white px-2 py-1 mr-2">Edit</button>
                    <button onClick={() => handleDelete(product.id)} className="bg-red-500 text-white px-2 py-1">Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;