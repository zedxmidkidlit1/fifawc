import React, { useState } from 'react';
import { mediaItemsData, CREST_BRA, CREST_CRO, CREST_MAR, CREST_POR, CREST_ENG, CREST_FRA } from '../data';
import { MediaItem } from '../types';
import { Search, Play, Award, Tv, Layers, Flame, ArrowRight } from 'lucide-react';

interface HomeViewProps {
  onSelectMedia: (media: MediaItem) => void;
  onNavigateToMatch: (matchId: string) => void;
}

export default function HomeView({ onSelectMedia, onNavigateToMatch }: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'replays' | 'goals' | 'var' | 'group'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and search logic
  const filteredMedia = mediaItemsData.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const topGoals = mediaItemsData.filter(item => item.category === 'goals');
  const varDramas = mediaItemsData.filter(item => item.category === 'var');
  const replays = mediaItemsData.filter(item => item.category === 'replays');

  // Find trending hero highlight
  const heroHighlight = mediaItemsData.find(item => item.isTrending) || mediaItemsData[0];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Featured Highlights Hero */}
      <section className="relative rounded-2xl overflow-hidden aspect-video md:aspect-[21/9] group stadium-glow border border-white/10">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
          style={{ backgroundImage: `url('${heroHighlight.thumbnailUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-black/40 to-transparent opacity-90" />
        
        <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full text-[11px] font-semibold text-white tracking-wider uppercase">
              <span className="w-2 h-2 bg-white rounded-full pulse-red" />
              Trending Now
            </span>
            <h2 className="font-headline font-black text-xl md:text-3xl text-white leading-tight">
              {heroHighlight.title}
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant line-clamp-2 md:line-clamp-none max-w-xl">
              {heroHighlight.subtitle}
            </p>
          </div>
          
          <div className="flex gap-2 shrink-0">
            <button 
              onClick={() => onSelectMedia(heroHighlight)}
              className="glossy-primary hover:opacity-90 active:scale-95 px-6 py-3 rounded-full flex items-center justify-center gap-2 text-black font-semibold text-sm transition-all shadow-xl font-headline cursor-pointer"
            >
              <Play className="w-4 h-4 fill-black" />
              Watch Now
            </button>
          </div>
        </div>
      </section>

      {/* Filters & Search sticky strip */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-4 py-2 sticky top-[63px] bg-[#0b2d20]/90 backdrop-blur-md z-30 -mx-container-padding px-container-padding border-b border-white/5">
        <div className="flex items-center gap-2 overflow-x-auto w-full no-scrollbar pb-1 md:pb-0">
          {(['all', 'replays', 'goals', 'var', 'group'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full font-headline text-xs font-semibold whitespace-nowrap tracking-wide cursor-pointer transition-all ${
                activeFilter === filter
                  ? 'bg-primary-container text-primary-fixed-dim border border-primary/20 shadow-md'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              {filter === 'all' && 'All Media'}
              {filter === 'replays' && 'Full Replays'}
              {filter === 'goals' && 'Top Goals'}
              {filter === 'var' && 'VAR Insights'}
              {filter === 'group' && 'Group Stage'}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70 w-4 h-4" />
          <input
            type="text"
            placeholder="Search team, goal, stage..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-low border border-white/5 rounded-full py-2 pl-10 pr-4 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>
      </section>

      {/* Search results notice */}
      {searchQuery && (
        <div className="text-xs text-on-surface-variant">
          Found <span className="text-primary font-bold">{filteredMedia.length}</span> items matching "{searchQuery}"
        </div>
      )}

      {/* Grid: Top Goals section */}
      {(activeFilter === 'all' || activeFilter === 'goals') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-black text-lg text-primary flex items-center gap-2 uppercase tracking-wide">
              <span className="p-1.5 rounded-lg bg-primary-container"><Flame className="w-5 h-5 text-secondary-container" /></span>
              Top Goals
            </h3>
            <span className="text-[10px] font-headline font-bold tracking-widest text-primary hover:underline cursor-pointer">
              VIEW ALL
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topGoals.map(item => (
              <div 
                key={item.id} 
                onClick={() => onSelectMedia(item)}
                className="group cursor-pointer bg-surface-container-low/30 hover:bg-surface-container-high/40 rounded-xl p-2 transition-all duration-300 border border-white/5"
              >
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-3">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" 
                    style={{ backgroundImage: `url('${item.thumbnailUrl}')` }}
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                  
                  {/* Timestamp overlay */}
                  <span className="absolute bottom-2 right-2 bg-black/85 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-mono text-white tracking-wider font-semibold">
                    {item.duration}
                  </span>

                  {/* Play circle trigger */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-primary/95 flex items-center justify-center text-black shadow-lg">
                      <Play className="w-5 h-5 fill-black" />
                    </div>
                  </div>
                </div>
                
                <div className="px-1 text-left">
                  <span className="text-[10px] font-headline font-semibold text-primary-fixed-dim uppercase tracking-wider block mb-0.5">
                    {item.title}
                  </span>
                  <h4 className="font-semibold text-xs leading-tight text-white group-hover:text-primary transition-colors line-clamp-1">
                    {item.subtitle}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bento Layout: VAR Dramas section */}
      {(activeFilter === 'all' || activeFilter === 'var') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-black text-lg text-primary flex items-center gap-2 uppercase tracking-wide">
              <span className="p-1.5 rounded-lg bg-primary-container"><Layers className="w-5 h-5 text-primary-fixed-dim" /></span>
              VAR Dramas
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Main Bento video container */}
            <div 
              onClick={() => onSelectMedia(varDramas[0])}
              className="md:col-span-2 relative aspect-[16/10] md:aspect-auto rounded-xl overflow-hidden glass-panel group cursor-pointer stadium-glow border border-white/5 p-4 flex flex-col justify-end min-h-[260px]"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 z-0" 
                style={{ backgroundImage: `url('${varDramas[0].thumbnailUrl}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />
              
              <div className="relative z-20 space-y-2">
                <span className="bg-red-500/20 text-red-400 text-[10px] font-black px-2 py-0.5 rounded tracking-widest inline-block border border-red-500/20">
                  EXPLAINER
                </span>
                <h4 className="font-headline font-extrabold text-base md:text-xl text-white group-hover:text-primary transition-colors">
                  {varDramas[0].title}
                </h4>
                <p className="font-sans text-xs text-on-surface-variant max-w-lg line-clamp-2">
                  {varDramas[0].subtitle}
                </p>
              </div>

              {/* Play overlays */}
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-white tracking-widest">
                {varDramas[0].duration}
              </div>
            </div>

            {/* Sidemenu timeline cards */}
            <div className="flex flex-col gap-3 justify-center">
              {varDramas.slice(1).map((item, index) => (
                <div 
                  key={item.id}
                  onClick={() => onSelectMedia(item)}
                  className="bg-surface-container rounded-xl p-4 border border-white/5 hover:border-primary/40 transition-all duration-350 cursor-pointer flex flex-col justify-between text-left group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-xs tracking-wider text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
                      {index === 0 ? "Priority Review" : "Technology Recap"}
                    </span>
                    <span className="font-mono text-[10px] text-primary">{item.duration}</span>
                  </div>
                  <h5 className="font-semibold text-xs text-white group-hover:text-primary transition-colors leading-tight mb-1">
                    {item.title}
                  </h5>
                  <p className="text-[10px] text-on-surface-variant leading-relaxed line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full Match Replays Section */}
      {(activeFilter === 'all' || activeFilter === 'replays') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-black text-lg text-primary flex items-center gap-2 uppercase tracking-wide">
              <span className="p-1.5 rounded-lg bg-primary-container"><Tv className="w-5 h-5 text-primary" /></span>
              Full Match Replays
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {replays.map(item => {
              // Extract country codes
              const matchTitleParts = item.title.split(" vs ");
              const teamA = matchTitleParts[0] || "BRA";
              const teamB = matchTitleParts[1] || "CRO";
              const codeA = teamA.substring(0, 3).toUpperCase();
              const codeB = teamB.substring(0, 3).toUpperCase();

              // Mock flag mappings
              let crestA = CREST_BRA;
              let crestB = CREST_CRO;
              if (codeA === "MOR" || codeA === "MAR") crestA = CREST_MAR;
              if (codeB === "POR") crestB = CREST_POR;
              if (codeA === "ENG") crestA = CREST_ENG;
              if (codeB === "FRA") crestB = CREST_FRA;

              return (
                <div 
                  key={item.id}
                  className="bg-surface-container rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-xl group"
                >
                  {/* Thumbnail Banner with Embedded scoreboard */}
                  <div className="relative h-44">
                    <div 
                      className="absolute inset-0 bg-cover bg-center" 
                      style={{ backgroundImage: `url('${item.thumbnailUrl}')` }}
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
                    
                    {/* Score comparison visual */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="flex items-center gap-5">
                        {/* Team A */}
                        <div className="flex flex-col items-center">
                          <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-1 overflow-hidden border border-white/15">
                            <img src={crestA} alt={teamA} className="w-8 h-8 object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
                          </div>
                          <span className="text-white text-[11px] font-mono tracking-widest font-bold">{codeA}</span>
                        </div>
                        
                        {/* Score text */}
                        <div className="text-white font-display font-black text-xl flex flex-col items-center">
                          <span className="tracking-tighter bg-black/40 px-3 py-1 rounded">
                            {codeA === "BRA" ? "2 - 1" : codeA === "MAR" ? "1 - 0" : "1 - 2"}
                          </span>
                        </div>
                        
                        {/* Team B */}
                        <div className="flex flex-col items-center">
                          <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-1 overflow-hidden border border-white/15">
                            <img src={crestB} alt={teamB} className="w-8 h-8 object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
                          </div>
                          <span className="text-white text-[11px] font-mono tracking-widest font-bold">{codeB}</span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-3 left-3 bg-[#0b2d20] border border-primary/20 text-primary font-headline text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-lg">
                      4K ULTRA HD
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-4 text-left space-y-3">
                    <div className="flex justify-between items-center text-[10px] text-on-surface-variant/80 font-semibold font-headline">
                      <span className="uppercase tracking-wide">{item.subtitle.toUpperCase()}</span>
                      <span className="font-mono text-primary font-bold">{item.duration}</span>
                    </div>

                    <h4 className="font-display font-black text-sm text-white line-clamp-1">
                      {item.title}
                    </h4>

                    {/* Quick play actions */}
                    <div className="flex gap-2 pt-1 border-t border-white/5">
                      <button 
                        onClick={() => onNavigateToMatch("m_live_replays")}
                        className="flex-1 glossy-primary hover:opacity-90 active:scale-95 text-black font-headline font-bold py-1.5 rounded text-xs transition-all cursor-pointer"
                      >
                        Replay
                      </button>
                      
                      <button 
                        onClick={() => onSelectMedia(item)}
                        className="flex-1 border border-white/15 hover:border-primary/40 text-on-surface hover:text-white font-headline font-bold py-1.5 rounded text-xs hover:bg-white/5 transition-all cursor-pointer"
                      >
                        Highlights
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
