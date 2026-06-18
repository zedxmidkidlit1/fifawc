import React, { useState, useEffect } from 'react';
import { matchesData } from '../data';
import { Match } from '../types';
import { Bell, BellRing, Play, MapPin, Search } from 'lucide-react';

interface ScheduleViewProps {
  onNavigateToMatch: (matchId: string) => void;
  onWatchReplay: (match: Match) => void;
}

export default function ScheduleView({ onNavigateToMatch, onWatchReplay }: ScheduleViewProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'my-team' | 'group' | 'knockout'>('all');
  const [reminders, setReminders] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Hydrate reminders from localStorage if client-side
  useEffect(() => {
    try {
      const stored = localStorage.getItem('world_cup_reminders');
      if (stored) {
        setReminders(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Storage access failed", e);
    }
  }, []);

  const toggleReminder = (matchId: string) => {
    let updated: string[];
    if (reminders.includes(matchId)) {
      updated = reminders.filter(id => id !== matchId);
    } else {
      updated = [...reminders, matchId];
    }
    setReminders(updated);
    try {
      localStorage.setItem('world_cup_reminders', JSON.stringify(updated));
    } catch (e) {
      console.warn("Saving reminder failed", e);
    }
  };

  // Group filter + search
  const filteredMatches = matchesData.filter(m => {
    const matchesSearch = 
      m.teamA.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.teamA.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.teamB.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.teamB.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.stage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.stadium.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'all') return true;
    if (activeTab === 'my-team') {
      // Argentina is user default favorite team (as in 4th tab profile)
      return m.teamA.code === 'ARG' || m.teamB.code === 'ARG';
    }
    if (activeTab === 'group') {
      return m.stage.includes('Group');
    }
    if (activeTab === 'knockout') {
      return !m.stage.includes('Group');
    }
    return true;
  });

  // Group matches by Date
  const dates = Array.from(new Set(filteredMatches.map(m => m.date)));

  return (
    <div className="space-y-6 animate-fade-in text-left">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-xl md:text-3xl text-primary-fixed-dim uppercase tracking-wider">
            Match Schedule
          </h2>
          <p className="font-sans text-xs md:text-sm text-on-surface-variant">
            Don't miss a single second of global championship glory.
          </p>
        </div>

        {/* Local Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search teams, groups, stadium..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container border border-white/5 rounded-full py-1.5 pl-9 pr-4 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Filters bar */}
      <div className="flex gap-2 pb-1 overflow-x-auto no-scrollbar">
        {(['all', 'my-team', 'group', 'knockout'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-headline text-xs font-semibold whitespace-nowrap active:scale-95 transition-all cursor-pointer ${
              activeTab === tab
                ? 'glossy-primary text-black shadow-lg font-bold'
                : 'border border-outline-variant/40 text-on-surface-variant hover:bg-surface-variant/50'
            }`}
          >
            {tab === 'all' && 'All'}
            {tab === 'my-team' && 'My Team (ARG)'}
            {tab === 'group' && 'By Group'}
            {tab === 'knockout' && 'Knockout Stage'}
          </button>
        ))}
      </div>

      {/* Chronological match timeline list */}
      <div className="space-y-6">
        {dates.length === 0 ? (
          <div className="bg-surface-container rounded-xl p-8 text-center text-on-surface-variant border border-white/5 space-y-2">
            <p className="font-headline font-bold text-sm">No matches found</p>
            <p className="text-xs">Try adjusting your filters or searching another keyword.</p>
          </div>
        ) : (
          dates.map(date => {
            const dateMatches = filteredMatches.filter(m => m.date === date);
            return (
              <div key={date} className="space-y-3">
                {/* Visual Sticky Date header */}
                <div className="sticky top-[110px] z-20 bg-background/90 backdrop-blur-md py-2 -mx-container-padding px-container-padding border-b border-white/5">
                  <span className="font-headline text-xs text-primary font-bold tracking-widest uppercase">
                    {date}
                  </span>
                </div>

                {/* Match Cards list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dateMatches.map(match => {
                    const isUpcoming = match.status === 'upcoming';
                    const isLive = match.status === 'live';
                    const isFinished = match.status === 'finished';
                    const isReminderOn = reminders.includes(match.id);

                    return (
                      <div
                        key={match.id}
                        className={`relative rounded-xl p-4 flex flex-col gap-3 overflow-hidden transition-all duration-300 border ${
                          isLive 
                            ? 'border-secondary-container/50 bg-surface-container/60 glow-gold shadow-lg shadow-yellow-500/5'
                            : 'bg-surface-container-low/40 hover:bg-surface-container/40 border-white/5'
                        }`}
                      >
                        {/* Header card details */}
                        <div className="flex justify-between items-center z-10">
                          {isLive ? (
                            <span className="font-headline text-[10px] font-black text-on-surface-variant flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded-full border border-red-500/30">
                              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                              <span className="text-red-500 font-bold tracking-widest text-[9px]">LIVE</span>
                              <span className="text-white/50">•</span>
                              <span className="text-on-surface font-mono">{match.time}</span>
                            </span>
                          ) : (
                            <span className="font-headline text-[10px] text-on-surface-variant flex items-center gap-1.5">
                              <span className={`w-2 h-2 rounded-full ${isFinished ? 'bg-primary-fixed-dim' : 'bg-secondary-fixed'}`} />
                              {match.stage} • {match.time}
                            </span>
                          )}

                          {/* Interactive action element depending on state */}
                          {isUpcoming ? (
                            <button
                              onClick={() => toggleReminder(match.id)}
                              title={isReminderOn ? "Remove alarm reminder" : "Set match calendar alarm"}
                              className={`p-2 rounded-full flex items-center justify-center transition-colors active:scale-90 hover:bg-white/5 cursor-pointer ${
                                isReminderOn ? 'text-secondary-container bg-white/5' : 'text-on-surface-variant hover:text-primary'
                              }`}
                            >
                              {isReminderOn ? <BellRing className="w-4 h-4 text-secondary-container animate-bounce" /> : <Bell className="w-4 h-4" />}
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                if (isLive) {
                                  onNavigateToMatch("m_live_replays");
                                } else {
                                  onWatchReplay(match);
                                }
                              }}
                              className={`w-9 h-9 rounded-full flex items-center justify-center active:scale-90 shadow-lg cursor-pointer transition-all ${
                                isLive 
                                  ? 'bg-secondary-fixed text-primary-container hover:bg-yellow-400' 
                                  : 'bg-primary-container text-primary-fixed-dim border border-primary/20 hover:bg-primary/20'
                              }`}
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                            </button>
                          )}
                        </div>

                        {/* Team flags and scores */}
                        <div className="flex items-center justify-between gap-4 z-10">
                          {/* Team A */}
                          <div className="flex flex-col items-center gap-1 flex-1 text-center">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shadow-inner bg-black/20 flex items-center justify-center">
                              <img src={match.teamA.flagUrl} alt={match.teamA.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-display font-black text-sm text-on-surface uppercase tracking-wider">{match.teamA.code}</span>
                            <span className="text-[10px] text-on-surface-variant/70 truncate max-w-[80px]">{match.teamA.name}</span>
                          </div>

                          {/* VS / Score box */}
                          <div className="flex flex-col items-center justify-center min-w-[70px]">
                            {isFinished || isLive ? (
                              <div className="flex flex-col items-center">
                                <span className="font-display font-black text-[22px] tracking-tight text-white bg-black/40 px-3 py-1 rounded">
                                  {match.scoreA} - {match.scoreB}
                                </span>
                                {isLive && match.minute && (
                                  <span className="font-mono text-[10px] text-red-500 font-bold mt-1 bg-red-500/10 px-1.5 py-0.5 rounded animate-pulse">
                                    {match.minute}'
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="flex flex-col items-center">
                                <span className="font-headline text-xs text-on-surface-variant font-bold">VS</span>
                                <div className="h-[1px] w-6 bg-white/10 mt-1" />
                              </div>
                            )}
                          </div>

                          {/* Team B */}
                          <div className="flex flex-col items-center gap-1 flex-1 text-center">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shadow-inner bg-black/20 flex items-center justify-center">
                              <img src={match.teamB.flagUrl} alt={match.teamB.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-display font-black text-sm text-on-surface uppercase tracking-wider">{match.teamB.code}</span>
                            <span className="text-[10px] text-on-surface-variant/70 truncate max-w-[80px]">{match.teamB.name}</span>
                          </div>
                        </div>

                        {/* Location Details footer */}
                        <div className="flex items-center gap-1 text-[10px] text-on-surface-variant/80 mt-1 border-t border-white/5 pt-2 font-headline uppercase tracking-wider font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          <span>{match.stadium}</span>
                        </div>

                        {/* Hover visual accent bar */}
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-fixed-dim/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform" />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
