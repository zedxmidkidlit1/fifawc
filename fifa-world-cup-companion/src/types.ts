export interface StarPlayer {
  name: string;
  position: string;
  goals: number;
  assists: number;
  rating: number;
  imageUrl: string;
  teamId: string;
}

export interface TeamStats {
  possession: number;
  passAccuracy: number;
  shotsOnTargetPerMatch: number;
}

export interface Team {
  id: string;
  code: string; // e.g. "ARG"
  name: string; // e.g. "Argentina"
  flagUrl: string;
  crestUrl: string;
  points: number;
  group: string; // e.g. "Group C"
  standingsRank: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  history: ('W' | 'D' | 'L')[];
  starPlayer: StarPlayer;
  stats: TeamStats;
}

export interface MatchEvent {
  minute: number;
  type: 'goal' | 'card-yellow' | 'card-red' | 'substitute' | 'var-decision';
  title: string;
  description: string;
  player?: string;
  teamCode: string;
  iconName?: string;
}

export interface MatchStats {
  possessionA: number;
  possessionB: number;
  shotsOnTargetA: number;
  shotsOnTargetB: number;
  cornersA: number;
  cornersB: number;
  foulsA: number;
  foulsB: number;
  savesA: number;
  savesB: number;
  yellowCardsA: number;
  yellowCardsB: number;
}

export interface PlayerStats {
  rating: number;
  goals: number;
  shots: number;
  passes: string;
}

export interface MatchLineup {
  formation: string;
  startingXI: { name: string; number: number; position: string; rating?: number }[];
}

export interface Match {
  id: string;
  teamA: Team;
  teamB: Team;
  scoreA: number;
  scoreB: number;
  status: 'live' | 'upcoming' | 'finished';
  stage: string; // e.g. "Quarter Final" or "Group Stage"
  date: string; // e.g. "10 Dec 2022"
  time: string; // e.g. "16:00" or "20:00"
  duration?: string; // e.g. "102:00"
  minute?: number;
  stadium: string;
  liveViewerCount?: string;
  events?: MatchEvent[];
  stats?: MatchStats;
  lineupA?: MatchLineup;
  lineupB?: MatchLineup;
  chat?: { username: string; message: string; timestamp: string; teamCode?: string }[];
}

export interface MediaItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'replays' | 'goals' | 'var' | 'group' | 'highlights';
  duration: string;
  thumbnailUrl: string;
  opponent?: string;
  views?: string;
  isTrending?: boolean;
  videoUrl?: string; // dummy play path
}

export interface Story {
  id: string;
  title: string;
  summary: string;
  category: 'Match Report' | 'Tech' | 'Fans' | 'Stats' | 'Tactics' | 'Injury Update' | 'Fan Zone';
  readTime: string;
  imageUrl: string;
}
