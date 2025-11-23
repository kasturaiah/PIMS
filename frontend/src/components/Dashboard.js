import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import ProductTable from './ProductTable';
import SearchBar from './SearchBar';
import ImportExport from './ImportExport';
import HistoryPanel from './HistoryPanel';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products`);
      setProducts(res.data);
      setFilteredProducts(res.data);
      setCategories([...new Set(res.data.map(p => p.category))]);
    } catch (err) {
      toast.error('Failed to fetch products');
    }
  };

  const handleSearch = async (query) => {
    if (query) {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products/search?name=${query}`);
        setFilteredProducts(res.data);
      } catch (err) {
        toast.error('Search failed');
      }
    } else {
      setFilteredProducts(products);
    }
  };

  const handleFilter = (category) => {
    if (category) {
      setFilteredProducts(products.filter(p => p.category === category));
    } else {
      setFilteredProducts(products);
    }
  };

  const handleSelectProduct = async (product) => {
    setSelectedProduct(product);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products/${product.id}/history`);
      setHistory(res.data);
    } catch (err) {
      toast.error('Failed to fetch history');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto flex">
        <div className="flex-1">
          <header className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">Product Inventory</h1>
            <ImportExport onImport={fetchProducts} />
          </header>
          <SearchBar onSearch={handleSearch} onFilter={handleFilter} categories={categories} />
          <ProductTable products={filteredProducts} onSelect={handleSelectProduct} onUpdate={fetchProducts} />
        </div>
        {selectedProduct && <HistoryPanel product={selectedProduct} history={history} />}
      </div>
    </div>
  );
};

export default Dashboard;