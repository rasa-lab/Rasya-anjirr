import React, { useState } from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const setScreen = useAppStore((state) => state.setScreen);
  const setUser = useAppStore((state) => state.setUser);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === '926285638382789282786527827' && password === '622728829076393877928836377') {
      setUser({ username: 'Owner', role: 'owner' });
      setScreen('owner');
    } else if (username && password) {
      // Basic login for normal users
      setUser({ username, role: 'free' });
      setScreen('dashboard');
    } else {
      setError('Username and Password required');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl border border-red-900/50 shadow-2xl shadow-red-900/20"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-red-500 tracking-wider">BLACKHAWKS</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
              placeholder="Enter password"
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
          >
            LOGIN / REGISTER
          </button>
        </form>
      </motion.div>
    </div>
  );
}
