
import React, { useState, useEffect } from 'react';
import { CollectionItem } from '../types';
import { geminiService } from '../services/geminiService';
import { Icons } from '../constants';

interface DetailModalProps {
  item: CollectionItem | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  const [insights, setInsights] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (item) {
      setLoading(true);
      geminiService.getPenInsights(item.model, item.brand).then(res => {
        setInsights(res || '');
        setLoading(false);
      });
    } else {
      setInsights('');
    }
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/40 text-white rounded-full hover:bg-white/20 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="w-full md:w-1/2 overflow-hidden">
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 overflow-y-auto">
          <header className="mb-6">
            <div className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-1">{item.brand}</div>
            <h2 className="text-4xl font-bold text-white mb-2">{item.model}</h2>
            <div className="flex flex-wrap gap-2 text-sm text-zinc-400">
              <span className="flex items-center gap-1">
                <span className="text-amber-500/50">•</span> {item.category}
              </span>
              <span className="flex items-center gap-1">
                <span className="text-amber-500/50">•</span> {item.nibSize}
              </span>
              <span className="flex items-center gap-1">
                <span className="text-amber-500/50">•</span> {item.material}
              </span>
            </div>
          </header>

          <section className="mb-8">
            <h3 className="text-amber-500 flex items-center gap-2 font-semibold mb-4 text-sm uppercase tracking-wider">
              <Icons.Database /> Historical Context & Insights
            </h3>
            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-zinc-800 rounded w-full"></div>
                <div className="h-4 bg-zinc-800 rounded w-5/6"></div>
                <div className="h-4 bg-zinc-800 rounded w-4/6"></div>
              </div>
            ) : (
              <div className="prose prose-invert prose-amber max-w-none text-zinc-300 leading-relaxed text-sm">
                {insights.split('\n').map((line, i) => (
                  <p key={i} className="mb-3">{line}</p>
                ))}
              </div>
            )}
          </section>

          <div className="border-t border-zinc-800 pt-6 mt-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-zinc-500 text-[10px] uppercase font-bold">Acquired</div>
                <div className="text-white text-sm">{new Date(item.acquisitionDate).toLocaleDateString()}</div>
              </div>
              <div>
                <div className="text-zinc-500 text-[10px] uppercase font-bold">Primary Color</div>
                <div className="text-white text-sm">{item.color}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
