
import React, { useState, useMemo } from 'react';
import { CollectionItem, ItemCategory } from './types';
import { MOCK_COLLECTION, Icons } from './constants';
import CollectionCard from './components/CollectionCard';
import DetailModal from './components/DetailModal';
import ImportModal from './components/ImportModal';
import MusicPlayer from './components/MusicPlayer';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [items, setItems] = useState<CollectionItem[]>(MOCK_COLLECTION);
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // 定義嚴格的顯示順序：鋼筆 -> 自動鉛筆 -> 原子筆 -> 其它
  const categoryOrder = [
    ItemCategory.FOUNTAIN_PEN,
    ItemCategory.MECHANICAL_PENCIL,
    ItemCategory.BALLPOINT,
    ItemCategory.OTHER,
  ];

  // 根據權重排序現有的類別
  const categories = useMemo(() => {
    const uniqueCats: ItemCategory[] = Array.from(new Set(items.map(item => item.category)));
    
    const sortedCats = [...uniqueCats].sort((a: ItemCategory, b: ItemCategory) => {
      const indexA = categoryOrder.indexOf(a);
      const indexB = categoryOrder.indexOf(b);
      
      // 按預定義順序排列
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return (a as string).localeCompare(b as string);
    });

    return ['All', ...sortedCats];
  }, [items]);

  // 更新翻譯
  const translateCategory = (cat: string) => {
    switch (cat) {
      case 'All': return '全部顯示';
      case ItemCategory.FOUNTAIN_PEN: return '鋼筆';
      case ItemCategory.MECHANICAL_PENCIL: return '自動鉛筆';
      case ItemCategory.BALLPOINT: return '原子筆';
      case ItemCategory.OTHER: return '其它';
      default: return cat;
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const brand = item.brand || '';
      const model = item.model || '';
      const matchesSearch = model.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, activeCategory]);

  const stats = useMemo(() => ({
    total: items.length,
    pens: items.filter(i => i.category === ItemCategory.FOUNTAIN_PEN).length,
    pencils: items.filter(i => i.category === ItemCategory.MECHANICAL_PENCIL).length,
    brands: new Set(items.map(i => i.brand)).size
  }), [items]);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await geminiService.analyzeCollection(items);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleImport = (newItems: any[]) => {
    const formatted = newItems.map((ni, idx) => ({
      id: ni.id || `import-${Date.now()}-${idx}`,
      name: ni.name || `${ni.brand || ''} ${ni.model || ''}`.trim() || '未命名項目',
      brand: ni.brand || '未知品牌',
      model: ni.model || '未知型號',
      category: ni.category || ItemCategory.OTHER,
      color: ni.color || '預設',
      material: ni.material || '預設',
      acquisitionDate: ni.acquisitionDate || new Date().toISOString(),
      nibSize: ni.nibSize || '',
      imageUrl: ni.imageUrl || `https://picsum.photos/seed/${idx}/800/600`,
      description: ni.description || '從 Notion 匯入的珍藏。'
    }));
    setItems(formatted);
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-200 selection:bg-amber-500/30">
      <nav className="sticky top-0 z-40 bg-black/40 backdrop-blur-xl border-b border-white/5 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-900/20">
              <Icons.Feather />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white italic">The Scribe's Vault</h1>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <MusicPlayer isPlaying={isMusicPlaying} onToggle={setIsMusicPlaying} />
            <div className="relative flex-1 md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                <Icons.Search />
              </div>
              <input 
                type="text" 
                placeholder="搜尋品牌或型號..." 
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500/50 transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsImportModalOpen(true)}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-full text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-amber-600/20"
            >
              <Icons.Database /> <span className="hidden sm:inline">匯入 Notion</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 lg:p-12">
        <section className="mb-12">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 border-b border-zinc-800 pb-12">
            <div className="max-w-2xl">
              <h2 className="text-6xl font-bold text-white mb-6 leading-tight">Curated <span className="text-amber-500 italic">Fine Writing</span> Collection.</h2>
              <p className="text-lg text-zinc-400 leading-relaxed font-light">
                數位化個人收藏，分享給愛筆成痴的每一位筆友！
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center border-l border-zinc-800 pl-4">
                <div className="text-3xl font-bold text-white mb-1">{stats.total}</div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">總數</div>
              </div>
              <div className="text-center border-l border-zinc-800 pl-4">
                <div className="text-3xl font-bold text-white mb-1">{stats.pens}</div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">鋼筆</div>
              </div>
              <div className="text-center border-l border-zinc-800 pl-4">
                <div className="text-3xl font-bold text-white mb-1">{stats.pencils}</div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">自動鉛筆</div>
              </div>
              <div className="text-center border-l border-zinc-800 pl-4">
                <div className="text-3xl font-bold text-white mb-1">{stats.brands}</div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">品牌</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12 bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[100px] -z-10"></div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h3 className="text-xl font-bold text-amber-500 mb-2 flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
                AI 收藏鑑定師
              </h3>
              <p className="text-zinc-400 text-sm max-w-xl">
                讓 Gemini 分析您的現有收藏品味，並根據您的品牌忠誠度與書寫偏好，建議您的下一支「夢幻神筆」。
              </p>
            </div>
            <button 
              onClick={runAnalysis}
              disabled={isAnalyzing}
              className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 disabled:opacity-50 text-white rounded-xl font-bold transition-all whitespace-nowrap"
            >
              {isAnalyzing ? '正在鑑定中...' : '開始鑑定'}
            </button>
          </div>
          {aiAnalysis && (
            <div className="mt-6 pt-6 border-t border-amber-500/10 text-zinc-300 italic text-sm leading-relaxed prose prose-invert max-w-none">
              {aiAnalysis.split('\n').map((para, i) => <p key={i} className="mb-3">{para}</p>)}
            </div>
          )}
        </section>

        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                activeCategory === cat 
                ? 'bg-amber-500 text-black border-amber-500 shadow-xl shadow-amber-500/30 scale-105' 
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {translateCategory(cat)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <CollectionCard 
              key={item.id} 
              item={item} 
              onClick={(it) => setSelectedItem(it)} 
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24 bg-zinc-900/10 rounded-3xl border border-dashed border-zinc-800">
            <div className="text-zinc-600 mb-4 flex justify-center scale-150"><Icons.Search /></div>
            <p className="text-zinc-400 font-medium text-lg">找不到符合條件的收藏品。</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
              className="mt-6 text-amber-500 font-bold hover:underline"
            >
              重設所有過濾條件
            </button>
          </div>
        )}
      </main>

      <DetailModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
      
      {isImportModalOpen && (
        <ImportModal 
          onImport={handleImport}
          onClose={() => setIsImportModalOpen(false)}
        />
      )}

      <footer className="mt-20 border-t border-zinc-800 py-12 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-zinc-500 text-xs flex items-center gap-2">
            <Icons.Feather />
            © {new Date().getFullYear()} The Scribe's Vault. 文具收藏的數位歸宿。
          </div>
          <div className="flex gap-6 text-zinc-400 text-xs font-medium">
            <a href="#" className="hover:text-amber-500 transition-colors">Notion 匯出教學</a>
            <a href="#" className="hover:text-amber-500 transition-colors">隱私與資料權</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
