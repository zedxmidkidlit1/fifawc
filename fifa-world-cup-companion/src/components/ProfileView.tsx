import React, { useState } from 'react';
import { teamsData, FLAG_ARG, CREST_ARG, CREST_FRA, FLAG_FRA, CREST_BRA, FLAG_BRA } from '../data';
import { Team, Story } from '../types';
import { PlayCircle, ShieldCheck, Heart, RotateCcw, Image, Star, Sparkles } from 'lucide-react';

interface ProfileViewProps {
  onSelectStory: (story: Story) => void;
  onNavigateToMatch: (matchId: string) => void;
}

export default function ProfileView({ onSelectStory, onNavigateToMatch }: ProfileViewProps) {
  // Default user selected favorite team in companion
  const [favoriteTeam, setFavoriteTeam] = useState<Team>(teamsData.ARG);
  const [isFollowing, setIsFollowing] = useState(true);

  const handleFollowToggle = () => {
    setIsFollowing(!isFollowing);
  };

  // Change followed favorite team callback
  const handleSelectTeam = (teamCode: string) => {
    const selected = teamsData[teamCode];
    if (selected) {
      setFavoriteTeam(selected);
      setIsFollowing(true);
    }
  };

  // Profile-specific news feed filtering
  const filteredStories = [
    {
      id: "prof_story_1",
      title: favoriteTeam.code === 'ARG' 
        ? "Di Maria cleared for World Cup Final start."
        : `Key tactical briefings completed ahead of ${favoriteTeam.name}'s final matchup.`,
      summary: favoriteTeam.code === 'ARG'
        ? "The winger completed full training sessions yesterday..."
        : "Coaching staff is fully optimized and focused on upcoming tactics...",
      category: "Injury Update" as const,
      readTime: "4 MIN READ",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx8Ma08BKLpdMpzWYvBsmUQEWwddNkwIY1dyc6IWJjApXTZSk2h0SalhZ5ejXHJXoTUWhpPW4o1LRDBBpeHmg6rKzQNaK3dWscBK9zkE4YnDu-Ba_ztuKNB-oFTkAAkeJPTLmt96ZRth_oVVR7eb7Z9AbDn9o3FbS8I1DIS0agM9g3WyYu63H42dgSlkEwezJKA5vg6rdn0uUMZ87zNMLswjLSer9IxR3qER3-qpn3AVq2tboo-1zNDgbxKv6FTBMW12vT3eKJV9s"
    },
    {
      id: "prof_story_2",
      title: favoriteTeam.code === 'ARG'
        ? "Scaloni's masterplan: Neutralizing the French midfield."
        : `Manager's custom playbook: Denying counters of our next opponent.`,
      summary: favoriteTeam.code === 'ARG'
        ? "How the coaching staff plans to control the tempo..."
        : "Dynamic defensive spacing exercises have been successfully integrated.",
      category: "Tactics" as const,
      readTime: "2 MIN READ",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFutnv-jMYN1d3RUdyrY4sQroV8gVg-RL8iPgw4QA4hoy6eFcOxD3A39HzdwoVQvMdV7LNwtk97HtgHbZFWwm7w0Ce8fNoI722hijg4RRE_Go3VzpmSHIGgFmKqm2I3DCJkRvIQyLcJbcAC97QzS_o6COcYb5SN3j-eZxHwBEoSQkOL4qchbTC2-4H2wriFB0pyQ0q_PSKabCq3J7HR3UwBQsMSoYzeLYkAIYdc35vVyxhcMmFsaUJg9E_e2B4G3TxVwly4uKItAQ"
    },
    {
      id: "prof_story_3",
      title: favoriteTeam.code === 'ARG'
        ? "Buenos Aires erupts as the final approach nears."
        : `${favoriteTeam.name} Fan Club gathers in Doha with absolute support.`,
      summary: favoriteTeam.code === 'ARG'
        ? "Live updates from the biggest fan hubs across the globe..."
        : "Flags, drums, and colorful jersey parades are covering our fan corners.",
      category: "Fan Zone" as const,
      readTime: "6 MIN READ",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRZiLD8LBGZw_xLLpZM3ZDiUdrC5hykPPittZwVTjfVP40hFLcAxdinM8QoGwNEJFfBIxBt_sKIUTjJZEoxDbqv_NVm32n8fimCCGBSAYemvyWEMcmScB2VHhAgCsCdrJr_0ZXYpyKFBa1IgwbBTAiMu-YkNIseB8Cro0Hc-7D53w-6rzQYFmwbwRY7XleW8UVlBEfxx3cuH3xIEiLzbZMvgezAIa7JN04QsViEHjOtlWye5TJ53dk3xoGhc85LlRi3m3ctuQbORs"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Top Favorite Selector Strip */}
      <section className="bg-surface-container/60 p-3 rounded-xl border border-white/5 flex items-center justify-between gap-4">
        <span className="font-display font-black text-xs text-primary-fixed-dim uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-secondary-container" />
          Switch Spotlight:
        </span>
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5">
          {Object.keys(teamsData).slice(0, 5).map(code => {
            const team = teamsData[code];
            return (
              <button
                key={code}
                onClick={() => handleSelectTeam(code)}
                className={`px-3 py-1 rounded-full text-[10px] font-headline font-bold uppercase transition-all tracking-wider cursor-pointer ${
                  favoriteTeam.code === code 
                    ? 'bg-secondary-container text-black font-black' 
                    : 'bg-[#121414] hover:bg-white/5 text-on-surface-variant'
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </section>

      {/* Hero Section: Team Spotlight */}
      <section className="relative w-full aspect-[4/5] md:aspect-[21/9] overflow-hidden rounded-2xl flex flex-col justify-end p-6 border border-white/10 stadium-glow">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBctt__JK_s3fwhDPfLr-LoU48r2UNtbsz2Tm7zdzJhB_yRUehzQ9BsMiS7mki_5ZqLebKxlSBte6GHlvbGy2-ldocMRvbLrlXwxHwSW_ev2i2Xw5DlfrtMptTf3mCcj2nMUFzWJh5lN588j_-CPwlCPTyjGqjRxQiETU_UZjEnmrEO6bXW5QWVx-7-qkZKQ4S8ZQ2UTS3USTUKp4uskJiAP3ubSDniEwzZmzOB3wc9ikeA0mbK4BXiEayaBoAsqnmyszrBe2o4pmM')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-[#121414]/30 to-transparent" />
        </div>

        <div className="relative z-10 w-full flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={handleFollowToggle}
              className={`px-3 py-1 rounded-full font-headline text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1 cursor-pointer transition-all ${
                isFollowing 
                  ? 'bg-primary text-black font-black' 
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {isFollowing ? <ShieldCheck className="w-3.5 h-3.5 fill-black" /> : <Heart className="w-3.5 h-3.5" />}
              {isFollowing ? "FOLLOWING" : "FOLLOW TEAM"}
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-widest leading-none drop-shadow-xl select-none">
              {favoriteTeam.name.toUpperCase()}
            </h2>
            
            {/* Match history bullet badges */}
            <div className="flex gap-2 select-none">
              {favoriteTeam.history.map((record, index) => (
                <div 
                  key={index}
                  className={`w-7 h-7 rounded-full border border-white/20 flex items-center justify-center font-headline text-xs font-bold shadow-md cursor-help ${
                    record === 'W' 
                      ? 'bg-primary/20 text-primary border-primary/30' 
                      : record === 'D' 
                        ? 'bg-white/15 text-white/80' 
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}
                  title={`${record === 'W' ? 'Won Match' : record === 'D' ? 'Drew Match' : 'Lost Match'}`}
                >
                  {record}
                </div>
              ))}
            </div>
          </div>

          {/* Next Match Card */}
          <div className="glass-panel p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-headline text-[9px] font-black text-primary uppercase tracking-widest">
                Upcoming Spotlights • Dec 18
              </span>
              <div className="flex items-center gap-2 select-none">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/15 bg-black/20 flex items-center justify-center p-0.5">
                  <img src={favoriteTeam.crestUrl} alt="Crest A" className="w-6 h-6 object-contain" />
                </div>
                <span className="font-display font-extrabold text-sm text-white">{favoriteTeam.code}</span>
                <span className="text-on-surface-variant font-bold text-xs select-none">vs</span>
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/15 bg-black/20 flex items-center justify-center p-0.5">
                  <img src={CREST_FRA} alt="Crest B" className="w-6 h-6 object-contain" />
                </div>
                <span className="font-display font-extrabold text-sm text-on-surface-variant">FRA</span>
              </div>
            </div>

            <div className="flex flex-col sm:items-end justify-center select-none text-left sm:text-right">
              <p className="font-mono font-black text-base text-primary">20:00</p>
              <p className="font-headline text-[9px] font-bold text-on-surface-variant tracking-wider uppercase">LUSAIL STADIUM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Stats and Star player details */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Star Player Spotlight card */}
        <div className="glass-panel rounded-xl overflow-hidden flex flex-col relative min-h-[320px] transition-all border border-white/5">
          <div className="absolute top-4 right-4 z-10 select-none">
            <span className="font-headline text-[10px] font-black bg-primary-container text-primary-fixed-dim px-3 py-1 rounded-full uppercase tracking-wider border border-primary/20">
              {favoriteTeam.starPlayer.position}
            </span>
          </div>

          {/* Background visuals gradient */}
          <div className="absolute inset-0 z-0">
            <img 
              src={favoriteTeam.starPlayer.imageUrl} 
              alt={favoriteTeam.starPlayer.name} 
              className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent opacity-95" />
          </div>

          <div className="mt-auto p-5 relative z-10 space-y-3">
            <h3 className="font-display font-black text-lg md:text-2xl text-white tracking-widest leading-none drop-shadow-lg uppercase">
              {favoriteTeam.starPlayer.name}
            </h3>
            
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 select-none text-center">
              <div>
                <p className="font-mono font-black text-primary text-base">{favoriteTeam.starPlayer.goals}</p>
                <p className="font-headline text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Goals</p>
              </div>
              <div className="border-x border-white/10">
                <p className="font-mono font-black text-primary text-base">{favoriteTeam.starPlayer.assists}</p>
                <p className="font-headline text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Assists</p>
              </div>
              <div>
                <p className="font-mono font-black text-primary text-base">{favoriteTeam.starPlayer.rating}</p>
                <p className="font-headline text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team efficiency indicators */}
        <div className="glass-panel rounded-xl p-5 flex flex-col justify-between gap-5 border border-white/5">
          <div className="flex items-center justify-between select-none">
            <h3 className="font-display font-black text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
              <Star className="w-4 h-4 text-secondary-container fill-secondary-container" />
              Team Efficiency
            </h3>
            <span className="text-[10px] text-primary font-mono tracking-widest font-semibold uppercase">Qatar matches stats</span>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center select-none text-xs">
            {/* Possession */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-on-surface font-headline uppercase font-black text-[10px] tracking-wide">POSSESSION</span>
                <span className="font-mono text-primary font-black">{favoriteTeam.stats.possession}%</span>
              </div>
              <div className="h-2 bg-[#121414] rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${favoriteTeam.stats.possession}%` }} />
              </div>
            </div>

            {/* Pass accuracy */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-on-surface font-headline uppercase font-black text-[10px] tracking-wide">PASS ACCURACY</span>
                <span className="font-mono text-primary font-black">{favoriteTeam.stats.passAccuracy}%</span>
              </div>
              <div className="h-2 bg-[#121414] rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${favoriteTeam.stats.passAccuracy}%` }} />
              </div>
            </div>

            {/* Shots on target */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-on-surface font-headline uppercase font-black text-[10px] tracking-wide">SHOTS ON TARGET</span>
                <span className="font-mono text-primary font-black">{favoriteTeam.stats.shotsOnTargetPerMatch} / Match</span>
              </div>
              <div className="h-2 bg-[#121414] rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${(favoriteTeam.stats.shotsOnTargetPerMatch / 15) * 100}%` }} />
              </div>
            </div>
          </div>

          <button className="w-full glossy-primary text-black font-headline font-heavy text-[11px] uppercase tracking-wider py-2.5 rounded-lg font-bold shadow-md cursor-not-allowed select-none">
            Full Squad Stats
          </button>
        </div>
      </section>

      {/* Dynamic News Feed list */}
      <section className="space-y-4">
        <h3 className="font-display font-black text-base text-white uppercase tracking-wider">Spotlight News</h3>
        
        <div className="flex overflow-x-auto gap-4 pb-2 no-scrollbar -mx-container-padding px-container-padding">
          {filteredStories.map(story => (
            <div 
              key={story.id}
              onClick={() => onSelectStory(story)}
              className="min-w-[280px] w-[280px] flex flex-col gap-2 p-2 bg-surface-container rounded-xl border border-white/5 hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="h-40 rounded-lg overflow-hidden relative select-none">
                <img src={story.imageUrl} alt="News Banner" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute bottom-2 right-2 bg-[#121414]/90 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-white tracking-widest font-bold">
                  {story.readTime}
                </span>
              </div>
              <div className="space-y-1 text-left px-1">
                <span className="text-[10px] font-headline font-bold text-primary-fixed-dim uppercase tracking-wider">
                  {story.category}
                </span>
                <h4 className="font-sans font-bold text-sm leading-snug text-white group-hover:text-primary transition-colors line-clamp-1">
                  {story.title}
                </h4>
                <p className="text-[10px] text-on-surface-variant/80 line-clamp-2 leading-relaxed">
                  {story.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Media Gallery grid */}
      <section className="space-y-4">
        <h3 className="font-display font-black text-base text-white uppercase tracking-wider">Albiceleste Photo Gallery</h3>
        
        <div className="grid grid-cols-3 gap-2 select-none">
          <div className="col-span-2 row-span-2 aspect-square rounded-xl overflow-hidden relative group">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAp1iTXuc9dLmE1Kx470LI3x1DOVXOx3qceRd0cra7Srx69OjooAhxAlNssDKjrgV1DNFJAznhXm6uCokqpXPI0fqTtmLn_ZIvg0YEyUMSRrmHwi7esFweu7SprHqivrBUpYdX3ytIgWoqT8nPscXbxAPt2qphslBK4QY4JBWsyKMbUAdc3rhhQ4xBkToypdeSB5Dk57Jqz_aS4lspeeOfjkEKOWCsaNC0OrgaTD6rE_qBMWCPRFe0Se-dZCoQtuksvpjbAMJ9D_1Q" 
              alt="Confetti lifting trophy" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <PlayCircle className="w-10 h-10 text-white drop-shadow-xl" />
            </div>
          </div>

          <div className="aspect-square rounded-xl overflow-hidden border border-white/5">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqfgxODkTwd5LJlp_SeOPPpck8tNsUYCl9xd3quDMtztZh807yPh6261L3aNBcV-1xk71134QYIWXT9P6j3Y2FMhyFZkeh9b9pKJg386AwUCxT49ckaSsYH13AtnqmstwT7ueSBfr1WSFHSOlF20f166lvA4vj4Swm8inGicg2aoWCPMnM1Nr1SSliCmkPjhQ-s3H1_iYBZ_-pM9wWr56fum-H1RvYYgK4YPmn4my0I-p5968lJrQuwiZuu000UrqxGsMkl_cqUZs" 
              alt="Painted face fan" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="aspect-square rounded-xl overflow-hidden border border-white/5">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOsaDeT6aKSzai8wMXlbSKhfrCTrXWsgcQhBxlR2M39PhCStotw3SDpDfAYQuX-vn6_vhI6Xaxp-3Bpm_Xe-4C-TdO94pWaJcuoYdzAnCwsrYMdII2W46t0NwGJqs9B2ISIv_grZcYvdmbZpIIlSsEB6hweWQCez9J_4maUdQH2GkmGqvLuxbIVeMWbVkoAzs0eLFM-rBlIBJCnjd-i_vue50iwinAH1hTFb625GxKTZ2to5hqtYdbDTcuJi1-uXNIqMOmrnQBnvo" 
              alt="Soccer net ball strike" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="col-span-3 h-32 rounded-xl overflow-hidden relative border border-white/5">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOdSu5-RwmptQpp26c1l_vumYDwzBf_ROyyrgIK4odwJGQ0fsl9470D2k_yiq-Vbgkudqkr2E9mNAU0gcw5DatjvnLTvzlE19EQULV0i1AuIIUBp39wk28Km0SKBnSpgRx1fRUtX_BUlJHZCwYhJ0D1ISTLMGKprrnXXG-x3z6Q-g7AG4M6hKJyDarw_FRWukCUDIqMtVWnw9TqZbcf7zvjTykEo0Ze9UghFwES_Fr3hPQjcCpW_r7HBbEwJ5jlCrS_AzpQkvKL6k" 
              alt="Patriotic Andes banner overlay" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35 flex items-center justify-center p-4">
              <h5 className="font-display font-black text-sm md:text-xl text-white tracking-widest text-center select-none uppercase">
                nuestra pasión
              </h5>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
