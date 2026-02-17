
import React from 'react';
import { CollectionItem, ItemCategory } from '../types';
import { Icons } from '../constants';

interface CollectionCardProps {
  item: CollectionItem;
  onClick: (item: CollectionItem) => void;
}

const CollectionCard: React.FC<CollectionCardProps> = ({ item, onClick }) => {
  // 輔助函式：根據類別選擇圖示
  const CategoryIcon = () => {
    switch (item.category) {
      case ItemCategory.FOUNTAIN_PEN: return <Icons.Feather />;
      case ItemCategory.MECHANICAL_PENCIL: return <Icons.Pencil />;
      default: return <Icons.PenTool />;
    }
  };

  return (
    <div 
      className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer transition-all hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10"
      onClick={() => onClick(item)}
    >
      <div className="aspect-[4/3] overflow-hidden bg-zinc-950">
        <img 
          src={item.imageUrl || `https://picsum.photos/seed/${item.id}/800/600`} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-black tracking-widest text-amber-500 uppercase px-2 py-0.5 bg-amber-500/10 rounded">
            {item.brand}
          </span>
          <div className="text-zinc-500 transform group-hover:text-amber-500 transition-colors">
            <CategoryIcon />
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors truncate">
          {item.model}
        </h3>
        
        <div className="flex gap-2 mb-3">
          {item.nibSize && (
            <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 border border-zinc-700">
              {item.nibSize}
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 border border-zinc-700">
            {item.material}
          </span>
        </div>
        
        <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed italic">
          "{item.description}"
        </p>
      </div>

      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="p-2 bg-black/60 backdrop-blur-md rounded-full text-amber-500">
          <Icons.Star />
        </div>
      </div>
    </div>
  );
};

export default CollectionCard;
