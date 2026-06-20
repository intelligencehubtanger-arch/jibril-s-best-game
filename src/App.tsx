/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Scroll, 
  Flame, 
  Zap, 
  Sparkles, 
  BookOpen, 
  Compass, 
  User, 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  RotateCcw,
  Sword,
  BookMarked,
  Layout,
  Trophy,
  History,
  Activity
} from 'lucide-react';
import { CHARACTERS_DATA, STORY_NODES, BATTLES_DATA } from './data/storyArcs';
import { CharacterId, GameState } from './types';
import ThreeBattleArena from './components/ThreeBattleArena';

export default function App() {
  // Core game states
  const [gameState, setGameState] = useState<GameState>({
    selectedCharacter: null,
    currentStoryNodeId: 'start',
    unlockedCharacters: ['naruto', 'sasuke', 'sakura', 'kakashi', 'gaara', 'itachi', 'rocklee', 'hinata'],
    xp: 0,
    level: 1,
    ninjutsuBonus: 0,
    completedBattles: [],
    activeBattleConfig: null,
    soundEnabled: true
  });

  const [activeTab, setActiveTab] = useState<'narrative' | 'biography'>('narrative');
  const [showIntro, setShowIntro] = useState(true);
  const [levelUpAlert, setLevelUpAlert] = useState(false);

  // Helper arrays for decorative rendering
  const activeCharData = gameState.selectedCharacter ? CHARACTERS_DATA[gameState.selectedCharacter] : null;
  const activeStoryNodes = gameState.selectedCharacter ? STORY_NODES[gameState.selectedCharacter] : null;
  const currentStoryNode = activeStoryNodes && activeStoryNodes[gameState.currentStoryNodeId] 
    ? activeStoryNodes[gameState.currentStoryNodeId] 
    : null;

  // Calculate dynamic Level title based on current XP
  const getShinobiRankMat = (lvl: number) => {
    if (lvl >= 8) return { rank: 'S-Class Rogue / Shadow Master', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' };
    if (lvl >= 6) return { rank: 'Special Jonin Specialist', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' };
    if (lvl >= 4) return { rank: 'Chunin Team Commander', color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' };
    if (lvl >= 2) return { rank: 'Genin Rogue Rookie', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' };
    return { rank: 'Academy Shinobi Student', color: 'text-slate-400 border-slate-700 bg-slate-900/40' };
  };

  const currentRankInfo = getShinobiRankMat(gameState.level);

  // Experience level up calculator
  const addPlayerXP = (amount: number) => {
    setGameState(prev => {
      const totalXp = prev.xp + amount;
      const nextLevel = Math.floor(totalXp / 150) + 1;
      const leveledUp = nextLevel > prev.level;
      
      if (leveledUp) {
        setLevelUpAlert(true);
      }

      return {
        ...prev,
        xp: totalXp,
        level: nextLevel
      };
    });
  };

  // Choice selection controller
  const handleChoiceSelect = (choice: {
    text: string;
    nextId: string | null;
    chakraMod?: number;
    xpMod?: number;
    unlocksBattle?: boolean;
  }) => {
    // Apply rewards / modifiers if specified
    if (choice.xpMod) {
      addPlayerXP(choice.xpMod);
    }
    if (choice.chakraMod && gameState.selectedCharacter) {
      setGameState(prev => ({
        ...prev,
        ninjutsuBonus: Math.max(0, prev.ninjutsuBonus + (choice.chakraMod || 0))
      }));
    }

    // Determine path
    if (choice.unlocksBattle && currentStoryNode?.battleId) {
      const battleCfg = BATTLES_DATA[currentStoryNode.battleId];
      if (battleCfg) {
        setGameState(prev => ({
          ...prev,
          activeBattleConfig: battleCfg
        }));
        return;
      }
    }

    if (choice.nextId) {
      setGameState(prev => ({
        ...prev,
        currentStoryNodeId: choice.nextId as string
      }));
    } else {
      // Reached finale node or reset node
      setGameState(prev => ({
        ...prev,
        selectedCharacter: null,
        currentStoryNodeId: 'start'
      }));
    }
  };

  // Battle outcomes hooks
  const handleBattleVictory = (xpEarned: number, ninjutsuBonus: number) => {
    if (!gameState.activeBattleConfig) return;
    const completedNode = gameState.activeBattleConfig.unlocksStoryNodeId;
    const battleId = gameState.activeBattleConfig.id;

    addPlayerXP(xpEarned);
    
    setGameState(prev => ({
      ...prev,
      ninjutsuBonus: prev.ninjutsuBonus + ninjutsuBonus,
      completedBattles: [...prev.completedBattles, battleId],
      currentStoryNodeId: completedNode,
      activeBattleConfig: null
    }));
  };

  const handleBattleDefeat = () => {
    // Handled with interactive UI retry inside the arena directly or exit safely
  };

  const handleBattleExit = () => {
    setGameState(prev => ({
      ...prev,
      activeBattleConfig: null
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-900 overflow-x-hidden">
      
      {/* GLOWING AMBIENT BACKGROUND ELEMENTS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-700/10 rounded-full blur-3xl pointer-events-none" />

      {/* DYNAMIC LEVEL UP ALERT MODAL PANEL */}
      {levelUpAlert && (
        <div className="fixed inset-0 bg-slate-950/90 z-50 flex flex-col justify-center items-center p-6 animate-fade-in backdrop-blur-md">
          <div className="bg-slate-900 border-2 border-yellow-500/80 p-8 rounded-2xl max-w-sm text-center shadow-2xl transform scale-100 transition-all">
            <div className="w-16 h-16 bg-yellow-500/20 text-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Sparkles className="w-10 h-10" />
            </div>
            <p className="text-[10px] font-mono tracking-widest text-yellow-500 uppercase font-bold">Ninjutsu Breakthrough</p>
            <h3 className="text-2xl font-extrabold text-white mt-1 uppercase">SHINOBI LEVEL UP!</h3>
            <p className="text-slate-400 text-xs mt-3 leading-relaxed">
              Your elemental chakra control has surpassed past boundaries. You are now recognized as:
            </p>
            <div className="mt-3 px-4 py-2 bg-slate-950 rounded-lg border border-slate-800 text-yellow-400 text-xs font-bold font-mono">
              LEVEL {gameState.level} / {getShinobiRankMat(gameState.level).rank}
            </div>
            <button
              onClick={() => setLevelUpAlert(false)}
              className="mt-6 w-full py-2 bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold rounded-lg text-xs tracking-wider uppercase transition-all shadow-md shadow-yellow-500/20"
            >
              Master New Jutsu Power
            </button>
          </div>
        </div>
      )}

      {/* 1. WELCOME CINEMATIC INTRO SCREEN */}
      {showIntro ? (
        <div id="intro-screen" className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 max-w-4xl mx-auto animate-fade-in">
          
          {/* Glowing Emblem */}
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-orange-500/35 rounded-full filter blur-xl animate-pulse" />
            <div className="relative w-20 h-20 bg-gradient-to-tr from-orange-500 to-amber-600 rounded-2xl p-4 flex items-center justify-center shadow-xl border border-orange-400/30">
              <Scroll className="w-11 h-11 text-slate-950 animate-bounce" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-orange-400 via-amber-300 to-red-500 bg-clip-text text-transparent uppercase font-sans">
            Naruto: Shinobi Chronicles 3D
          </h1>
          <p className="text-slate-400 text-sm md:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Experience the legends, trials, and epic battles of Konoha. Select your favorite ninja, embark on key story chapters, and complete their story from their unique point of view in full real-time 3D tactical combat using authentic chakra abilities!
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <button
              onClick={() => setShowIntro(false)}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 rounded-xl text-slate-950 font-extrabold text-sm uppercase shadow-xl shadow-orange-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0 text-center"
            >
              Enter the Shinobi Realm
            </button>
            <a
              href="https://ai.studio/build"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-300 border border-slate-800 hover:border-slate-700 text-xs font-mono tracking-wide uppercase transition-all"
            >
              AI Studio Workspace Source
            </a>
          </div>

          <p className="text-[10px] text-slate-500 font-mono mt-8 uppercase tracking-widest">
            Developed in high fidelity 3D with procedural three.js modules
          </p>
        </div>
      ) : (
        <>
          {/* HEADER NAV */}
          <header className="sticky top-0 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 py-3.5 px-6 flex justify-between items-center z-30 select-none">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-tr from-orange-500 to-amber-600 rounded-lg flex items-center justify-center shadow">
                <Scroll className="w-4 h-4 text-slate-950" />
              </div>
              <div>
                <h2 className="text-sm font-black tracking-wider uppercase bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">SHINOBI CHRONICLES 3D</h2>
                <p className="text-[9px] text-orange-500 font-mono font-bold tracking-widest uppercase">POV Adventure Mode</p>
              </div>
            </div>

            {/* LEVEL STATUS INDICATOR CARD */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className={`text-[9px] px-2 py-0.5 rounded-full border ${currentRankInfo.color} font-mono font-bold uppercase tracking-wider`}>
                  {currentRankInfo.rank}
                </span>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">Exp Pro: {gameState.xp} / {(gameState.level) * 150} XP</p>
              </div>

              <div className="h-10 px-3 bg-slate-900 rounded-lg border border-slate-800 flex items-center gap-2">
                <div className="text-right">
                  <p className="text-[9px] text-slate-500 font-mono">CORE</p>
                  <p className="text-xs font-bold text-slate-200">LVL {gameState.level}</p>
                </div>
                <div className="w-12 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${Math.min(100, (gameState.xp / (gameState.level * 150)) * 100)}%` }} />
                </div>
              </div>
            </div>
          </header>

          {/* MAIN GAME CONTAINER */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-start z-10" id="main-game-layout">
            
            {/* 2. CHOOSE CHARACTER SEGMENT */}
            {gameState.selectedCharacter === null ? (
              <div id="character-selector-room" className="space-y-6">
                
                <div className="text-center max-w-2xl mx-auto space-y-2 py-4">
                  <span className="text-[10px] px-2.5 py-1 bg-orange-950/60 border border-orange-850 text-orange-400 font-mono font-bold uppercase rounded-full tracking-widest">
                    Step 1: Soul Incarnation
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight uppercase">Select Your Shinobi Destiny</h3>
                  <p className="text-slate-400 text-xs md:text-sm">
                    Each character harbors a unique narrative timeline, distinct POV dialogues, elemental jutsu rosters, and personalized 3D levels. Choose whom you want to incarnate:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {gameState.unlockedCharacters.map((charId) => {
                    const char = CHARACTERS_DATA[charId];
                    const selected = false; // Hover state representation

                    return (
                      <div
                        key={charId}
                        id={`card-${charId}`}
                        onClick={() => {
                          setGameState(prev => ({
                            ...prev,
                            selectedCharacter: charId,
                            currentStoryNodeId: 'start'
                          }));
                        }}
                        className={`group relative rounded-xl overflow-hidden border bg-slate-900/60 hover:bg-slate-900/95 transition-all duration-300 hover:shadow-xl hover:shadow-orange-950/10 hover:-translate-y-1 p-5 cursor-pointer flex flex-col justify-between h-[370px] ${
                          charId === 'naruto' 
                            ? 'border-orange-500/20 hover:border-orange-500/60 shadow-orange-950/5' 
                            : charId === 'sasuke' 
                              ? 'border-indigo-500/20 hover:border-indigo-500/60 shadow-indigo-950/5' 
                              : charId === 'sakura' 
                                ? 'border-pink-500/20 hover:border-pink-500/60 shadow-pink-950/5' 
                                : charId === 'kakashi' 
                                  ? 'border-slate-500/20 hover:border-slate-500/60 shadow-slate-950/5' 
                                  : charId === 'itachi'
                                    ? 'border-red-500/20 hover:border-red-500/60 shadow-red-950/5'
                                    : charId === 'rocklee'
                                      ? 'border-emerald-500/20 hover:border-emerald-500/60 shadow-emerald-950/5'
                                      : charId === 'hinata'
                                        ? 'border-violet-500/20 hover:border-violet-500/60 shadow-violet-950/5'
                                        : 'border-amber-500/20 hover:border-amber-500/60 shadow-amber-950/5'
                        }`}
                      >
                        {/* Dynamic Aura Gradient card top */}
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 group-hover:opacity-15 blur-2xl transition-opacity rounded-full ${char.avatarGradient}`} />

                        {/* Top info */}
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase truncate max-w-[120px]">
                              {char.clan}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 bg-slate-950 text-slate-300 border border-slate-800 rounded uppercase font-mono font-bold">
                              {char.element.split(' ')[0]}
                            </span>
                          </div>
                          <h4 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors uppercase leading-none mt-1">
                            {char.name}
                          </h4>
                          <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-1">
                            {char.title}
                          </p>
                          <p className="text-slate-400 text-xs mt-3 leading-relaxed line-clamp-4">
                            {char.description}
                          </p>
                        </div>

                        {/* Attribute progress meters */}
                        <div className="space-y-1.5 border-t border-slate-800/80 pt-3 mt-4">
                          {/* Ninjutsu */}
                          <div>
                            <div className="flex justify-between text-[9px] font-mono text-slate-400">
                              <span>Ninjutsu</span>
                              <span className="text-slate-200">{char.stats.ninjutsu}</span>
                            </div>
                            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                              <div className="h-full bg-orange-500" style={{ width: `${char.stats.ninjutsu}%` }} />
                            </div>
                          </div>
                          {/* Speed */}
                          <div>
                            <div className="flex justify-between text-[9px] font-mono text-slate-400">
                              <span>Speed</span>
                              <span className="text-slate-200">{char.stats.speed}</span>
                            </div>
                            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                              <div className="h-full bg-cyan-400" style={{ width: `${char.stats.speed}%` }} />
                            </div>
                          </div>
                        </div>

                        {/* Incarnate button on hover */}
                        <div className="mt-4 pt-2">
                          <button className="w-full py-2 group-hover:bg-slate-100 bg-slate-800/80 text-xs text-slate-300 group-hover:text-slate-950 font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-1">
                            Incarnate <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>

                {/* Legacy guide section */}
                <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto">
                  <div className="p-3 bg-slate-950 text-orange-400 rounded-lg border border-slate-800">
                    <Activity className="w-7 h-7" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">How to Play Narrative POV Chronicles</h5>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                      Each character's timeline includes multiple interactive visual novel elements and action battles. Your strategic choices will provide temporary modifiers to your status and trigger custom battles. Once in combat, navigate the real-time grid to defeat boss rivals and progress!
                    </p>
                  </div>
                </div>

              </div>
            ) : (
              /* 3. POV STORY LINE / NARRATIVE / 3D BATTLE ARENA AREA */
              <div id="active-chronicle-theater" className="space-y-6">
                
                {/* BACK TO CHAR SECTOR ROW */}
                <div className="flex justify-between items-center bg-slate-900/40 p-3 rounded-xl border border-slate-900">
                  <button
                    onClick={() => {
                      setGameState(prev => ({
                        ...prev,
                        selectedCharacter: null,
                        currentStoryNodeId: 'start'
                      }));
                    }}
                    className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 hover:text-white rounded-lg border border-slate-700 hover:border-slate-600 font-bold uppercase transition flex items-center gap-1.5"
                  >
                    ← Alter Destiny
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <p className="text-xs text-slate-300 font-mono">
                      Active Avatar: <span className="text-white font-bold uppercase">{activeCharData?.name} ({activeCharData?.clan})</span>
                    </p>
                  </div>
                </div>

                {/* DOUBLE SCREEN SPLIT VIEW IF THERE IS NO ACTIVE BATTLE OR ACTIVE ARENA VIEW */}
                {!gameState.activeBattleConfig ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* LEFT STORY ENGINE PANEL - 8 columns */}
                    <div className="lg:col-span-8 space-y-4">
                      
                      {/* STORY BOOK NODE */}
                      <div className="bg-slate-900/80 border border-slate-850 p-6 rounded-2xl shadow-xl flex flex-col justify-between min-h-[380px]">
                        
                        {/* Title & Metadata */}
                        <div>
                          <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                            <div className="flex items-center gap-2">
                              <BookMarked className="w-4 h-4 text-orange-500" />
                              <span className="text-[10px] text-orange-500 font-bold font-mono tracking-widest uppercase">
                                CHAPTER {currentStoryNode?.chapterNumber} 
                              </span>
                            </div>
                            <span className="px-2.5 py-0.5 bg-slate-950 text-slate-400 border border-slate-800 text-[10px] font-mono rounded">
                              NODE: {gameState.currentStoryNodeId.toUpperCase()}
                            </span>
                          </div>

                          <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">
                            {currentStoryNode?.title}
                          </h3>

                          {/* SCENARIO TEXT */}
                          <p className="text-slate-300 text-xs md:text-sm mt-4 leading-relaxed font-sans bg-slate-950/40 p-4 rounded-xl border border-slate-900 italic">
                            "{currentStoryNode?.narrativeText}"
                          </p>

                          {/* INTERACTIVE NPC CONVERSATION DIALOG */}
                          {currentStoryNode?.npcDialogue && (
                            <div className="mt-5 border-l-4 border-amber-500 bg-amber-500/5 p-4 rounded-r-lg">
                              <div className="flex items-center gap-1.5 mb-1">
                                <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                                  {currentStoryNode.npcName}
                                </span>
                                <span className="text-[9px] text-slate-500 uppercase font-mono">(Sensei Dialogue)</span>
                              </div>
                              <p className="text-xs text-slate-200 leading-relaxed font-serif italic">
                                "{currentStoryNode.npcDialogue}"
                              </p>
                            </div>
                          )}
                        </div>

                        {/* DECISION SELECTIONS DOCK */}
                        <div className="mt-8 pt-4 border-t border-slate-850 space-y-2.5">
                          <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider flex items-center gap-1">
                            <Layout className="w-3.5 h-3.5 text-orange-500" /> Choose your action path:
                          </p>

                          <div className="grid grid-cols-1 gap-2">
                            {currentStoryNode?.choices.map((choice, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleChoiceSelect(choice)}
                                className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs flex justify-between items-start text-slate-300 hover:text-white bg-slate-950/60 hover:bg-slate-950 active:scale-[0.99] group-hover:border-slate-700 font-sans ${
                                  choice.unlocksBattle 
                                    ? 'border-red-900/50 hover:border-red-600/60 hover:bg-red-950/10' 
                                    : 'border-slate-850 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex items-start gap-2 max-w-[80%]">
                                  <span className="font-mono text-slate-600 font-bold mt-0.5">{idx + 1}.</span>
                                  <div>
                                    <p className="font-medium text-slate-200 group-hover:text-white">{choice.text}</p>
                                    
                                    {/* Unlocks indicator */}
                                    {choice.unlocksBattle && (
                                      <p className="text-[9px] text-red-400 font-mono font-bold uppercase mt-1 flex items-center gap-1">
                                        <Sword className="w-3 h-3 text-red-500 animate-pulse" /> TRIGGERS REAL-TIME 3D BATTLE CHALLENGE
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {/* Micro stat modifiers indicators */}
                                <div className="text-right flex flex-col items-end gap-1 font-mono text-[9px]">
                                  {choice.xpMod && (
                                    <span className="text-emerald-400 font-bold">+{choice.xpMod} XP</span>
                                  )}
                                  {choice.chakraMod && (
                                    <span className={choice.chakraMod > 0 ? 'text-sky-400' : 'text-rose-400'}>
                                      {choice.chakraMod > 0 ? `+${choice.chakraMod}` : choice.chakraMod} Chakra
                                    </span>
                                  )}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>

                    {/* RIGHT BIOGRAPHY & JUTSU LOG PANEL - 4 columns */}
                    <div className="lg:col-span-4 space-y-4">
                      
                      {/* Character Bio tab selection widget */}
                      <div className="bg-slate-900 border border-slate-850 rounded-xl overflow-hidden shadow-md">
                        <div className="flex border-b border-slate-800 text-xs font-mono">
                          <button
                            onClick={() => setActiveTab('narrative')}
                            className={`flex-1 py-3 text-center uppercase tracking-wider font-bold transition-all ${
                              activeTab === 'narrative' 
                                ? 'bg-slate-950 text-orange-400 border-b-2 border-orange-500' 
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Jutsu Specs
                          </button>
                          <button
                            onClick={() => setActiveTab('biography')}
                            className={`flex-1 py-3 text-center uppercase tracking-wider font-bold transition-all ${
                              activeTab === 'biography' 
                                ? 'bg-slate-950 text-orange-400 border-b-2 border-orange-500' 
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Lore Timeline
                          </button>
                        </div>

                        {/* TAB CONTENTS */}
                        <div className="p-4 space-y-4 min-h-[300px]">
                          
                          {activeTab === 'narrative' ? (
                            <div className="space-y-4">
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">ACTIVE COMBO ROTATIONS</span>
                              
                              {/* Signature Jutsu info block */}
                              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                                <div className="flex justify-between items-center mb-1">
                                  <p className="text-xs font-bold text-white uppercase flex items-center gap-1">
                                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                                    {activeCharData?.signatureJutsu.name}
                                  </p>
                                  <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-[10px] text-sky-400 rounded font-mono font-bold">
                                    {activeCharData?.signatureJutsu.chakraCost} Chakra
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                  {activeCharData?.signatureJutsu.description}
                                </p>
                              </div>

                              {/* Ultimate Jutsu info block */}
                              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                                <div className="flex justify-between items-center mb-1">
                                  <p className="text-xs font-bold text-yellow-400 uppercase flex items-center gap-1 animate-pulse">
                                    <Zap className="w-3.5 h-3.5 text-yellow-500" />
                                    {activeCharData?.ultimateJutsu.name}
                                  </p>
                                  <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-[10px] text-yellow-500 rounded font-mono font-bold">
                                    {activeCharData?.ultimateJutsu.chakraCost} Chakra
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                  {activeCharData?.ultimateJutsu.description}
                                </p>
                              </div>

                              {/* Stats summary panel */}
                              <div className="pt-2">
                                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mb-2">POV COMBAT METRICS</p>
                                <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg space-y-2">
                                  <div className="flex justify-between text-xs font-mono">
                                    <span className="text-slate-4s00">Ninjutsu Prowess</span>
                                    <span className="text-white font-bold">{activeCharData?.stats.ninjutsu}</span>
                                  </div>
                                  <div className="flex justify-between text-xs font-mono">
                                    <span className="text-slate-400">Taijutsu Stamina</span>
                                    <span className="text-white font-bold">{activeCharData?.stats.taijutsu}</span>
                                  </div>
                                  <div className="flex justify-between text-xs font-mono">
                                    <span className="text-slate-400">Tactical Speed</span>
                                    <span className="text-white font-bold">{activeCharData?.stats.speed}</span>
                                  </div>
                                </div>
                              </div>

                            </div>
                          ) : (
                            <div className="space-y-3 font-sans">
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">NINJA CHRONICLE BIOGRAPHY</span>
                              <p className="text-slate-300 text-xs leading-relaxed italic border-l-2 border-slate-800 pl-3 py-1 bg-slate-950/20">
                                "{activeCharData?.history}"
                              </p>
                              
                              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2 mt-2 text-xs">
                                <p className="text-slate-400"><strong className="text-slate-300">Affiliation:</strong> Hidden Leaf Village</p>
                                <p className="text-slate-400"><strong className="text-slate-300">Clan Heritage:</strong> {activeCharData?.clan}</p>
                                <p className="text-slate-400"><strong className="text-slate-300">Chakra Element:</strong> {activeCharData?.element}</p>
                              </div>
                            </div>
                          )}

                        </div>

                        {/* Footer decorative insignia */}
                        <div className="bg-slate-950/60 transition p-3 text-[10px] uppercase font-mono text-center border-t border-slate-800 text-slate-500">
                          Naruto: Chrono Shinobi 3D POV Build
                        </div>
                      </div>

                    </div>

                  </div>
                ) : (
                  /* RENDERING FULL INTERACTIVE 3D THREE-JS ARENA SCREEN */
                  <div className="animate-scale-up" id="tactical-combat-active-theater">
                    
                    {/* Header bar overlay containing challenge information */}
                    <div className="mb-4 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 flex justify-between items-center">
                      <div>
                        <p className="text-[9px] text-amber-500 font-mono font-bold tracking-widest uppercase">ENCOUNTERING BOSS CHALLENGE</p>
                        <h4 className="text-sm font-bold text-white uppercase">{gameState.activeBattleConfig.title}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs bg-red-950/80 border border-red-800 text-red-400 font-bold px-2.5 py-1 rounded-md uppercase font-mono tracking-wider animate-pulse">
                          Active Arena
                        </span>
                      </div>
                    </div>

                    {/* RENDER THE THREEJS CANVAS COMPONENT */}
                    {activeCharData && (
                      <ThreeBattleArena
                        character={activeCharData}
                        config={gameState.activeBattleConfig}
                        onVictory={handleBattleVictory}
                        onDefeat={handleBattleDefeat}
                        onExit={handleBattleExit}
                      />
                    )}

                  </div>
                )}

              </div>
            )}

          </main>
        </>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-4 px-6 text-center text-[10px] text-slate-500 font-mono mt-auto select-none">
        <p>A beautiful procedural 3D visual-novel simulation & fight engine inspired by Masashi Kishimoto's Naruto series.</p>
        <p className="text-[9px] text-slate-600 mt-1 uppercase">Crafted using React, Three.js, Tailwind CSS, & Lucide Icons</p>
      </footer>

    </div>
  );
}
