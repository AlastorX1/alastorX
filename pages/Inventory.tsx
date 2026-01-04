
import React, { useState } from 'react';
import { Product, Role, ProductStatus, ActivityLog } from '../types';
import { GeminiService } from '../services/geminiService';
import ManualAddModal from '../components/ManualAddModal';

interface InventoryProps {
  products: Product[];
  onRemoveProduct: (id: string) => void;
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  userRole: Role;
}

const Inventory: React.FC<InventoryProps> = ({ products, onRemoveProduct, onUpdateProduct, onAddProduct, userRole }) => {
  const [generatingCopy, setGeneratingCopy] = useState<string | null>(null);
  const [copyText, setCopyText] = useState<Record<string, string>>({});
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [selectedProductLog, setSelectedProductLog] = useState<string | null>(null);

  const canManage = userRole === 'admin' || userRole === 'seller';

  const generateAdCopy = async (product: Product) => {
    setGeneratingCopy(product.id);
    try {
      const copy = await GeminiService.generateMarketingCopy(product.name, product.description);
      setCopyText(prev => ({ ...prev, [product.id]: copy }));
      
      const newLog: ActivityLog = {
        id: `log-${Date.now()}`,
        action: 'AI Copy Generation',
        user: `User_${userRole}`,
        role: userRole,
        timestamp: new Date().toISOString(),
        details: 'Generated new marketing content using Gemini AI.'
      };
      onUpdateProduct({ ...product, logs: [newLog, ...product.logs] });
    } catch (err) {
      alert("Failed to generate ad copy.");
    } finally {
      setGeneratingCopy(null);
    }
  };

  const updateStatus = (product: Product, newStatus: ProductStatus) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action: 'Status Change',
      user: `User_${userRole}`,
      role: userRole,
      timestamp: new Date().toISOString(),
      details: `Status updated from ${product.status} to ${newStatus}.`
    };
    onUpdateProduct({ ...product, status: newStatus, logs: [newLog, ...product.logs] });
  };

  const getStatusColor = (status: ProductStatus) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-800';
      case 'Review': return 'bg-amber-100 text-amber-800';
      case 'Draft': return 'bg-gray-100 text-gray-800';
      case 'Archived': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion de l'Inventaire</h1>
          <p className="text-sm text-gray-500">Suivi méticuleux de vos {products.length} références</p>
        </div>
        {canManage && (
          <button 
            onClick={() => setShowManualAdd(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Ajout Manuel
          </button>
        )}
      </div>

      <ManualAddModal 
        isOpen={showManualAdd} 
        onClose={() => setShowManualAdd(false)} 
        onAdd={onAddProduct}
        userRole={userRole}
      />

      {products.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl py-20 text-center">
          <h2 className="text-xl font-bold text-gray-400">Aucun produit en stock</h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="w-full lg:w-32 h-32 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                          <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${getStatusColor(product.status)}`}>
                            {product.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">ID: {product.id} • Créé par: {product.createdBy}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</p>
                        <p className="text-xs text-emerald-600 font-bold">Marge: +${(product.price - product.cost).toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Suivi d'Activité</h4>
                          <button 
                            onClick={() => setSelectedProductLog(selectedProductLog === product.id ? null : product.id)}
                            className="text-xs text-indigo-600 font-bold hover:underline"
                          >
                            {selectedProductLog === product.id ? 'Fermer' : 'Voir Historique'}
                          </button>
                        </div>
                        
                        {selectedProductLog === product.id ? (
                          <div className="space-y-4 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                            {product.logs.map((log) => (
                              <div key={log.id} className="relative pl-4 border-l-2 border-indigo-100 pb-2">
                                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-indigo-500"></div>
                                <p className="text-xs font-bold text-gray-800">{log.action}</p>
                                <p className="text-[10px] text-gray-500">{new Date(log.timestamp).toLocaleString()} • {log.user} ({log.role})</p>
                                {log.details && <p className="text-[10px] text-gray-400 mt-1 italic">{log.details}</p>}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <p className="text-xs text-gray-600">Dernière action : {product.logs[0]?.action}</p>
                          </div>
                        )}
                      </div>

                      <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50">
                        <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Outils Vendeur</h4>
                        <div className="flex flex-wrap gap-2">
                          {canManage && (
                            <>
                              <select 
                                onChange={(e) => updateStatus(product, e.target.value as ProductStatus)}
                                className="text-xs border-none rounded bg-white shadow-sm px-2 py-1 font-bold text-gray-700"
                                value={product.status}
                              >
                                <option value="Draft">Draft</option>
                                <option value="Review">Review</option>
                                <option value="Active">Active</option>
                                <option value="Archived">Archived</option>
                              </select>
                              <button 
                                onClick={() => generateAdCopy(product)}
                                className="text-xs bg-indigo-600 text-white px-2 py-1 rounded font-bold hover:bg-indigo-700 disabled:opacity-50"
                                disabled={generatingCopy === product.id}
                              >
                                {generatingCopy === product.id ? 'IA...' : 'Gen Ad Copy'}
                              </button>
                            </>
                          )}
                        </div>
                        {copyText[product.id] && (
                          <div className="mt-2 p-2 bg-white rounded border border-indigo-100 text-[11px] italic text-gray-600 line-clamp-2">
                            "{copyText[product.id]}"
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                      {canManage && (
                        <button
                          onClick={() => onRemoveProduct(product.id)}
                          className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Supprimer Listing
                        </button>
                      )}
                      <button className="bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors">
                        Fiche Produit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inventory;
