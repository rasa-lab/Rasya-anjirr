import { useState } from 'react';
import { useAppStore } from '../store';
import { Users, Code, PlusCircle, Trophy, Folder, ArrowLeft } from 'lucide-react';

export default function OwnerScreen() {
  const setScreen = useAppStore((state) => state.setScreen);
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'Data User', icon: Users },
    { id: 'code', label: 'Generate Code', icon: Code },
    { id: 'creator', label: 'Pembuat', icon: PlusCircle },
    { id: 'leaderboard', label: 'Papan Peringkat', icon: Trophy },
    { id: 'files', label: 'File Manager', icon: Folder },
  ];

  return (
    <div className="flex h-screen bg-black text-white font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-zinc-950 border-r border-red-900/50 flex flex-col">
        <div className="p-6 border-b border-zinc-800 flex items-center gap-4">
          <button onClick={() => setScreen('dashboard')} className="p-2 hover:bg-zinc-900 rounded-lg transition-colors">
            <ArrowLeft size={20} className="text-zinc-400" />
          </button>
          <h1 className="font-bold text-red-500 tracking-widest">OWNER PANEL</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-red-900/30 text-white border border-red-900/50' : 'text-zinc-400 hover:bg-zinc-900'}`}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 bg-black">
        {activeTab === 'users' && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-red-500">Data User</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm text-zinc-400">
                <thead className="bg-zinc-950 text-zinc-300 uppercase">
                  <tr>
                    <th className="px-6 py-4">Username</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">IP / Lokasi</th>
                    <th className="px-6 py-4">Perangkat</th>
                    <th className="px-6 py-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-zinc-800 hover:bg-zinc-800/50">
                    <td className="px-6 py-4 font-bold text-white">user_123</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-blue-900/50 text-blue-400 rounded text-xs">Beginner</span></td>
                    <td className="px-6 py-4">192.168.1.1<br/><span className="text-xs text-zinc-500">Jakarta, ID</span></td>
                    <td className="px-6 py-4">Chrome / Windows 11</td>
                    <td className="px-6 py-4"><button className="text-red-500 hover:underline">Detail</button></td>
                  </tr>
                  <tr className="border-b border-zinc-800 hover:bg-zinc-800/50">
                    <td className="px-6 py-4 font-bold text-white">anon_99</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-zinc-800 text-zinc-400 rounded text-xs">Free</span></td>
                    <td className="px-6 py-4">10.0.0.5<br/><span className="text-xs text-zinc-500">Surabaya, ID</span></td>
                    <td className="px-6 py-4">Safari / iOS 17</td>
                    <td className="px-6 py-4"><button className="text-red-500 hover:underline">Detail</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-red-500">Generate Code Paket</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 max-w-2xl space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Pilih Paket</label>
                <select className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500">
                  <option>Beginner (Rp 8.000 / 1 Tahun)</option>
                  <option>Premium (Rp 12.000 / 1 Tahun)</option>
                  <option>Master (Rp 16.000 / 2 Tahun)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Nama Pengguna (Opsional)</label>
                <input type="text" placeholder="Untuk siapa kode ini?" className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Waktu Expired (Hari)</label>
                <input type="number" defaultValue={365} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500" />
              </div>
              <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors mt-4">
                Generate Code
              </button>
              
              <div className="mt-8 p-4 bg-black border border-zinc-800 rounded-lg">
                <p className="text-sm text-zinc-500 mb-2">Kode Terakhir Dibuat:</p>
                <div className="flex items-center justify-between bg-zinc-900 p-3 rounded border border-zinc-800">
                  <span className="font-mono text-green-400 font-bold tracking-widest">BGN-X9A2-KPLM-881Q</span>
                  <button className="text-sm text-blue-500 hover:underline">Salin</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'creator' && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-red-500">Pembuat (Manajemen)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Buat Akun Admin</h3>
                <input type="text" placeholder="Username" className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-3" />
                <input type="password" placeholder="Password" className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-3" />
                <label className="flex items-center gap-2 text-sm text-zinc-400 mb-4">
                  <input type="checkbox" /> Selamanya (Tanpa Expired)
                </label>
                <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold">Buat Akun</button>
              </div>
              
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Promo Paket</h3>
                <select className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-3">
                  <option>Beginner</option>
                  <option>Premium</option>
                  <option>Master</option>
                </select>
                <input type="number" placeholder="Harga Baru (Rp)" className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-3" />
                <input type="date" className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-4 text-zinc-400" />
                <button className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg font-bold">Buat Promo</button>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Buat Paket Baru</h3>
                <input type="text" placeholder="Nama Paket" className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-3" />
                <input type="number" placeholder="Harga (Rp)" className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-3" />
                <textarea placeholder="Fitur (pisahkan dengan koma)" rows={3} className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 mb-4 resize-none"></textarea>
                <button className="w-full py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold">Simpan Paket</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-red-500">Papan Informasi Peringkat</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                <p className="text-zinc-400 text-sm mb-2">Total User</p>
                <p className="text-4xl font-bold text-white">1,204</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                <p className="text-zinc-400 text-sm mb-2">User Aktif Hari Ini</p>
                <p className="text-4xl font-bold text-green-500">342</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                <p className="text-zinc-400 text-sm mb-2">Total Chat AI</p>
                <p className="text-4xl font-bold text-blue-500">89,021</p>
              </div>
            </div>
            
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-zinc-800 bg-zinc-950 font-bold">Top Pengguna (Berdasarkan Chat)</div>
              <div className="p-4 flex items-center justify-between border-b border-zinc-800/50 hover:bg-zinc-800/30">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-yellow-500 w-8 text-center">1</span>
                  <div>
                    <p className="font-bold">master_coder</p>
                    <p className="text-xs text-zinc-500">Paket Master</p>
                  </div>
                </div>
                <span className="font-mono text-zinc-400">12,405 chats</span>
              </div>
              <div className="p-4 flex items-center justify-between border-b border-zinc-800/50 hover:bg-zinc-800/30">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-zinc-300 w-8 text-center">2</span>
                  <div>
                    <p className="font-bold">ai_enthusiast</p>
                    <p className="text-xs text-zinc-500">Paket Premium</p>
                  </div>
                </div>
                <span className="font-mono text-zinc-400">8,192 chats</span>
              </div>
              <div className="p-4 flex items-center justify-between hover:bg-zinc-800/30">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-amber-600 w-8 text-center">3</span>
                  <div>
                    <p className="font-bold">newbie_12</p>
                    <p className="text-xs text-zinc-500">Paket Beginner</p>
                  </div>
                </div>
                <span className="font-mono text-zinc-400">5,033 chats</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'files' && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-red-500">File Manager Virtual</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="hover:text-white cursor-pointer">/root</span>
                  <span>/</span>
                  <span className="hover:text-white cursor-pointer">blackhawks_data</span>
                </div>
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded text-sm font-bold transition-colors">Upload File</button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 border border-zinc-800 rounded-lg flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/50 cursor-pointer transition-colors">
                  <Folder size={48} className="text-blue-500" />
                  <span className="text-sm font-bold">users_db</span>
                </div>
                <div className="p-4 border border-zinc-800 rounded-lg flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/50 cursor-pointer transition-colors">
                  <Folder size={48} className="text-blue-500" />
                  <span className="text-sm font-bold">chat_logs</span>
                </div>
                <div className="p-4 border border-zinc-800 rounded-lg flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/50 cursor-pointer transition-colors">
                  <Folder size={48} className="text-blue-500" />
                  <span className="text-sm font-bold">system_config</span>
                </div>
                <div className="p-4 border border-zinc-800 rounded-lg flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/50 cursor-pointer transition-colors">
                  <Code size={48} className="text-green-500" />
                  <span className="text-sm font-bold">prompt_core.json</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
