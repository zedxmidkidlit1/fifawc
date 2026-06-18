import React, { useState } from 'react';
import { Home, Tv, Calendar, Trophy, Star, Bell, X, Share2, Award, ArrowLeft, Volume2, Info, BookOpen } from 'lucide-react';
import { MediaItem, Story, Match } from './types';
import { mediaItemsData, storiesData } from './data';
import HomeView from './components/HomeView';
import ScheduleView from './components/ScheduleView';
import HubView from './components/HubView';
import LiveMatchCenter from './components/LiveMatchCenter';
import ProfileView from './components/ProfileView';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'match' | 'schedule' | 'hub' | 'profile'>('home');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [selectedTimelineMatch, setSelectedTimelineMatch] = useState<Match | null>(null);

  // Quick navigation callbacks
  const handleSelectMedia = (media: MediaItem) => {
    setSelectedMedia(media);
  };

  const handleSelectStory = (story: Story) => {
    setSelectedStory(story);
  };

  const handleNavigateToMatch = (matchId: string) => {
    setActiveTab('match');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWatchReplay = (match: Match) => {
    setSelectedTimelineMatch(match);
  };

  return (
    <div className="min-h-screen bg-[#0b2d20] text-[#e2e2e2] flex flex-col md:flex-row font-sans selection:bg-primary selection:text-black">
      
      {/* 1. Left Sidebar Navigation Panel (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0a1e16] border-r border-white/5 shrink-0 select-none p-5 text-left sticky top-0 h-screen justify-between">
        <div className="space-y-8">
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-container flex items-center justify-center border border-primary/20 shadow-md">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-black text-xs uppercase tracking-widest text-[#fff9ef]">
                WORLD CUP
              </h1>
              <p className="text-[10px] text-primary font-bold font-headline leading-none">
                Companion Hub
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab('home')}
              className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-headline text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'home'
                  ? 'bg-primary-container text-primary-fixed-dim border border-primary/10 shadow-lg'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <Home className="w-4 h-4" />
              Highlights Hub
            </button>

            <button
              onClick={() => setActiveTab('match')}
              className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-headline text-xs font-semibold cursor-pointer transition-all relative ${
                activeTab === 'match'
                  ? 'bg-primary-container text-primary-fixed-dim border border-primary/10 shadow-lg'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <Tv className="w-4 h-4" />
              Live Match Center
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-red-500 live-pulse border border-[#0a1e16]" />
            </button>

            <button
              onClick={() => setActiveTab('schedule')}
              className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-headline text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'schedule'
                  ? 'bg-primary-container text-primary-fixed-dim border border-primary/10 shadow-lg'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Match Schedule
            </button>

            <button
              onClick={() => setActiveTab('hub')}
              className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-headline text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'hub'
                  ? 'bg-primary-container text-primary-fixed-dim border border-primary/10 shadow-lg'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Tournament Hub
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-headline text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'profile'
                  ? 'bg-primary-container text-primary-fixed-dim border border-primary/10 shadow-lg'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <Star className="w-4 h-4" />
              My Spotlight
            </button>
          </nav>
        </div>

        {/* Live Rolling Scoreboard Widget */}
        <div className="bg-[#121414]/50 border border-white/5 p-4 rounded-2xl space-y-3">
          <div className="flex items-center justify-between text-[10px] font-headline font-semibold text-primary uppercase select-none">
            <span>Live Ticker</span>
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          </div>

          <div className="space-y-2 font-mono text-[11px] text-on-surface-variant">
            <div className="flex justify-between">
              <span>FRA vs AUS</span>
              <span className="text-white font-heavy">2 - 0</span>
            </div>
            <div className="flex justify-between border-t border-white/5 pt-1">
              <span>ARG vs KSA</span>
              <span className="text-white/40">1 - 2 (FT)</span>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Top Header Navigation (Mobile Layout only) */}
      <header className="md:hidden flex items-center justify-between px-5 py-3.5 bg-[#0a1e16] border-b border-white/5 sticky top-0 z-40 select-none">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          <h1 className="font-display font-black text-[13px] tracking-wider text-[#fff9ef]">
            COMPANION
          </h1>
        </div>

        {/* Rolling small live bar on mobile */}
        <span className="bg-red-600/15 text-red-500 font-headline text-[10px] font-black px-2.5 py-0.5 rounded border border-red-500/20 flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full pulse-red" />
          FRA 2-0 AUS
        </span>
      </header>

      {/* 3. Main Content Scroll Area */}
      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 pb-24 md:pb-8 stadium-gradient relative min-h-[calc(100vh-64px)] md:min-h-screen">
        {/* Render Views based on route state */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'home' && (
            <HomeView 
              onSelectMedia={handleSelectMedia} 
              onNavigateToMatch={handleNavigateToMatch} 
            />
          )}

          {activeTab === 'match' && (
            <LiveMatchCenter 
              selectedMatchId="m_live_replays" 
              onNavigateToTab={(idx) => {}}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView 
              onNavigateToMatch={handleNavigateToMatch} 
              onWatchReplay={handleWatchReplay}
            />
          )}

          {activeTab === 'hub' && (
            <HubView 
              onSelectStory={handleSelectStory} 
              onNavigateToMatch={handleNavigateToMatch} 
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView 
              onSelectStory={handleSelectStory} 
              onNavigateToMatch={handleNavigateToMatch} 
            />
          )}
        </div>
      </main>

      {/* 4. Bottom Tab bar Layout (Mobile only navigation) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#0a1e16]/95 backdrop-blur-lg border-t border-white/5 py-2 px-3 flex justify-around items-center z-40 select-none">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer text-[10px] font-headline font-bold uppercase transition-colors ${
            activeTab === 'home' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Home className="w-4 h-4" />
          Home
        </button>

        <button 
          onClick={() => setActiveTab('match')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer text-[10px] font-headline font-bold uppercase transition-colors relative ${
            activeTab === 'match' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Tv className="w-4 h-4" />
          Match
          <span className="absolute top-0.5 right-[18px] w-2 h-2 rounded-full bg-red-500" />
        </button>

        <button 
          onClick={() => setActiveTab('schedule')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer text-[10px] font-headline font-bold uppercase transition-colors ${
            activeTab === 'schedule' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Calendar className="w-4 h-4" />
          Schedule
        </button>

        <button 
          onClick={() => setActiveTab('hub')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer text-[10px] font-headline font-bold uppercase transition-colors ${
            activeTab === 'hub' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Trophy className="w-4 h-4" />
          Hub
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer text-[10px] font-headline font-bold uppercase transition-colors ${
            activeTab === 'profile' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Star className="w-4 h-4" />
          Spotlight
        </button>
      </nav>

      {/* ———————————————————————————————————————————————— */}
      {/* 5. MODAL INTERFACE LIGHTBOXES                     */}
      {/* ———————————————————————————————————————————————— */}

      {/* Replay Details overlay popup drawer */}
      {selectedTimelineMatch && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0a1e16] border border-white/10 rounded-2xl max-w-lg w-full p-6 space-y-4 text-left font-sans">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="font-display font-black text-xs text-primary uppercase tracking-wider">
                MATCH TIMELINE REPLAY
              </span>
              <button 
                onClick={() => setSelectedTimelineMatch(null)}
                className="text-on-surface-variant hover:text-white p-1 rounded-full hover:bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="text-center font-display space-y-1 bg-[#121414]/30 py-4 rounded-xl border border-white/5 select-none text-white">
                <p className="text-[10px] font-bold tracking-widest text-[#fff9ef] uppercase">{selectedTimelineMatch.stage}</p>
                <h4 className="font-black text-base md:text-xl">
                  {selectedTimelineMatch.teamA.name} <span className="text-primary">{selectedTimelineMatch.scoreA} - {selectedTimelineMatch.scoreB}</span> {selectedTimelineMatch.teamB.name}
                </h4>
                <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-wider">{selectedTimelineMatch.stadium}</p>
              </div>

              {/* Fake Interactive video player placeholder */}
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden group border border-white/5 shadow-2xl">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-70" 
                  style={{ backgroundImage: `url('${selectedTimelineMatch.teamA.flagUrl}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glossy-primary w-11 h-11 rounded-full flex items-center justify-center text-black cursor-pointer shadow-xl">
                    <Tv className="w-5 h-5 fill-black text-black ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-2 left-3 bg-[#0b2d20] text-primary select-none text-[8px] font-black uppercase tracking-widest border border-primary/20 px-2 py-0.5 rounded">
                  4K REC REPLAY
                </div>
              </div>

              <button 
                onClick={() => {
                  setSelectedTimelineMatch(null);
                  setActiveTab('match');
                }}
                className="w-full text-center py-2.5 bg-primary hover:bg-[#a3c4b0] text-black font-headline font-black text-xs uppercase tracking-wider rounded-lg shadow-lg cursor-pointer transition-colors font-bold"
              >
                Go to interactive broadcast stream
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media highlight video lightbox overlay player */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container max-w-3xl w-full rounded-2xl overflow-hidden border border-white/10 text-left font-sans shadow-2xl animate-scale-up">
            
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-surface-container-high select-none">
              <span className="font-headline text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-primary" />
                Broadcasting Highlights • {selectedMedia.duration}
              </span>
              <button 
                onClick={() => setSelectedMedia(null)}
                className="text-on-surface-variant hover:text-white p-1 rounded-full hover:bg-[#121414]/30"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Live frame */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              {selectedMedia.thumbnailUrl ? (
                <img 
                  src={selectedMedia.thumbnailUrl} 
                  alt={selectedMedia.title} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-on-surface-variant space-y-2 p-4">
                  <Tv className="w-12 h-12 text-primary" />
                  <p className="text-xs">Connecting to regional play feed...</p>
                </div>
              )}
              {/* Blur transparent visual scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-primary/95 flex items-center justify-center text-black pointer-events-none shadow-xl transform scale-100 hover:scale-105 transition-transform">
                  <Tv className="w-6 h-6 fill-black text-black" />
                </div>
              </div>
            </div>

            {/* Media descriptive body */}
            <div className="p-6 space-y-3">
              <span className="bg-primary-container text-primary text-[9px] font-black font-headline uppercase px-3 py-1 rounded tracking-widest">
                {selectedMedia.category.toUpperCase()}
              </span>
              <h4 className="font-display font-black text-base md:text-xl text-white leading-tight">
                {selectedMedia.title}
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {selectedMedia.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* News story detailed reading Drawer */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0a1e16] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto no-scrollbar shadow-2xl p-6 text-left space-y-5 relative">
            <button 
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-white bg-black/40 hover:bg-black/60 p-2 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[21/9] rounded-xl overflow-hidden bg-cover bg-center border border-white/10 select-none" style={{ backgroundImage: `url('${selectedStory.imageUrl}')` }} />

            <div className="space-y-2">
              <span className="bg-primary/10 text-primary-fixed-dim text-[10px] font-black font-display px-2.5 py-1 rounded tracking-widest uppercase">
                {selectedStory.category} • {selectedStory.readTime}
              </span>
              <h2 className="font-display font-black text-xl md:text-2xl text-white leading-tight">
                {selectedStory.title}
              </h2>
            </div>

            <div className="space-y-4 font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed border-t border-white/5 pt-4">
              <p className="font-bold text-white text-xs">{selectedStory.summary}</p>
              <p>
                DOHA, QATAR — In an absolutely electric atmosphere inside the fully packed stadium, elite details were decided right at the edge of tactical play limits. Managers on both technical benches integrated rapid line modifications to counteract deep tactical counter thrusts of opponents.
              </p>
              <p>
                Fans across fan hubs in Qatar and the globe are expressing absolute excitement for upcoming matches, and high margins are expected as teams fight for the global ultimate championship gold.
              </p>
            </div>

            <div className="flex gap-2 pt-4 border-t border-white/5 select-none justify-end">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Story link copied to clipboard!");
                }}
                className="px-4 py-2 border border-white/10 hover:border-primary/40 text-on-surface hover:text-white rounded-lg flex items-center gap-2 cursor-pointer transition-all hover:bg-white/5 text-xs font-headline font-bold"
              >
                <Share2 className="w-3.5 h-3.5" /> Share
              </button>
              
              <button 
                onClick={() => setSelectedStory(null)}
                className="px-5 py-2 glossy-primary hover:opacity-90 text-black font-heavy tracking-wider font-headline text-xs rounded-lg cursor-pointer font-bold uppercase"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
