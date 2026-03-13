import { Swords, Gamepad2 } from 'lucide-react';
import type { GameMode } from '../lib/teamGenerator';
import { cn } from '../lib/utils';

interface ModeSelectorProps {
  mode: GameMode;
  setMode: (mode: GameMode) => void;
}

export function ModeSelector({ mode, setMode }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-6">
      <button
        onClick={() => setMode('lol')}
        className={cn(
          "relative group overflow-hidden flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all duration-300 transform active:scale-95",
          mode === 'lol' 
            ? "bg-indigo-950/40 border-gaming-lol-blue lol-glow" 
            : "bg-gaming-card/50 border-white/10 hover:border-gaming-lol-blue/50"
        )}
      >
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-gaming-lol-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
          mode === 'lol' && "opacity-100"
        )} />
        <Swords className={cn(
          "w-12 h-12 mb-4 transition-all duration-300 relative z-10",
          mode === 'lol' ? "text-gaming-lol-blue scale-110" : "text-gray-500 group-hover:text-gaming-lol-blue/70"
        )} />
        <h3 className={cn(
          "text-xl font-heading tracking-wider transition-all relative z-10",
          mode === 'lol' ? "text-white" : "text-gray-400"
        )}>SUMMONER'S RIFT</h3>
        <span className="text-[10px] uppercase font-body tracking-[0.2em] mt-1 text-gaming-lol-blue/60 relative z-10">Role Based Logic</span>
        
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-gaming-lol-blue/40" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-gaming-lol-blue/40" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-gaming-lol-blue/40" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-gaming-lol-blue/40" />
      </button>

      <button
        onClick={() => setMode('other')}
        className={cn(
          "relative group overflow-hidden flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all duration-300 transform active:scale-95",
          mode === 'other' 
            ? "bg-indigo-950/40 border-gaming-primary neon-border" 
            : "bg-gaming-card/50 border-white/10 hover:border-gaming-primary/50"
        )}
      >
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-gaming-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
          mode === 'other' && "opacity-100"
        )} />
        <Gamepad2 className={cn(
          "w-12 h-12 mb-4 transition-all duration-300 relative z-10",
          mode === 'other' ? "text-gaming-primary scale-110" : "text-gray-500 group-hover:text-gaming-primary/70"
        )} />
        <h3 className={cn(
          "text-xl font-heading tracking-wider transition-all relative z-10",
          mode === 'other' ? "text-white" : "text-gray-400"
        )}>MULTIVERSE</h3>
        <span className="text-[10px] uppercase font-body tracking-[0.2em] mt-1 text-gaming-primary/60 relative z-10">Random Distribution</span>

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-gaming-primary/40" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-gaming-primary/40" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-gaming-primary/40" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-gaming-primary/40" />
      </button>
    </div>
  );
}
