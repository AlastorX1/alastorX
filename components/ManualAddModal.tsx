
import React, { useState, useMemo } from 'react';
import { Product, Role } from '../types';
import { GeminiService } from '../services/geminiService';

interface ManualAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (product: Product) => void;
  userRole: Role;
}

const ManualAddModal: React.FC<ManualAddModalProps> = ({ isOpen, onClose, onAdd, userRole }) => {
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    cost: '',
    category: 'Electronics',
    estimatedDelivery: '3-5 jours ouvrés',
    stockStatus: 'In Stock' as any,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400'
  });

  const margin = useMemo(() => {
    const p = parseFloat(formData.price) || 0;
    const c = parseFloat(formData.cost) || 0;
    return p - c;
  }, [formData.price, formData.cost]);

  if (!isOpen) return null;

  const handleAiImage = async () => {
    if (!formData.name) return;
    setIsGeneratingImg(true);
    const img = await GeminiService.generateProductImage(formData.name);
    if (img) setFormData(prev => ({ ...prev, imageUrl: img }));
    setIsGeneratingImg(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (margin < 0) return alert("Le prix de vente doit être supérieur au coût !");

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      ...formData,
      price: parseFloat(formData.price),
      cost: parseFloat(formData.cost),
      supplier: 'Manual Entry',
      status: 'Review',
      createdBy: userRole,
      logs: [{
        id: `log-${Date.now()}`,
        action: 'Creation',
        user: userRole,
        role: userRole,
        timestamp: new Date().toISOString()
      }]
    };
    onAdd(newProduct);
    onClose();
    setFormData({
      name: '', description: '', price: '', cost: '',
      category: 'Electronics', estimatedDelivery: '3-5 jours ouvrés',
      stockStatus: 'In Stock', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400'
    });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-4 bg-gray-900/60 backdrop-blur-md">
      {/* Mobile: Fullscreen | Desktop: Card */}
      <div className="bg-white w-full h-full md:h-auto md:max-w-4xl md:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-screen md:max-h-[90vh]">
        
        {/* Left Side: Visual Preview - On Mobile, it's a smaller header */}
        <div className="md:w-2/5 bg-gray-50 p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col">
          <div className="flex justify-between items-center md:hidden mb-4">
             <h2 className="text-xl font-black text-gray-900">Nouveau Produit</h2>
             <button onClick={onClose} className="p-2 bg-gray-200 rounded-full">
               <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
             </button>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="relative group aspect-video md:aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-inner bg-white border border-gray-200">
              <img src={formData.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Preview" />
              {isGeneratingImg && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>
            <button 
              type="button" 
              onClick={handleAiImage}
              className="py-3 md:py-4 w-full bg-white border border-indigo-100 text-indigo-600 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              ✨ IA Photo Pro
            </button>
          </div>
          
          <div className="mt-4 md:mt-8 p-4 md:p-6 bg-indigo-600 rounded-2xl md:rounded-3xl text-white shadow-xl shadow-indigo-100">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-1">Marge estimée</p>
            <div className="text-2xl md:text-4xl font-black">${margin.toFixed(2)}</div>
          </div>
        </div>

        {/* Right Side: Form Content */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto custom-scrollbar">
          <div className="hidden md:flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">Détails de vente</h2>
              <p className="text-gray-400 text-sm font-medium mt-1">Prêt à être listé mondialement.</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.3" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 gap-4 md:gap-6">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Nom Commercial</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 rounded-xl md:rounded-2xl p-3 md:p-4 font-semibold outline-none transition-all text-sm md:text-base" placeholder="ex: Casque Bluetooth V5" />
              </div>

              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Catégorie</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-50 border-transparent focus:bg-white rounded-xl md:rounded-2xl p-3 md:p-4 font-semibold outline-none transition-all appearance-none text-sm md:text-base">
                    <option>Electronics</option><option>Apparel</option><option>Home Goods</option><option>Beauty</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Disponibilité</label>
                  <select value={formData.stockStatus} onChange={e => setFormData({...formData, stockStatus: e.target.value})} className="w-full bg-gray-50 border-transparent focus:bg-white rounded-xl md:rounded-2xl p-3 md:p-4 font-semibold outline-none transition-all appearance-none text-sm md:text-base">
                    <option value="In Stock">En Stock</option><option value="Low Stock">Stock Faible</option><option value="Out of Stock">Rupture</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Coût fournisseur</label>
                  <input required type="number" step="0.01" value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} className="w-full bg-gray-50 border-transparent focus:bg-white rounded-xl md:rounded-2xl p-3 md:p-4 font-semibold outline-none transition-all text-sm md:text-base" placeholder="0.00" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Prix Public</label>
                  <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-gray-50 border-transparent focus:bg-white rounded-xl md:rounded-2xl p-3 md:p-4 font-semibold outline-none transition-all text-sm md:text-base" placeholder="0.00" />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Délai Logistique</label>
                <input required value={formData.estimatedDelivery} onChange={e => setFormData({...formData, estimatedDelivery: e.target.value})} className="w-full bg-gray-50 border-transparent focus:bg-white rounded-xl md:rounded-2xl p-3 md:p-4 font-semibold outline-none transition-all text-sm md:text-base" placeholder="ex: 2-4 jours" />
              </div>
            </div>

            <div className="pt-4 md:pt-6 flex flex-col-reverse md:flex-row gap-3">
              <button type="button" onClick={onClose} className="w-full md:flex-1 py-3 md:py-4 text-gray-500 font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-gray-50 rounded-xl md:rounded-2xl transition-all">
                Annuler
              </button>
              <button type="submit" className="w-full md:flex-[2] py-3 md:py-4 bg-indigo-600 text-white font-black text-[10px] md:text-xs uppercase tracking-widest rounded-xl md:rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
                Publier le listing
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ManualAddModal;
