import { useState } from 'react';
import { Plus, X, Users, Trash2 } from 'lucide-react';

interface PlayerInputProps {
  players: string[];
  setPlayers: React.Dispatch<React.SetStateAction<string[]>>;
}

export function PlayerInput({ players, setPlayers }: PlayerInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newNames = inputValue
        .split(',')
        .map(n => n.trim())
        .filter(n => n.length > 0 && !players.includes(n));
      
      if (newNames.length > 0) {
        setPlayers([...players, ...newNames]);
      }
      setInputValue('');
    }
  };

  const removePlayer = (nameToRemove: string) => {
    setPlayers(players.filter(name => name !== nameToRemove));
  };

  return (
    <div className="bg-gaming-card/40 border-2 border-white/5 rounded-xl p-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gaming-primary/5 blur-[60px] -z-10 group-hover:bg-gaming-primary/10 transition-colors" />
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-heading tracking-[0.2em] flex items-center gap-3 text-white">
          <Users className="w-5 h-5 text-gaming-primary" />
          ROSTER [{players.length}]
        </h2>
        {players.length > 0 && (
          <button
            onClick={() => setPlayers([])}
            className="text-[10px] font-heading tracking-widest text-red-500/60 hover:text-red-500 transition-colors flex items-center gap-1 uppercase"
          >
            <Trash2 className="w-3 h-3" />
            Wipe Data
          </button>
        )}
      </div>
      
      <form onSubmit={handleAddPlayer} className="relative group/form mb-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="ENTER PLAYER NAMES (SEP BY COMMA)..."
          className="w-full bg-black/40 border-b-2 border-white/10 px-0 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-gaming-primary transition-all font-body uppercase tracking-wider"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gaming-primary/10 hover:bg-gaming-primary/20 text-gaming-primary p-2 rounded transition-all disabled:opacity-0"
        >
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="flex flex-wrap gap-3 min-h-[100px] content-start max-h-48 overflow-y-auto pr-2 custom-scrollbar">
        {players.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-8 opacity-20 border border-dashed border-white/20 rounded-lg">
            <p className="text-[10px] font-heading tracking-[0.3em] uppercase">No Personnel Detected</p>
          </div>
        ) : (
          players.map((player) => (
            <div
              key={player}
              className="group/item flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-gaming-primary/50 hover:bg-gaming-primary/5 transition-all"
            >
              <span className="text-xs font-body font-bold text-gray-300 uppercase tracking-tighter">{player}</span>
              <button
                type="button"
                onClick={() => removePlayer(player)}
                className="text-gray-600 hover:text-red-400 transition-colors"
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
