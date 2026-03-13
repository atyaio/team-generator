import { useState } from 'react';
import { UserMinus, X, Plus } from 'lucide-react';
import type { AvoidPair } from '../lib/teamGenerator';

interface AvoidPairingInputProps {
  players: string[];
  avoidPairs: AvoidPair[];
  setAvoidPairs: React.Dispatch<React.SetStateAction<AvoidPair[]>>;
}

export function AvoidPairingInput({ players, avoidPairs, setAvoidPairs }: AvoidPairingInputProps) {
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');

  const handleAddPair = () => {
    if (p1 && p2 && p1 !== p2) {
      // Check if already exists
      const exists = avoidPairs.some(
        pair => (pair.player1 === p1 && pair.player2 === p2) || (pair.player1 === p2 && pair.player2 === p1)
      );
      if (!exists) {
        setAvoidPairs([...avoidPairs, { id: crypto.randomUUID(), player1: p1, player2: p2 }]);
        setP1('');
        setP2('');
      }
    }
  };

  const removePair = (id: string) => {
    setAvoidPairs(avoidPairs.filter(p => p.id !== id));
  };

  return (
    <div className="bg-gaming-card/40 border-2 border-white/5 rounded-xl p-6 relative overflow-hidden group">
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-500/5 blur-[60px] -z-10 group-hover:bg-red-500/10 transition-colors" />
      
      <h2 className="text-sm font-heading tracking-[0.2em] flex items-center gap-3 text-white mb-6 uppercase">
        <UserMinus className="w-5 h-5 text-red-500" />
        AVOID PAIRING
      </h2>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={p1}
            onChange={(e) => setP1(e.target.value)}
            className="bg-black/40 border border-white/10 rounded px-3 py-2 text-xs font-body uppercase text-gray-300 focus:outline-none focus:border-red-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">SELECT PLAYER 1</option>
            {players.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <select
            value={p2}
            onChange={(e) => setP2(e.target.value)}
            className="bg-black/40 border border-white/10 rounded px-3 py-2 text-xs font-body uppercase text-gray-300 focus:outline-none focus:border-red-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">SELECT PLAYER 2</option>
            {players.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
        
        <button
          onClick={handleAddPair}
          disabled={!p1 || !p2 || p1 === p2}
          className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 rounded text-[10px] font-heading tracking-widest uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-30 disabled:pointer-events-none"
        >
          <Plus className="w-4 h-4" />
          ESTABLISH RESTRAINT
        </button>
      </div>

      <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
        {avoidPairs.length === 0 ? (
          <p className="text-[10px] font-body tracking-wider text-gray-600 uppercase italic text-center py-2">No active restraints</p>
        ) : (
          avoidPairs.map(pair => (
            <div key={pair.id} className="flex items-center justify-between bg-white/5 border border-white/5 rounded px-3 py-2 group/pair">
              <span className="text-[10px] font-body font-bold text-gray-400 uppercase tracking-tighter">
                {pair.player1} <span className="text-red-500/50 px-1">≠</span> {pair.player2}
              </span>
              <button
                onClick={() => removePair(pair.id)}
                className="text-gray-600 hover:text-red-500 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
