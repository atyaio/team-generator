export type GameMode = 'lol' | 'other';
export type LoLRole = 'Mid' | 'Top' | 'ADC' | 'Jungle' | 'Support';

export interface Player {
  id: string;
  name: string;
  role?: LoLRole;
}

export interface Team {
  id: number;
  players: Player[];
}

export interface AvoidPair {
  id: string;
  player1: string;
  player2: string;
}

// Laning priority: Mid > Top > ADC > Jungle > Support
export const LOL_ROLES_PRIORITY: LoLRole[] = ['Mid', 'Top', 'ADC', 'Jungle', 'Support'];

export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function isValidDistribution(teams: Team[], avoidPairs: AvoidPair[]): boolean {
  for (const team of teams) {
    const playerNames = team.players.map(p => p.name);
    for (const pair of avoidPairs) {
      if (playerNames.includes(pair.player1) && playerNames.includes(pair.player2)) {
        return false;
      }
    }
  }
  return true;
}

export function generateTeams(
  names: string[],
  numTeams: number,
  mode: GameMode,
  avoidPairs: AvoidPair[] = []
): Team[] {
  let teams: Team[] = [];
  let attempts = 0;
  const maxAttempts = 200;

  while (attempts < maxAttempts) {
    attempts++;
    const shuffledNames = shuffleArray(names);
    const tempTeams: Team[] = Array.from({ length: numTeams }, (_, i) => ({
      id: i + 1,
      players: [],
    }));

    // Distribute players evenly across teams
    shuffledNames.forEach((name, index) => {
      const teamIndex = index % numTeams;
      tempTeams[teamIndex].players.push({
        id: crypto.randomUUID(),
        name,
      });
    });

    if (isValidDistribution(tempTeams, avoidPairs)) {
      teams = tempTeams;
      break;
    }
    
    // Fallback if we can't find a valid distribution after max attempts
    if (attempts === maxAttempts) {
      teams = tempTeams;
    }
  }

  if (mode === 'lol') {
    // Assign roles based on priority for each team
    teams.forEach(team => {
      const playersInTeam = team.players.length;
      // Get priority roles for the number of players in this specific team
      const availableRoles = LOL_ROLES_PRIORITY.slice(0, Math.min(playersInTeam, LOL_ROLES_PRIORITY.length));
      
      // Shuffle roles so same player doesn't always get highest priority role if names are static
      const shuffledRoles = shuffleArray(availableRoles);
      
      team.players.forEach((player, index) => {
        if (index < shuffledRoles.length) {
          player.role = shuffledRoles[index];
        } else {
          // If more than 5 players per team (unlikely but possible), assign random roles or none
          player.role = undefined;
        }
      });

      // Sort by priority for display
      team.players.sort((a, b) => {
        if (!a.role) return 1;
        if (!b.role) return -1;
        return LOL_ROLES_PRIORITY.indexOf(a.role) - LOL_ROLES_PRIORITY.indexOf(b.role);
      });
    });
  }

  return teams;
}
