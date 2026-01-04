
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { Product, Role } from '../types';

interface MarketplaceProps {
  onAddProduct: (product: Product) => void;
  inventory: Product[];
  userRole: Role;
}

const Marketplace: React.FC<MarketplaceProps> = ({ onAddProduct, inventory, userRole }) => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');
  const [showAssistant, setShowAssistant] = useState(false);

  const canAdd = userRole === 'admin' || userRole === 'seller';

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    
    setLoading(true);
    setError('');
    try {
      const results = await GeminiService.searchSuppliers(search);
      const formatted = results.map(p => ({
        ...p,
        status: 'Draft' as const,
        createdBy: 'AI_Import',
        logs: [{
          id: `log-${Date.now()}`,
          action: 'Product Discovered',
          user: 'System_AI',
          role: 'viewer' as Role,
          timestamp: new Date().toISOString(),
          details: 'Product suggested by Gemini AI search engine.'
        }]
      }));
      setProducts(formatted);
    } catch (err) {
      setError('Erreur lors de la recherche.');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = (product: Product) => {
    const enrichedProduct: Product = {
      ...product,
      status: 'Review',
      logs: [{
        id: `log-import-${Date.now()}`,
        action: 'Import to Shop',
        user: `User_${userRole}`,
        role: userRole,
        timestamp: new Date().toISOString(),
        details: 'Product imported to local inventory.'
      }, ...product.logs]
    };
    onAddProduct(enrichedProduct);
  };

  const isAlreadyAdded = (productId: string) => inventory.some(p => p.id === productId);

  return (
    <div className="space-y-8 md:space-y-12">
      {/* Hero Section */}
      <section className="bg-indigo-700 rounded-3xl md:rounded-[2.5rem] p-6 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full mb-4 md:mb-6 inline-block">
            Sourcing IA Temps Réel
          </span>
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight">Vendez partout, sans stock physique.</h1>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 p-1.5 md:p-2 bg-white rounded-2xl md:rounded-3xl shadow-2xl">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Que voulez-vous vendre ?"
              className="flex-1 px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl text-gray-900 focus:outline-none text-base md:text-lg font-medium"
            />
            <button
              disabled={loading}
              className="bg-indigo-600 text-white px-8 md:px-10 py-3 md:py-4 rounded-xl md:rounded-2xl font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Chercher"}
            </button>
          </form>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 md:w-96 h-64 md:h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </section>

      {/* Grid Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl md:rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-500">
            <div className="relative h-48 md:h-64 overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-black text-indigo-600 uppercase tracking-widest shadow-sm">
                  {product.category}
                </span>
              </div>
            </div>
            
            <div className="p-6 md:p-8 flex-1 flex flex-col">
              <h3 className="font-black text-gray-900 text-xl md:text-2xl leading-tight mb-2 md:mb-3">{product.name}</h3>
              <p className="text-gray-500 text-xs md:text-sm mb-6 line-clamp-2 leading-relaxed font-medium">
                {product.description}
              </p>
              
              <div className="mt-auto space-y-4 md:space-y-6">
                <div className="flex items-end justify-between border-t border-gray-50 pt-4 md:pt-6">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Livraison</p>
                    <div className="flex items-center gap-1.5 text-gray-900 text-xs md:text-sm font-bold">
                      <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      {product.estimatedDelivery}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Prix</p>
                    <p className="text-2xl md:text-3xl font-black text-indigo-600">${product.price.toFixed(2)}</p>
                  </div>
                </div>

                {canAdd && (
                  <button
                    onClick={() => handleImport(product)}
                    disabled={isAlreadyAdded(product.id)}
                    className={`w-full py-3 md:py-4 rounded-xl md:rounded-2xl font-black transition-all flex items-center justify-center gap-2 text-[10px] md:text-xs uppercase tracking-widest ${
                      isAlreadyAdded(product.id)
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95'
                    }`}
                  >
                    {isAlreadyAdded(product.id) ? 'Déjà ajouté' : 'Ajouter au catalogue'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FLOATING AI ASSISTANT - Mobile Friendly */}
      <div className="fixed bottom-20 md:bottom-8 right-6 md:right-8 z-50 flex flex-col items-end">
        {showAssistant && (
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-64 md:w-72 mb-4 p-5 animate-fade-in relative">
            <h4 className="font-black text-indigo-600 mb-2 text-sm md:text-base">Assistant NoStock ✨</h4>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-4">
              Je peux vous aider à sourcer des produits. Essayez "Montres connectées".
            </p>
            <button 
              onClick={() => setShowAssistant(false)}
              className="absolute top-2 right-2 text-gray-400"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        )}
        <button 
          onClick={() => setShowAssistant(!showAssistant)}
          className="bg-indigo-600 text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-indigo-700 transition-all active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default Marketplace;
