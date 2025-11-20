'use client';

import { useStore } from '@/lib/store';
import { Wine, ChefHat } from 'lucide-react';

export default function Header() {
  const { mode, setMode } = useStore();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              C
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">CAMI</h1>
              <p className="text-xs text-gray-500">Taste Simulator</p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setMode('bartender')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                mode === 'bartender'
                  ? 'bg-white shadow-sm text-amber-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Wine size={18} />
              <span className="font-medium">Bartender</span>
            </button>
            <button
              onClick={() => setMode('chef')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                mode === 'chef'
                  ? 'bg-white shadow-sm text-orange-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <ChefHat size={18} />
              <span className="font-medium">Chef</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
