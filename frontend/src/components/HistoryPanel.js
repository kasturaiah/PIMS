const HistoryPanel = ({ product, history }) => {
  return (
    <div className="w-1/3 bg-white shadow-md p-4 ml-4">
      <h2 className="text-xl font-bold mb-4">History for {product.name}</h2>
      <ul>
        {history.map((log) => (
          <li key={log.id} className="mb-2 p-2 border rounded">
            <p>Date: {new Date(log.timestamp).toLocaleString()}</p>
            <p>Old Stock: {log.oldStock}</p>
            <p>New Stock: {log.newStock}</p>
            <p>Changed By: {log.changedBy}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryPanel;