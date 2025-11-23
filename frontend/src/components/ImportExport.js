import axios from 'axios';
import toast from 'react-hot-toast';

const ImportExport = ({ onImport }) => {
  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/products/import`, formData);
      toast.success(`Imported: ${res.data.added} added, ${res.data.skipped} skipped`);
      onImport();
    } catch (err) {
      toast.error('Import failed');
    }
  };

  const handleExport = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'products.csv');
      document.body.appendChild(link);
      link.click();
      toast.success('Exported successfully');
    } catch (err) {
      toast.error('Export failed');
    }
  };

  return (
    <div className="flex space-x-2">
      <input type="file" accept=".csv" onChange={handleImport} className="hidden" id="import-file" />
      <label htmlFor="import-file" className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer">Import CSV</label>
      <button onClick={handleExport} className="bg-blue-500 text-white px-4 py-2 rounded">Export CSV</button>
    </div>
  );
};

export default ImportExport;