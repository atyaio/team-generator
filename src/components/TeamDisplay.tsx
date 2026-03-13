import { Shield, Zap } from 'lucide-react';
import type { Team, GameMode } from '../lib/teamGenerator';

interface TeamDisplayProps {
  teams: Team[];
  mode: GameMode;
}

const roleStyles: Record<string, string> = {
  Top: 'text-orange-400 border-orange-500/30 bg-orange-950/20 shadow-[0_0_10px_rgba(249,115,22,0.1)]',
  Jungle: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]',
  Mid: 'text-blue-400 border-blue-500/30 bg-blue-950/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]',
  ADC: 'text-red-400 border-red-500/30 bg-red-950/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]',
  Support: 'text-purple-400 border-purple-500/30 bg-purple-950/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]',
};

const teamAccents = [
  'border-gaming-lol-blue/30 bg-gaming-lol-blue/5',
  'border-gaming-secondary/30 bg-gaming-secondary/5',
  'border-gaming-primary/30 bg-gaming-primary/5',
  'border-gaming-accent/30 bg-gaming-accent/5',
];

const teamTextAccents = [
  'text-gaming-lol-blue',
  'text-gaming-secondary',
  'text-gaming-primary',
  'text-gaming-accent',
];

export function TeamDisplay({ teams, mode }: TeamDisplayProps) {
  if (teams.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-6 animate-in fade-in slide-in-from-right-8 duration-700">
      {teams.map((team, index) => {
        const accentClass = teamAccents[index % teamAccents.length];
        const textAccentClass = teamTextAccents[index % teamTextAccents.length];
        
        return (
          <div
            key={team.id}
            className={`group relative overflow-hidden rounded-xl border-2 ${accentClass} p-5 transition-all hover:scale-[1.01] hover:bg-white/[0.03]`}
          >
            {/* Team Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${textAccentClass}`}>
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-lg font-heading tracking-widest uppercase ${textAccentClass}`}>
                    SQUAD 0{team.id}
                  </h3>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: team.players.length }).map((_, i) => (
                      <div key={i} className={`w-3 h-1 rounded-full ${textAccentClass} opacity-40`} />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-heading text-gray-500 tracking-tighter uppercase">Power Level</span>
                <div className="flex items-center gap-1 text-white font-heading text-xl italic">
                  <Zap className={`w-4 h-4 ${textAccentClass} fill-current`} />
                  {Math.floor(Math.random() * 20) + 80}%
                </div>
              </div>
            </div>

            {/* Players List */}
            <div className="grid grid-cols-1 gap-3">
              {team.players.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between bg-black/40 border border-white/5 rounded-lg p-3 group/player hover:border-white/20 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-white/10 rounded-full group-hover/player:bg-white/30 transition-colors" />
                    <span className="font-body font-bold text-lg text-white uppercase tracking-tight truncate max-w-[150px]">
                      {player.name}
                    </span>
                  </div>
                  
                  {mode === 'lol' && player.role && (
                    <div className={`px-4 py-1 rounded border font-heading text-[10px] tracking-widest uppercase ${roleStyles[player.role]}`}>
                      {player.role}
                    </div>
                  )}
                </div>
              ))}
              
              {team.players.length === 0 && (
                <div className="text-center py-4 text-gray-600 font-heading text-[10px] tracking-widest uppercase opacity-40">
                  Awaiting Reinforcements
                </div>
              )}
            </div>

            {/* Decorative Corner */}
            <div className={`absolute -bottom-6 -right-6 w-12 h-12 border-t-2 border-l-2 ${accentClass} rotate-45 opacity-20`} />
          </div>
        );
      })}
    </div>
  );
}
