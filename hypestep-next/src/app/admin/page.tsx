'use client';
import { useState, useEffect } from 'react';

// Use a type instead of the global SNEAKERS import to avoid issues if any server/client mismatch occurs
import { SNEAKERS } from '@/constants';

export default function AdminImageSelector() {
  // Map of modelId -> current selected image URL
  const [selections, setSelections] = useState<Record<string, string>>({});

  useEffect(() => {
    // Inicializar el estado local usando la foto que está seteada actualmente
    const initialSelections: Record<string, string> = {};
    SNEAKERS.forEach(s => {
      // s.modelId holds the real chinese id
      const modelId = s.modelId || s.id;
      initialSelections[modelId] = s.image;
    });
    setSelections(initialSelections);
  }, []);

  const selectImage = async (productId: string, imageUrl: string) => {
    // Update local state right away for snappy feel
    setSelections(prev => ({ ...prev, [productId]: imageUrl }));

    // Send to backend route to save to JSON file
    try {
      await fetch('/api/save-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, imageUrl }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 bg-gray-50 min-h-screen">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">📸 Selector de Foto Principal</h1>
        <p className="text-gray-500 font-medium">
          Haz clic en la foto que muestra <strong>el par completo de frente</strong> (no la suela) para cada zapatilla.
          Se guarda automáticamente en tu disco.
        </p>
      </div>

      {SNEAKERS.map((p, i) => {
        const modelId = p.modelId || p.id;
        const currentSelected = selections[modelId];

        // Merge `images` array if missing `image` string
        const allImages = p.images?.length ? p.images : [p.image];

        return (
          <div key={modelId} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              <span className="bg-black text-white w-6 h-6 flex items-center justify-center rounded-full text-xs">
                {i + 1}
              </span>
              {p.name}
            </h3>
            
            <div className="flex overflow-x-auto gap-4 pb-4">
              {allImages.map((img, j) => {
                const isSelected = img === currentSelected;
                return (
                  <div 
                    key={`${modelId}-${j}`}
                    onClick={() => selectImage(modelId, img)}
                    className={`
                      cursor-pointer relative flex-shrink-0 w-32 aspect-square rounded-xl overflow-hidden
                      border-4 transition-all
                      ${isSelected ? 'border-black transform scale-105' : 'border-transparent hover:border-gray-200'}
                    `}
                  >
                    {isSelected && (
                      <div className="absolute top-2 left-2 bg-black text-white text-[10px] font-black tracking-widest px-2 py-1 rounded-full uppercase z-10">
                        Principal
                      </div>
                    )}
                    <img 
                      src={img} 
                      alt="" 
                      className="w-full h-full object-contain bg-gray-50"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
