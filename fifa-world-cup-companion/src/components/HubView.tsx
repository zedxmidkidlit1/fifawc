import React, { useState } from 'react';
import { standingsData, bracketRounds, storiesData, FLAG_ARG, FLAG_FRA, FLAG_CRO, FLAG_BRA, BracketNode } from '../data';
import { Story } from '../types';
import { ArrowRight, Trophy, BookOpen, ChevronRight, Bookmark, Ticket, Check, X } from 'lucide-react';

interface HubViewProps {
  onSelectStory: (story: Story) => void;
  onNavigateToMatch: (matchId: string) => void;
}

export default function HubView({ onSelectStory, onNavigateToMatch }: HubViewProps) {
  const [selectedGroup, setSelectedGroup] = useState<'Group A' | 'Group B' | 'Group C' | 'Group D'>('Group A');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [bookedTickets, setBookedTickets] = useState<string[]>([]);
  const [confirmModal, setConfirmModal] = useState<{ match: string; price: string } | null>(null);

  const groups = ['Group A', 'Group B', 'Group C', 'Group D'] as const;

  const handleBookTicket = (matchName: string, price: string) => {
    setConfirmModal({ match: matchName, price });
  };

  const confirmBooking = () => {
    if (confirmModal) {
      setBookedTickets([...bookedTickets, confirmModal.match]);
      setConfirmModal(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Hero Section / Branding Banner */}
      <section className="relative h-56 flex items-end rounded-2xl overflow-hidden p-6 stadium-glow border border-white/10">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDlu0ml8cXoI30tHX-jElYCWNBttHz6fxNo0zEUUMOA4IZz02RbVRtXysuQkUiXil58syfb4i4dkj0_KaDk47eYAUYOA0KNu8UzwH0rXan-5pM5mrxAtWCj6CN-p2VAzGCivvUv2GKoeC5ytSuZkvvOUB7uU7bvmBXXRj7czMrtkiFBhyuoNeUyEx7ZNFNwcWClmeIfWmgAtduqrLcwOG5kK-0OGVePpUDz1NtiWMmOPmniF2vsvliQMPS_PNS_zcucavHoo9psCWI')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d20] via-black/35 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-secondary-container text-black px-2.5 py-0.5 rounded-full text-[9px] font-headline font-black uppercase tracking-wider">
              LIVE HUB
            </span>
            <span className="text-primary-fixed-dim text-[10px] font-headline font-bold uppercase tracking-widest">
              Tournament Center
            </span>
          </div>
          <h2 className="font-display font-black text-2xl text-white leading-tight uppercase tracking-tight">
            Quest for Glory
          </h2>
        </div>
      </section>

      {/* Group Stage Standings */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-black text-base text-white uppercase tracking-wider">Group Stage</h3>
          <div className="flex bg-surface-container rounded-lg p-0.5 border border-white/5">
            {groups.map(g => (
              <button
                key={g}
                onClick={() => setSelectedGroup(g)}
                className={`px-3 py-1.5 rounded-md text-[10px] font-headline font-bold uppercase transition-all tracking-wider cursor-pointer ${
                  selectedGroup === g 
                    ? 'bg-primary-container text-primary-fixed-dim' 
                    : 'text-on-surface-variant'
                }`}
              >
                {g.replace("Group ", "")}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic points table */}
        <div className="glass-panel rounded-xl p-4 overflow-hidden border border-white/10 shadow-lg">
          <div className="flex justify-between items-center border-b border-white/10 pb-2.5 mb-3">
            <span className="font-headline font-heavy text-sm text-secondary-container">{selectedGroup}</span>
            <span className="text-on-surface-variant/80 text-[10px] font-bold uppercase tracking-widest">Full Standings</span>
          </div>

          <div className="space-y-2.5">
            <div className="grid grid-cols-12 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider font-headline border-b border-white/5 pb-1 select-none">
              <span className="col-span-1">#</span>
              <span className="col-span-5 text-left">Team</span>
              <span className="col-span-2 text-center">W-D-L</span>
              <span className="col-span-2 text-center">Goals</span>
              <span className="col-span-2 text-right">Pts</span>
            </div>

            {standingsData[selectedGroup].map((row, idx) => {
              const isQualified = idx < 2;
              return (
                <div 
                  key={row.team} 
                  className={`grid grid-cols-12 items-center text-xs font-sans py-1.5 ${
                    isQualified ? 'text-on-surface font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  <span className="col-span-1 font-mono text-[11px] text-on-surface-variant">{idx + 1}</span>
                  <div className="col-span-5 flex items-center gap-2">
                    <div className="w-5 h-3 rounded-sm bg-white/20 overflow-hidden border border-white/10 select-none">
                      {/* Flag falling back mock styling */}
                      <div className={`w-full h-full flex ${row.team === 'Argentina' ? 'bg-sky-400' : row.team === 'France' ? 'bg-blue-800' : 'bg-green-700'}`} />
                    </div>
                    <span className="truncate">{row.team}</span>
                  </div>
                  <span className="col-span-2 text-center font-mono text-[11px]">
                    {row.wins}-{row.draws}-{row.losses}
                  </span>
                  <span className="col-span-2 text-center font-mono text-[11px] text-on-surface-variant">{row.goals}</span>
                  <span className={`col-span-2 text-right font-display font-heavy text-sm ${isQualified ? 'text-primary' : 'text-on-surface'}`}>
                    {row.pts} <span className="text-[10px] font-sans font-normal text-on-surface-variant">pts</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Knockout Bracket View */}
      <section className="space-y-4">
        <h3 className="font-display font-black text-base text-white uppercase tracking-wider">Road to the Final</h3>
        <div className="glass-panel rounded-xl p-6 overflow-x-auto no-scrollbar border border-white/10">
          <div className="flex gap-8 justify-between items-center min-w-[700px]">
            {/* Round of 16 */}
            <div className="flex flex-col gap-5 justify-around flex-1">
              <span className="font-headline text-[10px] font-bold text-on-surface-variant uppercase text-center border-b border-white/5 pb-1">
                Round of 16
              </span>
              <div className="space-y-4">
                <div className="bg-surface-container rounded p-3.5 border-l-4 border-primary space-y-1 shadow-md text-left">
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-on-surface font-bold">Netherlands</p>
                    <span className="text-[10px] font-mono font-bold text-primary">3</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <p className="text-xs text-on-surface-variant">USA</p>
                    <span className="text-[10px] font-mono text-on-surface-variant">1</span>
                  </div>
                  <span className="text-[9px] font-bold text-on-surface-variant/60 uppercase font-headline">FT • 3 DEC</span>
                </div>

                <div className="bg-surface-container rounded p-3.5 border-l-4 border-primary space-y-1 shadow-md text-left">
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-on-surface font-bold">Argentina</p>
                    <span className="text-[10px] font-mono font-bold text-primary">2</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <p className="text-xs text-on-surface-variant">Australia</p>
                    <span className="text-[10px] font-mono text-on-surface-variant">1</span>
                  </div>
                  <span className="text-[9px] font-bold text-on-surface-variant/60 uppercase font-headline">FT • 3 DEC</span>
                </div>
              </div>
            </div>

            {/* Quarter Finals */}
            <div className="flex flex-col gap-8 justify-center flex-1">
              <span className="font-headline text-[10px] font-bold text-on-surface-variant uppercase text-center border-b border-white/5 pb-1">
                Quarter Finals
              </span>
              <div className="py-2">
                <div 
                  onClick={() => onNavigateToMatch("m_live_replays")}
                  className="bg-surface-container-high rounded p-3.5 border-l-4 border-secondary-container shadow-xl shadow-yellow-500/5 hover:border-yellow-300 transition-colors cursor-pointer text-left space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-on-surface font-semibold">Netherlands</p>
                    <span className="text-[10px] text-on-surface-variant">--</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <p className="text-xs text-on-surface font-semibold text-white">Argentina</p>
                    <span className="text-[10px] text-on-surface-variant">--</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-display font-black text-secondary-container uppercase">
                    <span className="w-1.5 h-1.5 bg-secondary-container rounded-full pulse-red" />
                    DEC 09 • Live Match
                  </div>
                </div>
              </div>
            </div>

            {/* Trophy Finale */}
            <div className="flex flex-col items-center justify-center min-w-[200px] bg-primary-container/30 border border-primary/20 rounded-xl p-5 stadium-glow select-none p-stack-lg">
              <div className="w-16 h-16 rounded-full bg-secondary-container/20 flex items-center justify-center border-2 border-secondary-container shadow-2xl shadow-yellow-500/20 mb-3">
                <Trophy className="w-8 h-8 text-secondary-container fill-secondary-container" />
              </div>
              <p className="font-display font-black text-sm text-secondary tracking-wider uppercase">The Final</p>
              <p className="font-sans text-[10px] text-on-surface-variant mt-0.5">LUSAIL STADIUM • DEC 18</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Stories News Grid */}
      <section className="space-y-4">
        <h3 className="font-display font-black text-base text-white uppercase tracking-wider mb-2">Top Stories</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main big story hero */}
          <div 
            onClick={() => onSelectStory(storiesData[0])}
            className="md:col-span-2 relative h-80 rounded-2xl overflow-hidden group cursor-pointer border border-white/5"
          >
            <div 
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 bg-cover bg-center" 
              style={{ backgroundImage: `url('${storiesData[0].imageUrl}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 p-6 space-y-2">
              <span className="bg-primary text-black px-2.5 py-0.5 rounded font-display text-[9px] font-black uppercase tracking-wider">
                {storiesData[0].category.toUpperCase()}
              </span>
              <h4 className="font-headline font-black text-base md:text-xl text-white leading-tight">
                {storiesData[0].title}
              </h4>
              <p className="text-on-surface-variant text-xs line-clamp-2 max-w-lg font-sans">
                {storiesData[0].summary}
              </p>
            </div>
          </div>

          {/* Side stories with matching layouts */}
          <div className="flex flex-col gap-4">
            {storiesData.slice(1, 4).map(story => (
              <div 
                key={story.id}
                onClick={() => onSelectStory(story)}
                className="glass-panel p-3 rounded-xl flex gap-3 hover:bg-white/10 transition-colors cursor-pointer border border-white/5 group text-left"
              >
                <div className="w-20 h-20 rounded-lg shrink-0 overflow-hidden bg-cover bg-center border border-white/5 select-none" style={{ backgroundImage: `url('${story.imageUrl}')` }} />
                <div className="flex flex-col justify-between py-0.5">
                  <span className="text-secondary-container text-[9px] font-headline font-black tracking-wider uppercase">
                    {story.category}
                  </span>
                  <h5 className="text-on-surface font-semibold text-xs leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                    {story.title}
                  </h5>
                  <span className="text-[9px] text-on-surface-variant font-mono">{story.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countdown / Ticket Booking widget */}
      <section>
        <div className="bg-primary-container rounded-2xl p-6 border border-primary/20 relative overflow-hidden stadium-glow">
          <div className="absolute right-0 bottom-0 opacity-10 select-none pointer-events-none translate-x-1/2 translate-y-1/3">
            <Trophy className="w-72 h-72 text-primary" />
          </div>

          <div className="relative z-10 space-y-5">
            <div>
              <h3 className="font-display font-black text-lg text-primary uppercase tracking-wide">Next Matchday Tickets</h3>
              <p className="text-xs text-on-surface-variant/80">Support your favorite flags live. Choose matching matches below.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between bg-[#121414]/40 backdrop-blur p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="text-center font-display">
                    <p className="font-bold text-lg text-white">09</p>
                    <p className="text-[9px] text-on-surface-variant font-black">DEC</p>
                  </div>
                  <div className="w-[1px] h-8 bg-white/10" />
                  <div>
                    <p className="text-xs text-on-surface font-semibold leading-tight">Croatia vs Brazil</p>
                    <p className="text-on-surface-variant text-[9px] font-headline uppercase mt-0.5">Stadium 974 • 18:00</p>
                  </div>
                </div>

                <button 
                  disabled={bookedTickets.includes("Croatia vs Brazil")}
                  onClick={() => handleBookTicket("Croatia vs Brazil", "$145.00")}
                  className={`px-4 py-1.5 rounded-full font-headline text-[10px] font-black tracking-wider shadow-lg cursor-pointer ${
                    bookedTickets.includes("Croatia vs Brazil")
                      ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-secondary-container text-black hover:opacity-90 transition-all'
                  }`}
                >
                  {bookedTickets.includes("Croatia vs Brazil") ? "BOOKED" : "TICKETS"}
                </button>
              </div>

              <div className="flex items-center justify-between bg-[#121414]/40 backdrop-blur p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="text-center font-display bg-transparent">
                    <p className="font-bold text-lg text-white">09</p>
                    <p className="text-[9px] text-on-surface-variant font-black">DEC</p>
                  </div>
                  <div className="w-[1px] h-8 bg-white/10" />
                  <div>
                    <p className="text-xs text-on-surface font-semibold leading-tight">Netherlands vs Argentina</p>
                    <p className="text-on-surface-variant text-[9px] font-headline uppercase mt-0.5">Lusail Stadium • 22:00</p>
                  </div>
                </div>

                <button 
                  disabled={bookedTickets.includes("Netherlands vs Argentina")}
                  onClick={() => handleBookTicket("Netherlands vs Argentina", "$190.00")}
                  className={`px-4 py-1.5 rounded-full font-headline text-[10px] font-black tracking-wider shadow-lg cursor-pointer ${
                    bookedTickets.includes("Netherlands vs Argentina")
                      ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-secondary-container text-black hover:opacity-90 transition-all'
                  }`}
                >
                  {bookedTickets.includes("Netherlands vs Argentina") ? "BOOKED" : "TICKETS"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket Booking Confirmation Modal */}
      {confirmModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-surface-container max-w-sm w-full rounded-2xl p-6 border border-white/10 space-y-4 shadow-2xl text-left font-sans">
            <div className="flex justify-between items-start">
              <span className="p-2 bg-yellow-500/10 text-yellow-400 rounded-full">
                <Ticket className="w-5 h-5 text-secondary-container" />
              </span>
              <button 
                onClick={() => setConfirmModal(null)}
                className="text-on-surface-variant hover:text-white p-1 rounded-full hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <h4 className="font-headline font-black text-sm text-white">Book Your Tickets</h4>
              <p className="text-xs text-on-surface-variant">Complete your live booking for the QF matchup.</p>
            </div>

            <div className="bg-surface-container-low p-3 rounded-lg border border-white/5 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-on-surface-variant">Fixture:</span>
                <span className="font-bold text-white">{confirmModal.match}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-on-surface-variant">Seat Category:</span>
                <span className="font-bold text-white">Category 2 (Mid-tier)</span>
              </div>
              <div className="flex justify-between text-xs border-t border-white/5 pt-2">
                <span className="text-on-surface">Total Price:</span>
                <span className="font-display font-bold text-primary">{confirmModal.price}</span>
              </div>
            </div>

            <button 
              onClick={confirmBooking}
              className="w-full py-2.5 bg-primary hover:bg-[#92b5a1] active:scale-95 text-black font-headline font-heavy text-xs uppercase tracking-widest rounded-lg font-bold shadow-lg shadow-black/35 cursor-pointer transition-all"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
