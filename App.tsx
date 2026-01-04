
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Inventory from './pages/Inventory';
import { StorageService } from './services/storageService';
import { Product, Role } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'marketplace' | 'inventory'>('marketplace');
  const [inventory, setInventory] = useState<Product[]>([]);
  const [userRole, setUserRole] = useState<Role>('viewer');

  useEffect(() => {
    setInventory(StorageService.getProducts());
  }, []);

  const handleAddProduct = (product: Product) => {
    const updated = StorageService.addProduct(product);
    setInventory(updated);
  };

  const handleUpdateProduct = (product: Product) => {
    const updated = StorageService.updateProduct(product);
    setInventory(updated);
  };

  const handleRemoveProduct = (id: string) => {
    const updated = StorageService.removeProduct(id);
    setInventory(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fc]">
      <Navbar 
        currentTab={activeTab} 
        setTab={setActiveTab} 
        userRole={userRole} 
      />
      
      {/* Ajustement du padding bottom pour mobile (pb-24) à cause de la Bottom Nav */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 pb-24 md:pb-12">
        <div className="animate-fade-in">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'marketplace' && (
            <Marketplace 
              onAddProduct={handleAddProduct} 
              inventory={inventory} 
              userRole={userRole}
            />
          )}
          {activeTab === 'inventory' && (
            <Inventory 
              products={inventory} 
              onRemoveProduct={handleRemoveProduct} 
              onUpdateProduct={handleUpdateProduct}
              onAddProduct={handleAddProduct}
              userRole={userRole}
            />
          )}
        </div>
      </main>

      {/* Footer uniquement visible sur desktop pour alléger le mobile */}
      <footer className="bg-white border-t border-gray-100 py-12 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-xl font-black text-gray-900 tracking-tighter">NOSTOCK<span className="text-indigo-600">.</span></span>
            <p className="text-xs text-gray-400 mt-1 font-bold uppercase tracking-widest">Base de données Cloud Local Active</p>
          </div>
          
          <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
            {(['viewer', 'seller', 'admin'] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setUserRole(r)}
                className={`px-5 py-2 rounded-xl text-[10px] font-black transition-all uppercase tracking-wider ${
                  userRole === r 
                  ? 'bg-white text-indigo-600 shadow-sm border border-gray-100' 
                  : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        /* Style pour masquer la scrollbar mais garder le scroll */
        .custom-scrollbar::-webkit-scrollbar {
          width: 0px;
          background: transparent;
        }
      `}</style>
    </div>
  );
};

export default App;
