import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, credentials);
      localStorage.setItem('token', res.data.token);
      window.location.href = '/';
    } catch (err) {
      toast.error('Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl mb-4">Login</h2>
        <input className="w-full p-2 mb-2 border" placeholder="Username" onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} />
        <input className="w-full p-2 mb-4 border" type="password" placeholder="Password" onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} />
        <button className="w-full bg-blue-500 text-white p-2" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;