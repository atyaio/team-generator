import { Hexagon } from 'lucide-react';

interface TeamSettingsProps {
  numTeams: number;
  setNumTeams: (num: number) => void;
}

export function TeamSettings({ numTeams, setNumTeams }: TeamSettingsProps) {
  return (
    <div className="bg-gaming-card/40 border-2 border-white/5 rounded-xl p-6 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-32 h-32 bg-gaming-secondary/5 blur-[60px] -z-10 group-hover:bg-gaming-secondary/10 transition-colors" />
      
      <h2 className="text-sm font-heading tracking-[0.2em] flex items-center gap-3 text-white mb-6 uppercase">
        <Hexagon className="w-5 h-5 text-gaming-secondary animate-pulse" />
        SQUAD COUNT
      </h2>
      
      <div className="flex gap-4">
        {[2, 3, 4].map((num) => (
          <button
            key={num}
            onClick={() => setNumTeams(num)}
            className={`flex-1 py-4 rounded-lg font-heading tracking-widest transition-all duration-300 relative group/btn ${
              numTeams === num
                ? 'bg-gaming-secondary text-white shadow-[0_0_20px_rgba(236,72,153,0.4)] scale-105 z-10'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
            }`}
          >
            <span className="relative z-10">{num}</span>
            {numTeams === num && (
              <div className="absolute inset-0 bg-white/10 animate-pulse rounded-lg" />
            )}
            
            {/* Design Accents */}
            <div className={`absolute top-1 left-1 w-1 h-1 rounded-full ${numTeams === num ? 'bg-white' : 'bg-white/10'}`} />
            <div className={`absolute bottom-1 right-1 w-1 h-1 rounded-full ${numTeams === num ? 'bg-white' : 'bg-white/10'}`} />
          </button>
        ))}
      </div>
      
      <p className="mt-4 text-[10px] text-gray-500 font-body tracking-[0.2em] uppercase text-center opacity-60">
        Operation scale calibrated for {numTeams} unique squads
      </p>
    </div>
  );
}
