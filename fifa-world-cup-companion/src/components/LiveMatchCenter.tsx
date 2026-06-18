import React, { useState, useEffect, useRef } from 'react';
import { matchesData, IMAGE_NEYMAR_PORTRAIT, IMAGE_MULLER_PORTRAIT, FLAG_GER } from '../data';
import { Match, MatchEvent, Team } from '../types';
import { Play, Pause, Volume2, VolumeX, Settings, Maximize, ShieldAlert, Trophy, Award, MessageSquare, Send, Users, Activity, Eye } from 'lucide-react';

interface LiveMatchCenterProps {
  selectedMatchId?: string;
  onNavigateToTab: (index: number) => void;
}

export default function LiveMatchCenter({ selectedMatchId = "m_live_replays", onNavigateToTab }: LiveMatchCenterProps) {
  const match = matchesData.find(m => m.id === selectedMatchId) || matchesData[4]; // Default to BRA vs GER live match
  
  // Ticking match timer logic
  const [matchMinutes, setMatchMinutes] = useState(75);
  const [matchSeconds, setMatchSeconds] = useState(46);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(75);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'lineups' | 'stats' | 'commentary' | 'chat'>('stats');

  // Input fields for interactive modules
  const [chatMessage, setChatMessage] = useState('');
  const [chatFeed, setChatFeed] = useState(match.chat || []);
  const [battleIndex, setBattleIndex] = useState(0); // 0: Neymar vs Muller, 1: Casemiro vs Gimmich, 2: Silva vs Rudiger
  const [pollVote, setPollVote] = useState<string | null>(null);
  const [pollVotes, setPollVotes] = useState({ Brazil: 72, Germany: 18, Draw: 10 });

  // References
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Run real-time clock simulation
    timerRef.current = setInterval(() => {
      setMatchSeconds(prevSec => {
        if (prevSec >= 59) {
          setMatchMinutes(prevMin => prevMin + 1);
          return 0;
        }
        return prevSec + 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVideoProgress(Number(e.target.value));
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const newMsg = {
      username: "You (FanHub)",
      message: chatMessage,
      timestamp: `${matchMinutes}:${matchSeconds.toString().padStart(2, '0')}`,
      teamCode: "BRA"
    };

    setChatFeed([...chatFeed, newMsg]);
    setChatMessage('');
  };

  const handleVote = (option: 'Brazil' | 'Germany' | 'Draw') => {
    if (pollVote) return; // allows voting once

    setPollVote(option);
    setPollVotes(prev => ({
      ...prev,
      [option]: prev[option] + 1
    }));
  };

  // Battles data mapping
  const battles = [
    {
      playerA: { name: "Neymar Jr.", title: "Forward • 1 Goal", rating: 8.4, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBki-x0LPvHnyeM1ft6CUlFHFfFa1DtMjpFZXGeUAymUURk84CVvfLhTqgDgJASystgNPu-sNiZlyBcc7JnseM0AZXmIrIL2VEVBJv-UKyGr7dba2EhqFR6XwIUHvTQwSY2YCeKbOpDzxlqLgr1rM_jI_gOXEEVp-y8ZZSFXcvF7Dnsxq7igd5JPc4-sb3E3soaTOdoDi_AdBdYhiUrYvyPjo_7LwmY1vtNEdjFq3GC9BEWLMEHerp2Eli9CnY-WX52OZMibgTwyhg" },
      playerB: { name: "Thomas Müller", title: "Forward • 0 Goals", rating: 6.9, img: IMAGE_MULLER_PORTRAIT }
    },
    {
      playerA: { name: "Casemiro", title: "Midfielder • Yellow Card", rating: 8.0, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNl76WDazrIGj7oxepXF3y2qnoMMkGob4irDfz-WKcxESooGC6ddFxhe9BYbdAcKbDKl8dsCz-NiJdZ1y60xiBbqRaQcu-QP8CGBum6Bw98qrvu-bhnsFRJsOQub9zxLCo85v4MpwCdSQLCXDOT6Jp0Qa22SrVOC3WOvdF7ZIyS0h9yPPwy0GWXzQlF1b75M_lVcxEo0ktEZE9P3ikow9C8t_5gpdskxpmN_VegmHuwA6xCFRhu4btfphWa-J8n5qsQ5J18oXAiW0" },
      playerB: { name: "J. Kimmich", title: "Midfielder • 1 Assist", rating: 7.8, img: IMAGE_MULLER_PORTRAIT }
    },
    {
      playerA: { name: "Thiago Silva", title: "Defender • 4 Clearances", rating: 7.5, img: IMAGE_NEYMAR_PORTRAIT },
      playerB: { name: "A. Rüdiger", title: "Defender • 6 Interceptions", rating: 7.2, img: IMAGE_MULLER_PORTRAIT }
    }
  ];

  const currentBattle = battles[battleIndex];

  return (
    <div className="space-y-6 animate-fade-in text-left">
      {/* Live Video Player and overlays */}
      <section className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden group border border-white/10 stadium-glow">
        <div className="absolute inset-0 flex items-center justify-center">
          <img 
            className="w-full h-full object-cover opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdPKSqncNYdeNDBZ1beQRkuAuuIcI_nH6eNxeLl7S1M2x7P5Di16Kb6KfKQO_pQqST-vUCLmx_XG4Jcs6ADpysYzV0eobBxCYCWlQ-0VE6w3qjnT0Jv50yvWwNpFYv_8MNB_fD3iNBL_M8a66V1skGTZva0t0w8zrBcpeMN_YSt15B2RAYBmm2XYpSxcvPwB8a-SvVSV_JAOawgok_5KioW1eSVnWHUmCpYSjzlsX_p9MjkDeGcBOyL-CiQaRjA6vcMiFvIAG4a8Q" 
            alt="Broadcast match stream frame" 
          />
        </div>

        {/* Video stream badges */}
        <div className="absolute top-4 left-4 flex gap-2 select-none z-10">
          <div className="bg-red-600 px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-md">
            <span className="w-2 h-2 rounded-full bg-white pulse-red" />
            <span className="font-display text-[10px] font-black text-white tracking-widest">LIVE</span>
          </div>

          <div className="glass-overlay px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-md">
            <Eye className="w-3.5 h-3.5 text-white" />
            <span className="font-mono text-[10px] font-bold text-white tracking-wide">{match.liveViewerCount || "4.2M"}</span>
          </div>
        </div>

        {/* Floating big play indicator when paused */}
        {!isPlaying && (
          <div 
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/45 cursor-pointer transition-colors z-0"
          >
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-black shadow-2xl scale-100 hover:scale-105 transition-transform">
              <Play className="w-7 h-7 fill-black ml-1" />
            </div>
          </div>
        )}

        {/* Media Playback Controls overlay (visible on hover) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:text-primary active:scale-90 transition-all cursor-pointer bg-transparent border-none p-0 flex items-center"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white" />}
              </button>

              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="text-white hover:text-primary active:scale-90 transition-all cursor-pointer bg-transparent border-none p-0 flex items-center"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <div className="w-16 md:w-24 group-hover:block hidden">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value));
                    setIsMuted(false);
                  }}
                  className="w-full h-1 bg-white/20 rounded-lg cursor-pointer accent-primary"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 text-white">
              <span className="font-mono text-xs">{matchMinutes}:{matchSeconds.toString().padStart(2, '0')}</span>
              <Settings className="w-5 h-5 cursor-pointer hover:text-primary" />
              <Maximize className="w-5 h-5 cursor-pointer hover:text-primary" />
            </div>
          </div>

          {/* Custom timeline scrub bar */}
          <div className="w-full mt-4 relative rounded-full overflow-hidden flex items-center">
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={videoProgress}
              onChange={handleTimelineChange}
              className="w-full h-1 bg-white/20 rounded-lg cursor-pointer accent-primary"
            />
          </div>
        </div>
      </section>

      {/* Scoreboard Strip Panel */}
      <section className="bg-surface-container border border-white/5 rounded-2xl px-6 py-4 shadow-xl stadium-glow">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          {/* Team A */}
          <div className="flex items-center gap-3 flex-col sm:flex-row">
            <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center border border-primary/20 select-none overflow-hidden">
              <img src={match.teamA.crestUrl} alt={match.teamA.name} className="w-10 h-10 object-contain p-0.5" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-display font-black text-base text-white tracking-wider leading-none">{match.teamA.code}</h4>
              <p className="text-[10px] font-headline font-bold text-on-surface-variant uppercase mt-1 tracking-wide leading-none">{match.teamA.name}</p>
            </div>
          </div>

          {/* Core Score/Ticks */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-4">
              <span className="font-display font-black text-3xl md:text-4xl text-white tracking-widest font-mono select-none">{match.scoreA}</span>
              <span className="font-display font-black text-2xl text-primary font-mono select-none">:</span>
              <span className="font-display font-black text-3xl md:text-4xl text-white tracking-widest font-mono select-none">{match.scoreB}</span>
            </div>

            <div className="flex items-center gap-1.5 mt-1 bg-red-600/10 border border-red-500/10 px-2.5 py-0.5 rounded-full select-none">
              <span className="font-mono text-xs text-red-500 font-bold leading-none">
                {matchMinutes}:{matchSeconds.toString().padStart(2, '0')}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 live-pulse leading-none" />
            </div>
          </div>

          {/* Team B */}
          <div className="flex items-center gap-3 flex-col sm:flex-row-reverse">
            <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center border border-white/10 select-none overflow-hidden">
              <img src={FLAG_GER} alt={match.teamB.name} className="w-10 h-10 object-contain p-0.5 rounded" />
            </div>
            <div className="text-center sm:text-right">
              <h4 className="font-display font-black text-base text-white tracking-wider leading-none">{match.teamB.code}</h4>
              <p className="text-[10px] font-headline font-bold text-on-surface-variant uppercase mt-1 tracking-wide leading-none">{match.teamB.name}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Area Tabs */}
      <section className="space-y-6">
        <div className="flex items-center border-b border-white/10 gap-6 overflow-x-auto no-scrollbar mb-4">
          <button 
            onClick={() => setActiveSubTab('lineups')}
            className={`pb-3 font-display text-xs font-black tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer relative ${
              activeSubTab === 'lineups' ? 'text-primary' : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Lineups
            {activeSubTab === 'lineups' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />}
          </button>

          <button 
            onClick={() => setActiveSubTab('stats')}
            className={`pb-3 font-display text-xs font-black tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer relative ${
              activeSubTab === 'stats' ? 'text-primary' : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Match Stats
            {activeSubTab === 'stats' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />}
          </button>

          <button 
            onClick={() => setActiveSubTab('commentary')}
            className={`pb-3 font-display text-xs font-black tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer relative ${
              activeSubTab === 'commentary' ? 'text-primary' : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Commentary
            {activeSubTab === 'commentary' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />}
          </button>

          <button 
            onClick={() => setActiveSubTab('chat')}
            className={`pb-3 font-display text-xs font-black tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer relative flex items-center gap-1.5 ${
              activeSubTab === 'chat' ? 'text-primary' : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Chat
            <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded-full font-hairline font-mono font-bold">12k</span>
            {activeSubTab === 'chat' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />}
          </button>
        </div>

        {/* Tab panels details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 flex flex-col gap-6">
            
            {/* 1. LINEUPS TAB Panel */}
            {activeSubTab === 'lineups' && (
              <div className="bg-surface-container-low border border-white/5 p-4 rounded-xl space-y-4 text-left animate-fade-in">
                <div className="bg-[#121414]/50 border border-white/5 p-3 rounded-lg flex items-center justify-between text-xs font-headline font-bold uppercase tracking-wider text-primary-fixed-dim">
                  <span>Brazil Starting XI ({match.lineupA?.formation})</span>
                  <span>Germany ({match.lineupB?.formation})</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Team A XI List */}
                  <div className="space-y-1.5">
                    {match.lineupA?.startingXI.map(player => (
                      <div key={player.name} className="flex items-center justify-between bg-surface-container-high/40 p-2 rounded border border-white/5 text-xs text-on-surface">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-primary-fixed-dim bg-primary/10 w-5 h-5 rounded flex items-center justify-center font-bold">{player.number}</span>
                          <span className="truncate">{player.name}</span>
                        </div>
                        <span className="text-[10px] text-on-surface-variant font-mono uppercase font-bold">{player.position[0]}</span>
                      </div>
                    ))}
                  </div>

                  {/* Team B XI List */}
                  <div className="space-y-1.5">
                    {match.lineupB?.startingXI.map(player => (
                      <div key={player.name} className="flex items-center justify-between bg-surface-container-high/40 p-2 rounded border border-white/5 text-xs text-on-surface">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-secondary-container bg-white/5 w-5 h-5 rounded flex items-center justify-center font-bold">{player.number}</span>
                          <span className="truncate">{player.name}</span>
                        </div>
                        <span className="text-[10px] text-on-surface-variant font-mono uppercase font-bold">{player.position[0]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. STATS TAB Panel */}
            {activeSubTab === 'stats' && (
              <div className="space-y-4 animate-fade-in">
                {/* Possession layout card */}
                <div className="bg-surface-container-low p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-end mb-2 select-none">
                    <span className="font-headline text-[10px] font-black text-primary uppercase tracking-widest">POSSESSION</span>
                    <div className="flex gap-4 font-mono font-black text-sm">
                      <span className="text-primary">{match.stats?.possessionA}%</span>
                      <span className="text-on-surface-variant">{match.stats?.possessionB}%</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden flex">
                    <div className="h-full bg-primary transition-all duration-500" style={{ width: `${match.stats?.possessionA}%` }} />
                  </div>
                </div>

                {/* Sub items grid stats cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {/* Shots on target */}
                  <div className="bg-surface-container p-4 rounded-xl border border-white/5 text-center flex flex-col items-center justify-center space-y-1">
                    <span className="font-headline text-[10px] font-black tracking-wider text-on-surface-variant uppercase">Shots on Target</span>
                    <div className="flex items-center gap-3">
                      <span className="text-base font-mono font-black text-primary">{match.stats?.shotsOnTargetA}</span>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <span className="text-base font-mono font-black text-on-surface-variant">{match.stats?.shotsOnTargetB}</span>
                    </div>
                  </div>

                  {/* Corners */}
                  <div className="bg-surface-container p-4 rounded-xl border border-white/5 text-center flex flex-col items-center justify-center space-y-1">
                    <span className="font-headline text-[10px] font-black tracking-wider text-on-surface-variant uppercase">Corners</span>
                    <div className="flex items-center gap-3">
                      <span className="text-base font-mono font-black text-primary">{match.stats?.cornersA}</span>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <span className="text-base font-mono font-black text-on-surface-variant">{match.stats?.cornersB}</span>
                    </div>
                  </div>

                  {/* Fouls */}
                  <div className="bg-surface-container p-4 rounded-xl border border-white/5 text-center flex flex-col items-center justify-center space-y-1">
                    <span className="font-headline text-[10px] font-black tracking-wider text-on-surface-variant uppercase">Fouls</span>
                    <div className="flex items-center gap-3">
                      <span className="text-base font-mono font-black text-primary">{match.stats?.foulsA}</span>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <span className="text-base font-mono font-black text-on-surface-variant">{match.stats?.foulsB}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. COMMENTARY TAB Panel */}
            {activeSubTab === 'commentary' && (
              <div className="bg-surface-container-low rounded-xl border border-white/5 overflow-hidden text-left animate-fade-in">
                <div className="p-4 bg-white/5 border-b border-white/5 flex justify-between items-center">
                  <h3 className="font-headline font-black text-xs text-white uppercase tracking-wider">Live Match Events</h3>
                  <span className="text-[10px] bg-red-500/10 text-red-400 font-bold px-2 py-0.5 rounded tracking-widest uppercase animate-pulse">Live</span>
                </div>

                <div className="p-4 flex flex-col gap-6">
                  {match.events?.map(event => (
                    <div key={event.minute} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="font-mono text-xs text-primary font-black">{event.minute}'</span>
                        <div className="w-[1px] grow bg-white/10 mt-2" />
                      </div>

                      <div className="pb-1 max-w-xl">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] bg-primary/10 text-primary-fixed-dim font-headline font-bold px-1.5 py-0.2 rounded uppercase tracking-wide">
                            {event.title}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. CHAT TAB Panel */}
            {activeSubTab === 'chat' && (
              <div className="bg-surface-container-low border border-white/5 rounded-xl h-80 flex flex-col animate-fade-in">
                <div className="p-3 bg-white/5 border-b border-white/5 flex items-center gap-1.5 select-none shrink-0">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="font-headline text-[10px] font-black text-white uppercase tracking-wider">Live Broadcast Chat (12k online)</span>
                </div>

                {/* Messages scroll pane */}
                <div className="p-3 flex-1 overflow-y-auto space-y-2.5 no-scrollbar flex flex-col-reverse">
                  {[...chatFeed].reverse().map((chat, idx) => (
                    <div key={idx} className="text-xs space-y-0.5 text-left bg-[#121414]/20 p-2 rounded border border-white/5">
                      <div className="flex justify-between items-center bg-transparent select-none">
                        <span className={`font-bold font-headline ${chat.username.includes("You") ? 'text-secondary-fixed': 'text-primary'}`}>
                          {chat.username}
                        </span>
                        <span className="font-mono text-[9px] text-on-surface-variant">{chat.timestamp}</span>
                      </div>
                      <p className="text-on-surface-variant font-sans leading-relaxed">{chat.message}</p>
                    </div>
                  ))}
                </div>

                {/* Input action bar */}
                <form onSubmit={handleSendChat} className="p-2.5 bg-[#121414]/40 border-t border-white/5 flex gap-2 shrink-0">
                  <input
                    type="text"
                    placeholder="Type message to the stream..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    className="flex-1 bg-surface-container border border-white/5 rounded-lg px-3 py-1.5 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/35"
                  />
                  <button 
                    type="submit"
                    className="p-2 rounded-lg bg-primary hover:bg-[#a1bfad] text-black hover:scale-105 active:scale-95 cursor-pointer transition-all flex items-center justify-center"
                  >
                    <Send className="w-3.5 h-3.5 fill-black text-black" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Sidebar right Content */}
          <div className="md:col-span-4 flex flex-col gap-6">
            
            {/* Player Battle widget */}
            <div className="bg-surface-container-low p-4 rounded-xl border border-white/5 text-left space-y-4">
              <div className="flex justify-between items-center select-none">
                <h3 className="font-headline text-[10px] font-black text-on-surface-variant uppercase tracking-widest flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-primary" />
                  Player Battle
                </h3>
                
                {/* Switch battle selector */}
                <button 
                  onClick={() => setBattleIndex((prev) => (prev + 1) % battles.length)}
                  className="text-[9px] font-headline font-black text-primary tracking-wider uppercase hover:underline cursor-pointer"
                >
                  NEXT BATTLE
                </button>
              </div>

              <div className="space-y-4">
                {/* Player A (Brazil) */}
                <div className="flex items-center justify-between p-3 bg-primary-container rounded-xl border border-primary/20">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full bg-cover bg-center border border-white/10" 
                      style={{ backgroundImage: `url('${currentBattle.playerA.img}')` }} 
                    />
                    <div>
                      <p className="font-headline font-bold text-xs text-primary leading-tight">{currentBattle.playerA.name}</p>
                      <p className="text-[9px] text-on-primary-container uppercase font-bold">{currentBattle.playerA.title}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-mono font-black text-sm text-primary leading-tight">{currentBattle.playerA.rating}</p>
                    <p className="text-[8px] text-on-primary-container uppercase font-bold leading-none tracking-wider">Rating</p>
                  </div>
                </div>

                {/* VS Divider symbol */}
                <div className="flex items-center gap-4 select-none">
                  <div className="h-[1px] grow bg-white/5" />
                  <span className="font-mono text-[9px] text-on-surface-variant font-bold">VS</span>
                  <div className="h-[1px] grow bg-white/5" />
                </div>

                {/* Player B (Germany) */}
                <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full bg-cover bg-center border border-white/10" 
                      style={{ backgroundImage: `url('${currentBattle.playerB.img}')` }} 
                    />
                    <div>
                      <p className="font-headline font-bold text-xs text-white leading-tight">{currentBattle.playerB.name}</p>
                      <p className="text-[9px] text-on-surface-variant uppercase font-bold">{currentBattle.playerB.title}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-mono font-black text-sm text-white leading-tight">{currentBattle.playerB.rating}</p>
                    <p className="text-[8px] text-on-surface-variant uppercase font-bold leading-none tracking-wider">Rating</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fan Poll widget */}
            <div className="bg-surface-container-low p-4 rounded-xl border border-white/5 text-left space-y-4">
              <h3 className="font-headline text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
                Who will win?
              </h3>

              <div className="flex flex-col gap-2.5">
                {(['Brazil', 'Germany', 'Draw'] as const).map(option => {
                  const hasVoted = pollVote !== null;
                  const isSelected = pollVote === option;

                  return (
                    <button
                      key={option}
                      disabled={hasVoted}
                      onClick={() => handleVote(option)}
                      className={`w-full py-3 px-4 rounded-xl border flex justify-between items-center transition-colors cursor-pointer text-xs font-headline ${
                        isSelected 
                          ? 'border-primary bg-primary-container/40 text-primary-fixed-dim font-bold' 
                          : hasVoted
                            ? 'border-white/5 bg-transparent text-on-surface-variant/40'
                            : 'border-white/5 bg-surface-container-high hover:border-primary/40'
                      }`}
                    >
                      <span>{option}</span>
                      <span className="font-mono text-xs">{pollVotes[option]}%</span>
                    </button>
                  );
                })}
              </div>

              {pollVote && (
                <p className="text-[10px] text-primary/70 text-center select-none">
                  Thank you for voting! Relive match action below to see results.
                </p>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
