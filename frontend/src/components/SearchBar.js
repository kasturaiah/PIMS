import { useState } from 'react';

const SearchBar = ({ onSearch, onFilter, categories }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleFilterChange = (e) => {
    setSelectedCategory(e.target.value);
    onFilter(e.target.value);
  };

  return (
    <div className="flex mb-4 space-x-4">
      <input
        type="text"
        placeholder="Search by name..."
        value={query}
        onChange={handleSearchChange}
        className="flex-1 p-2 border rounded"
      />
      <select value={selectedCategory} onChange={handleFilterChange} className="p-2 border rounded">
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;