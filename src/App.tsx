import { useState } from 'react';
import { Target, RefreshCw, Radio } from 'lucide-react';
import { PlayerInput } from './components/PlayerInput';
import { ModeSelector } from './components/ModeSelector';
import { TeamSettings } from './components/TeamSettings';
import { TeamDisplay } from './components/TeamDisplay';
import { AvoidPairingInput } from './components/AvoidPairingInput';
import { generateTeams, type GameMode, type Team, type AvoidPair } from './lib/teamGenerator';

function App() {
  const [players, setPlayers] = useState<string[]>([]);
  const [mode, setMode] = useState<GameMode>('lol');
  const [numTeams, setNumTeams] = useState<number>(2);
  const [teams, setTeams] = useState<Team[]>([]);
  const [avoidPairs, setAvoidPairs] = useState<AvoidPair[]>([]);

  const handleGenerateTeams = () => {
    if (players.length === 0) return;
    const generated = generateTeams(players, numTeams, mode, avoidPairs);
    setTeams(generated);
  };

  const isGenerateDisabled = players.length === 0 || players.length < numTeams;

  return (
    <div className="min-h-screen bg-gaming-bg text-gray-100 font-body crt-overlay gaming-grid relative overflow-x-hidden">
      <div className="scanline" />
      
      {/* Background Decor */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gaming-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gaming-secondary/10 blur-[120px] rounded-full -z-10" />

      <main className="max-w-6xl mx-auto px-6 py-12 md:py-24 relative z-10">
        <header className="flex flex-col items-center mb-20 text-center">
          <div className="mb-6 relative group">
            <div className="absolute inset-0 bg-gaming-primary/40 blur-xl group-hover:bg-gaming-primary/60 transition-colors animate-pulse" />
            <div className="relative bg-gaming-card border-2 border-gaming-primary/50 p-4 rounded-2xl">
              <Target className="w-12 h-12 text-gaming-primary neon-text" />
            </div>
            
            {/* Status Indicator */}
            <div className="absolute -top-1 -right-1 flex items-center gap-1.5 px-2 py-0.5 bg-gaming-accent/20 border border-gaming-accent/40 rounded-full">
              <div className="w-1.5 h-1.5 bg-gaming-accent rounded-full animate-ping" />
              <span className="text-[8px] font-heading tracking-widest text-gaming-accent uppercase">Live Ops</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-heading tracking-tighter mb-4 text-white uppercase italic">
            TEAM<span className="text-gaming-primary neon-text">MAKER</span>
          </h1>
          
          <div className="flex items-center gap-4 text-xs font-heading tracking-[0.4em] text-gray-500 uppercase">
            <div className="h-[1px] w-12 bg-gray-800" />
            <span>Deployment Protocol v2.5.0</span>
            <div className="h-[1px] w-12 bg-gray-800" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Control Section */}
          <div className="lg:col-span-5 space-y-8">
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <Radio className="w-4 h-4 text-gaming-primary animate-pulse" />
                <span className="text-[10px] font-heading tracking-[0.2em] uppercase">SYSTEM.MODE_SELECT</span>
              </div>
              <ModeSelector mode={mode} setMode={setMode} />
            </section>

            <section className="space-y-4">
              <TeamSettings numTeams={numTeams} setNumTeams={setNumTeams} />
            </section>

            <section className="space-y-4">
              <PlayerInput players={players} setPlayers={setPlayers} />
            </section>

            <section className="space-y-4">
              <AvoidPairingInput 
                players={players} 
                avoidPairs={avoidPairs} 
                setAvoidPairs={setAvoidPairs} 
              />
            </section>
            
            <button
              onClick={handleGenerateTeams}
              disabled={isGenerateDisabled}
              className="w-full relative group overflow-hidden py-6 rounded-xl bg-transparent border-2 border-gaming-accent text-gaming-accent font-heading text-xl tracking-[0.2em] uppercase transition-all hover:bg-gaming-accent hover:text-white hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] glitch-hover disabled:opacity-30 disabled:pointer-events-none"
            >
              <div className="relative z-10 flex items-center justify-center gap-4">
                <RefreshCw className="w-6 h-6 animate-spin-slow" />
                INITIATE DRAFT
              </div>
              
              {/* Corner Accents for Button */}
              <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-current opacity-40" />
              <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-current opacity-40" />
              <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-current opacity-40" />
              <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-current opacity-40" />
            </button>
            
            {isGenerateDisabled && players.length > 0 && (
              <div className="flex items-center gap-3 px-4 py-3 bg-red-950/20 border border-red-500/30 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <p className="text-[10px] font-heading tracking-widest text-red-400 uppercase">
                  ERROR: INSUFFICIENT PERSONNEL. {numTeams - players.length} MORE REQUIRED.
                </p>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7">
            {teams.length > 0 ? (
              <div className="bg-gaming-card/30 border-2 border-white/5 rounded-2xl p-8 relative overflow-hidden h-full">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-heading tracking-widest text-white uppercase mb-1">BATTLE FORMATIONS</h2>
                    <p className="text-[10px] font-body tracking-[0.2em] text-gaming-primary uppercase">Strategy: {mode === 'lol' ? 'Positional Equilibrium' : 'Random Strike'}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-heading text-gray-600 block">ENCRYPTION</span>
                    <span className="font-heading text-xs text-gaming-primary">AES-256 GCM</span>
                  </div>
                </div>
                
                <TeamDisplay teams={teams} mode={mode} />
                
                {/* Visual Accent */}
                <div className="mt-12 pt-6 border-t border-white/5 flex justify-between items-center opacity-30">
                  <div className="text-[8px] font-heading tracking-[0.3em] uppercase">Status: Confirmed</div>
                  <div className="flex gap-2">
                    <div className="w-8 h-1 bg-gaming-primary" />
                    <div className="w-8 h-1 bg-gaming-secondary" />
                    <div className="w-8 h-1 bg-gaming-accent" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center p-12 bg-white/[0.01] border-2 border-dashed border-white/[0.05] rounded-3xl group">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-white/5 blur-2xl group-hover:bg-gaming-primary/10 transition-colors" />
                  <Radio className="w-16 h-16 text-gray-800 relative z-10 group-hover:text-gaming-primary/40 transition-colors" />
                </div>
                <h3 className="text-sm font-heading tracking-[0.5em] text-gray-600 uppercase mb-4">Standing By for Intel</h3>
                <p className="text-xs font-body tracking-wider text-gray-700 text-center max-w-xs leading-relaxed uppercase opacity-50">
                  Awaiting player credentials and tactical parameters to initialize drafting sequences.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Footer Info */}
      <footer className="max-w-6xl mx-auto px-6 pb-12 opacity-20 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-heading tracking-[0.2em] uppercase">
        <p>&copy; 2026 TEAM MAKER GLOBAL DEPLOYMENT</p>
        <div className="flex gap-8">
          <span>LATENCY: 14MS</span>
          <span>UPTIME: 99.99%</span>
          <span>SECURE_SHELL: ON</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
