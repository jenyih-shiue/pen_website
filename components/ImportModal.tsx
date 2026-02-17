
import React, { useState, useRef } from 'react';
import { Icons } from '../constants';
import { ItemCategory } from '../types';

interface ImportModalProps {
  onImport: (data: any[]) => void;
  onClose: () => void;
}

const ImportModal: React.FC<ImportModalProps> = ({ onImport, onClose }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'json'>('html');
  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 精簡型映射函式：嚴格遵守四分類規則
  const mapCategory = (val: string): ItemCategory => {
    const v = val.toLowerCase();
    // 鋼筆
    if (v.includes('鋼筆') || v.includes('fountain')) return ItemCategory.FOUNTAIN_PEN;
    // 自動鉛筆
    if (v.includes('自動鉛筆') || (v.includes('pencil') && v.includes('mechanical'))) return ItemCategory.MECHANICAL_PENCIL;
    // 專指鉛筆也歸入自動鉛筆（依據常見文具收藏習慣）
    if (v.includes('鉛筆') || v.includes('pencil')) return ItemCategory.MECHANICAL_PENCIL;
    // 原子筆
    if (v.includes('原子筆') || v.includes('ballpoint')) return ItemCategory.BALLPOINT;
    
    // 其餘一律歸類為其他 (Other)
    return ItemCategory.OTHER;
  };

  const handleJsonImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (Array.isArray(parsed)) {
        const formatted = parsed.map(item => ({
          ...item,
          category: item.category ? mapCategory(String(item.category)) : ItemCategory.OTHER
        }));
        onImport(formatted);
        onClose();
      } else {
        setError('資料格式必須為陣列。');
      }
    } catch (e) {
      setError('無效的 JSON 格式。');
    }
  };

  const handleFolderUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    setError('');

    try {
      const fileList = Array.from(files) as any[];
      const htmlFiles = fileList
        .filter(f => f.name.endsWith('.html'))
        .sort((a, b) => a.webkitRelativePath.split('/').length - b.webkitRelativePath.split('/').length);
      
      let targetHtmlFile = null;
      let table: HTMLTableElement | null = null;

      for (const file of htmlFiles) {
        const content = await file.text();
        const parser = new DOMParser();
        const tempDoc = parser.parseFromString(content, 'text/html');
        const tempTable = tempDoc.querySelector('table');
        if (tempTable) {
          targetHtmlFile = file;
          table = tempTable as HTMLTableElement;
          break;
        }
      }
      
      if (!targetHtmlFile || !table) {
        throw new Error('找不到包含資料表格的 HTML 檔案。');
      }

      const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent?.trim().toLowerCase() || '');
      const rows = Array.from(table.querySelectorAll('tbody tr'));

      const importedData = rows.map((row, rowIndex) => {
        const cells = Array.from(row.querySelectorAll('td'));
        const item: any = { id: `notion-${rowIndex}-${Date.now()}` };

        headers.forEach((header, i) => {
          const cell = cells[i];
          if (!cell) return;

          const text = cell.textContent?.trim() || '';
          const img = cell.querySelector('img');
          const link = cell.querySelector('a');
          
          if (img || (link && link.getAttribute('href')?.match(/\.(jpg|jpeg|png|gif|webp)$/i))) {
            const imgSrc = img ? img.getAttribute('src') : link?.getAttribute('href');
            if (imgSrc) {
              const decodedPath = decodeURIComponent(imgSrc).replace(/^\.\//, '');
              const targetFile = fileList.find(f => f.webkitRelativePath.endsWith(decodedPath));
              if (targetFile) {
                item.imageUrl = URL.createObjectURL(targetFile);
              }
            }
          }

          const h = header;
          if (h.includes('name') || h.includes('名稱') || h.includes('題目') || h.includes('title')) {
            item.name = text;
          } else if (h.includes('brand') || h.includes('品牌')) {
            item.brand = text;
          } else if (h.includes('model') || h.includes('型號')) {
            item.model = text;
          } else if (h.includes('type') || h.includes('category') || h.includes('種類') || h.includes('類別') || h.includes('類型') || h.includes('分類')) {
            item.category = mapCategory(text);
          } else if (h.includes('color') || h.includes('顏色')) {
            item.color = text;
          } else if (h.includes('material') || h.includes('材質')) {
            item.material = text;
          } else if (h.includes('nib') || h.includes('尖') || h.includes('筆尖')) {
            item.nibSize = text;
          } else if (h.includes('date') || h.includes('日期') || h.includes('購入')) {
            item.acquisitionDate = text;
          } else if (h.includes('desc') || h.includes('備註') || h.includes('描述')) {
            item.description = text;
          }
        });

        if (!item.category && cells[0]) {
          const firstColText = cells[0].textContent?.trim() || '';
          item.category = mapCategory(firstColText);
        }

        if (!item.model && item.name) item.model = item.name;
        if (!item.name && item.model) item.name = item.model;
        if (!item.category) item.category = ItemCategory.OTHER;
        
        return item;
      }).filter(item => item.name || item.model);

      if (importedData.length === 0) {
        throw new Error('未能從表格中解析出任何資料。');
      }

      onImport(importedData);
      onClose();
    } catch (err: any) {
      setError(err.message || '解析失敗');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex border-b border-zinc-800">
          <button 
            onClick={() => setActiveTab('html')}
            className={`flex-1 py-4 text-sm font-bold transition-colors ${activeTab === 'html' ? 'text-amber-500 bg-amber-500/5 border-b-2 border-amber-500' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Notion HTML 匯出 (含照片)
          </button>
          <button 
            onClick={() => setActiveTab('json')}
            className={`flex-1 py-4 text-sm font-bold transition-colors ${activeTab === 'json' ? 'text-amber-500 bg-amber-500/5 border-b-2 border-amber-500' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            JSON 文字匯入
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'html' ? (
            <div className="text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-500">
                  <Icons.Database />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">上傳 Notion 匯出內容</h2>
                <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
                  系統將會自動從您的 Notion 屬性中識別「<strong>Type</strong>」欄位。僅區分「鋼筆」、「自動鉛筆」、「原子筆」，其餘項目將自動歸類至「其它」。
                </p>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                /* @ts-ignore */
                webkitdirectory=""
                directory=""
                onChange={handleFolderUpload}
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className={`w-full py-8 border-2 border-dashed border-zinc-700 rounded-xl hover:border-amber-500/50 hover:bg-amber-500/5 transition-all group ${isProcessing ? 'opacity-50 cursor-wait' : ''}`}
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-zinc-400 group-hover:text-amber-500 font-bold text-lg">
                    {isProcessing ? '正在分析檔案結構...' : '選擇匯出的資料夾'}
                  </span>
                  {!isProcessing && <span className="text-zinc-600 text-xs italic">選取解壓縮後的 Notion 匯出目錄</span>}
                </div>
              </button>
            </div>
          ) : (
            <div>
              <textarea
                className="w-full h-48 bg-black/50 border border-zinc-700 rounded-lg p-4 text-xs font-mono text-zinc-300 focus:outline-none focus:border-amber-500/50 mb-4"
                placeholder='[{"brand": "Lamy", "model": "2000", "category": "Fountain Pen", ...}]'
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
              />
              <button 
                onClick={handleJsonImport}
                className="w-full py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition-all font-bold"
              >
                匯入 JSON
              </button>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-start gap-3">
              <span className="mt-0.5">⚠️</span> 
              <div>
                <p className="font-bold mb-1">匯入失敗</p>
                <p className="opacity-80 text-xs">{error}</p>
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-zinc-500 hover:text-white transition-colors text-sm"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportModal;
