/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CharacterId = 'naruto' | 'sasuke' | 'sakura' | 'kakashi' | 'gaara' | 'itachi' | 'rocklee' | 'hinata';

export interface CharacterStats {
  ninjutsu: number; // 1-100
  taijutsu: number; // 1-100
  genjutsu: number; // 1-100
  chakra: number; // 1-100
  speed: number; // 1-100
}

export interface CharacterInfo {
  id: CharacterId;
  name: string;
  fullName: string;
  title: string;
  clan: string;
  element: string;
  signatureJutsu: {
    name: string;
    description: string;
    cooldown: number;
    chakraCost: number;
    color: string;
  };
  ultimateJutsu: {
    name: string;
    description: string;
    cooldown: number;
    chakraCost: number;
    color: string;
  };
  avatarGradient: string;
  avatarColor: string;
  description: string;
  history: string;
  stats: CharacterStats;
}

export interface StoryNode {
  id: string;
  title: string;
  chapterNumber: number;
  npcName: string;
  npcDialogue: string;
  narrativeText: string;
  choices: {
    text: string;
    nextId: string | null;
    chakraMod?: number;
    xpMod?: number;
    unlocksBattle?: boolean;
  }[];
  battleId?: string;
}

export interface BattleConfig {
  id: string;
  title: string;
  enemyName: string;
  enemyType: 'rebel' | 'rival' | 'boss_orochimaru' | 'boss_gaara' | 'boss_sasuke' | 'beast_shukaku' | 'rogue_ninja';
  enemyHealth: number;
  enemyMaxHealth: number;
  enemyDamage: number;
  enemySpeed: number;
  arenaTheme: 'grass_field' | 'forest_of_death' | 'chunin_stadium' | 'valley_end' | 'desert_ruins';
  winConditionText: string;
  unlocksStoryNodeId: string;
  rewards: {
    xp: number;
    ninjutsuUp: number;
  };
}

export interface GameState {
  selectedCharacter: CharacterId | null;
  currentStoryNodeId: string;
  unlockedCharacters: CharacterId[];
  xp: number;
  level: number;
  ninjutsuBonus: number;
  completedBattles: string[];
  activeBattleConfig: BattleConfig | null;
  soundEnabled: boolean;
}
