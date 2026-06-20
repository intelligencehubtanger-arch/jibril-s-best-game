/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CharacterInfo, StoryNode, BattleConfig, CharacterId } from '../types';

export const CHARACTERS_DATA: Record<CharacterId, CharacterInfo> = {
  naruto: {
    id: 'naruto',
    name: 'Naruto',
    fullName: 'Naruto Uzumaki',
    title: 'The Nine-Tails Jinchuriki',
    clan: 'Uzumaki Clan',
    element: 'Wind (Futon)',
    signatureJutsu: {
      name: 'Shadow Clone Jutsu',
      description: 'Summons shadow clones that fight beside you, dealing extra melee damage.',
      cooldown: 5,
      chakraCost: 20,
      color: '#38bdf8'
    },
    ultimateJutsu: {
      name: 'Rasengan',
      description: 'Launches a high-density spiral chakra sphere that deals catastrophic damage to all nearby enemies.',
      cooldown: 12,
      chakraCost: 50,
      color: '#0ea5e9'
    },
    avatarGradient: 'from-orange-500 to-amber-600',
    avatarColor: '#f97316',
    description: 'A loud, energetic hyperactive kid who strives to become the Hokage, respected by everyone in the village.',
    history: 'Inhabited by Kurama, the Nine-Tails Fox, Naruto carried a solitary legacy of rejection. Transforming loneliness into pure willpower, he trains tirelessly under Kakashi and Jiraiya, resolved to defend his friends and forge his own path.',
    stats: {
      ninjutsu: 85,
      taijutsu: 80,
      genjutsu: 10,
      chakra: 100,
      speed: 75
    }
  },
  sasuke: {
    id: 'sasuke',
    name: 'Sasuke',
    fullName: 'Sasuke Uchiha',
    title: 'Last Survivor of the Uchiha',
    clan: 'Uchiha Clan',
    element: 'Lightning & Fire',
    signatureJutsu: {
      name: 'Fire Style: Fireball Jutsu',
      description: 'Hurls massive searing fireball projectiles that scorch enemies and push them back.',
      cooldown: 4,
      chakraCost: 15,
      color: '#ef4444'
    },
    ultimateJutsu: {
      name: 'Chidori (One Thousand Birds)',
      description: 'Champs lightning chakra in his hand, executing an ultra-fast thrust that pierces targets instantly.',
      cooldown: 10,
      chakraCost: 45,
      color: '#a855f7'
    },
    avatarGradient: 'from-slate-800 to-indigo-900',
    avatarColor: '#4f46e5',
    description: 'A cold, silent genius driven by the intense ambition to avenge his fallen clan and awaken the Sharingan.',
    history: 'A prodigy of the elite Uchiha, Sasuke stands as the solitary survivor after his brother Itachi wiped out the clan. Cold, calculated, and sharp, he is drawn to dark powers to attain the absolute strength required for vengeance.',
    stats: {
      ninjutsu: 90,
      taijutsu: 85,
      genjutsu: 70,
      chakra: 75,
      speed: 95
    }
  },
  sakura: {
    id: 'sakura',
    name: 'Sakura',
    fullName: 'Sakura Haruno',
    title: 'Prodigy of Chakra Control',
    clan: 'Haruno',
    element: 'Earth & Water',
    signatureJutsu: {
      name: 'Chakra Enhanced Strike',
      description: 'Focuses chakra into her fist, slamming the ground to unleash radial shockwaves.',
      cooldown: 3,
      chakraCost: 10,
      color: '#ec4899'
    },
    ultimateJutsu: {
      name: 'Mitotic Regeneration Slam',
      description: 'Temporarily triggers instant healing while crushing enemies in a catastrophic physical crater.',
      cooldown: 15,
      chakraCost: 55,
      color: '#f43f5e'
    },
    avatarGradient: 'from-pink-400 to-rose-500',
    avatarColor: '#ec4899',
    description: 'A brilliant student with flawless chakra control, rising under Tsunade to become a formidable Medical Ninja.',
    history: 'Though initially struggling behind her gifted teammates Naruto and Sasuke, Sakura refines her intellectual focus. Undertaking rigid discipleship under Tsunade, she breaks her boundaries to master catastrophic physical power.',
    stats: {
      ninjutsu: 50,
      taijutsu: 90,
      genjutsu: 60,
      chakra: 85,
      speed: 70
    }
  },
  kakashi: {
    id: 'kakashi',
    name: 'Kakashi',
    fullName: 'Kakashi Hatake',
    title: 'The Copy Ninja',
    clan: 'Hatake Clan',
    element: 'All Five Elements',
    signatureJutsu: {
      name: 'Earth Style: Mud Wall',
      description: 'Constructs protective visual earthen barricades that absorb incoming projectile strikes.',
      cooldown: 6,
      chakraCost: 20,
      color: '#f59e0b'
    },
    ultimateJutsu: {
      name: 'Lightning Blade (Raikiri)',
      description: 'Channels high-frequency lightning, teleporting Kakashi forward in a flurry of electric cuts.',
      cooldown: 11,
      chakraCost: 50,
      color: '#06b6d4'
    },
    avatarGradient: 'from-zinc-600 to-slate-800',
    avatarColor: '#64748b',
    description: 'The elite elite leader of Team 7, renowned worldwide for copying over a thousand foreign Ninjutsu.',
    history: 'Having survived tragedy in his childhood, Kakashi became an elite ANBU operative. Wearing his slanted Konoha headband over his left eye, he guards his legendary Sharingan and guides the next generation with strict lessons.',
    stats: {
      ninjutsu: 95,
      taijutsu: 88,
      genjutsu: 85,
      chakra: 70,
      speed: 90
    }
  },
  gaara: {
    id: 'gaara',
    name: 'Gaara',
    fullName: 'Gaara of the Sand',
    title: 'Host of the One-Tailed Shukaku',
    clan: 'Kazekage Clan',
    element: 'Sand & Wind',
    signatureJutsu: {
      name: 'Sand Hail',
      description: 'Fires heavy concentrated blocks of sand bullets that seek out nearby enemies.',
      cooldown: 4,
      chakraCost: 15,
      color: '#d97706'
    },
    ultimateJutsu: {
      name: 'Giant Sand Tsunami',
      description: 'Buries the battlefield under a crushing tidal wave of sand, slowing and decimating opponents.',
      cooldown: 12,
      chakraCost: 50,
      color: '#b45309'
    },
    avatarGradient: 'from-amber-700 to-red-800',
    avatarColor: '#b45309',
    description: 'A feared, cold youth from Sunagakure who controls absolute sand structures and carries the Shukaku.',
    history: 'Raised without love as a weapon of Sunagakure, Gaara learned to live only for himself. Surrounded by an absolute shield of self-moving sand, his encounter with Naruto Uzumaki will begin a transformation toward compassion.',
    stats: {
      ninjutsu: 95,
      taijutsu: 50,
      genjutsu: 40,
      chakra: 90,
      speed: 65
    }
  },
  itachi: {
    id: 'itachi',
    name: 'Itachi',
    fullName: 'Itachi Uchiha',
    title: 'Rogue Prodigy of the Sharingan',
    clan: 'Uchiha Clan',
    element: 'Fire & Illusion',
    signatureJutsu: {
      name: 'Phoenix Fire Fireball',
      description: 'Summons a rapid volley of highly active homing fireballs targeting the enemy.',
      cooldown: 4,
      chakraCost: 15,
      color: '#f97316'
    },
    ultimateJutsu: {
      name: 'Tsukuyomi Illusion',
      description: 'Projects a dark sharingan genjutsu space, trapping the enemy in a dark vortex that drains their health instantly.',
      cooldown: 12,
      chakraCost: 45,
      color: '#dc2626'
    },
    avatarGradient: 'from-red-600 to-slate-950',
    avatarColor: '#dc2626',
    description: 'The legendary rogue Uchiha of Akatsuki who mastered the Sharingan at an early age and lives in the shadows, protecting Konoha.',
    history: 'After carrying the heaviest burden of his clan, Itachi entered Akatsuki as a double agent. Holding flawless elegance and terminal sickness, his genjutsu and fire styles define the absolute pinnacle of Uchiha mastery.',
    stats: {
      ninjutsu: 98,
      taijutsu: 85,
      genjutsu: 100,
      chakra: 80,
      speed: 96
    }
  },
  rocklee: {
    id: 'rocklee',
    name: 'Rock Lee',
    fullName: 'Rock Lee',
    title: 'Beautiful Green Beast of Leaf',
    clan: 'Lee Clan',
    element: 'Pure Taijutsu',
    signatureJutsu: {
      name: 'Leaf Hurricane',
      description: 'Launches a rapid flying sweep kicking strike that deals direct physical force, pushing enemies back.',
      cooldown: 3,
      chakraCost: 10,
      color: '#10b981'
    },
    ultimateJutsu: {
      name: 'Eight Gates Released: Hidden Lotus',
      description: 'Releases inner limits, generating a vibrant jade emerald force storm that crushes opponent health instantly!',
      cooldown: 10,
      chakraCost: 35,
      color: '#059669'
    },
    avatarGradient: 'from-emerald-600 to-green-950',
    avatarColor: '#10b981',
    description: 'An extremely passionate ninja with zero talent for ninjutsu or genjutsu, who trains endlessly to master Taijutsu.',
    history: 'Lacking standard chakra reserves for ninjutsu, Lee dedicates his life to physical limits. Inspired by Might Guy-sensei, he stands as a pure testament of grit defeating natural geniuses.',
    stats: {
      ninjutsu: 5,
      taijutsu: 100,
      genjutsu: 0,
      chakra: 60,
      speed: 98
    }
  },
  hinata: {
    id: 'hinata',
    name: 'Hinata',
    fullName: 'Hinata Hyuga',
    title: 'Heiress of the Byakugan',
    clan: 'Hyuga Clan',
    element: 'Gentle Fist',
    signatureJutsu: {
      name: 'Byakugan Strike',
      description: 'Activates byakugan to strike target chakra gates, slowing enemies and landing direct internal feedback.',
      cooldown: 4,
      chakraCost: 15,
      color: '#a78bfa'
    },
    ultimateJutsu: {
      name: 'Gentle Step Twin Lion Fists',
      description: 'Shapes dense chakra lion guardians on both fists, smashing target in a dazzling purple explosion.',
      cooldown: 11,
      chakraCost: 50,
      color: '#8b5cf6'
    },
    avatarGradient: 'from-violet-400 to-indigo-950',
    avatarColor: '#8b5cf6',
    description: 'A gentle heiress who trains relentlessly to overcome her shyness and stand beside Naruto Uzumaki.',
    history: 'Born into the main branch of the Hyuga, Hinata suffered severe self-doubt. Inspired by Naruto’s never-give-up attitude, she perfects her Gentle Fist to forge a beautiful future.',
    stats: {
      ninjutsu: 65,
      taijutsu: 88,
      genjutsu: 55,
      chakra: 85,
      speed: 78
    }
  }
};

export const STORY_NODES: Record<CharacterId, Record<string, StoryNode>> = {
  naruto: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'The Bell Test Challenge',
      npcName: 'Kakashi Hatake',
      npcDialogue: 'If you want to pass, you have to take these two bells from me. Come at me with the absolute intent to kill!',
      narrativeText: 'You stand in the sunny Training Grounds. Sasuke and Sakura are hiding, waiting for a smart opening. Your belly grumbles from skipped breakfast, but your spirit is burning. Will you rush in with brute force or use your tactical clones?',
      choices: [
        {
          text: 'Use Shadow Clones to trick Kakashi and secure the bell!',
          nextId: 'clones_tactic',
          xpMod: 15,
          chakraMod: -15
        },
        {
          text: 'Charge ahead single-mindedly! Believe in your pure guts!',
          nextId: 'charge_brute',
          xpMod: 5,
          chakraMod: 0
        }
      ]
    },
    clones_tactic: {
      id: 'clones_tactic',
      chapterNumber: 1,
      title: 'Strategic Advantage',
      npcName: 'Kakashi Hatake',
      npcDialogue: 'Impressive chakra control, Naruto... But can you maintain that focus in a rapid real-time battle?',
      narrativeText: 'Using your clone transformation, you manage to graze Kakashi\'s pouch! He jumps back, raising his guard. Sound Genin assassins breach the perimeter, triggering a state of emergency. Kakashi urges you to prove your skills in open combat!',
      choices: [
        {
          text: 'Fulfill your duty and engage the Sound Invaders!',
          nextId: 'naruto_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'naruto_b1'
    },
    charge_brute: {
      id: 'charge_brute',
      chapterNumber: 1,
      title: 'Caught in a Trap',
      npcName: 'Kakashi Hatake',
      npcDialogue: 'Rule number one: Ninja must read the hidden meanings... or you end up tied to a wooden training log.',
      narrativeText: 'You are suspended upside down from a tree, stomach growling. However, Sakura sneakily shares half her bento with you! Experiencing real comrade fellowship, your team bond strengthens. Just then, rogue shinobi attack the training grounds!',
      choices: [
        {
          text: 'Break your bonds and fight for your comrades!',
          nextId: 'naruto_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'naruto_b1'
    },
    naruto_battle_1_intro: {
      id: 'naruto_battle_1_intro',
      chapterNumber: 2,
      title: 'Dark Shadow of the Chunin Exams',
      npcName: 'Gaara of the Sand',
      npcDialogue: 'I only exist to kill others... That is how I feel alive. Come, prove my existence on this field.',
      narrativeText: 'After defeating the rogue invaders, you advance rapidly to the Chunin Exams final stages! The sky darkens over Sunagakure\'s sand host. Gaara, consumed by Shukaku\'s hostile presence, stands on the edge of the destruction arena. He challenges your entire ideology.',
      choices: [
        {
          text: 'Defend your friends from Gaara\'s terrifying Sand Armor!',
          nextId: 'naruto_battle_2_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'naruto_b2'
    },
    naruto_battle_2_ready: {
      id: 'naruto_battle_2_ready',
      chapterNumber: 3,
      title: 'Valley of the End',
      npcName: 'Sasuke Uchiha',
      npcDialogue: 'You don\'t understand my darkness... why I must cut my bonds with you, Naruto!',
      narrativeText: 'Gaara\'s heart softens under your light, but Sasuke has abandoned the Leaf Village to seek Orochimaru\'s forbidden power. You catch him at the towering Valley of the End. Heavy rain falls onto the great statues of Madara and Hashirama. This is it—your final chance to bring him back.',
      choices: [
        {
          text: 'Ignite Kurama\'s Chakra and clash Rasengan against Chidori!',
          nextId: 'final_stage',
          unlocksBattle: true
        }
      ],
      battleId: 'naruto_bfinal'
    },
    final_stage: {
      id: 'final_stage',
      chapterNumber: 3,
      title: 'A Legend Forged',
      npcName: 'Self Legacy',
      npcDialogue: 'I will never run away, and I will never go back on my word. That is my ninja way!',
      narrativeText: 'The explosive force of your clash vaporizes the rain itself. Though exhausted, your fiery bond remains unbroken. Standing beneath the giant rock statues, you vow to train until you are strong enough to carry his burden. Your legend is just beginning...',
      choices: [
        {
          text: 'Return to character selection to experience other destinies!',
          nextId: null
        }
      ]
    }
  },
  sasuke: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Destiny of the Uchiha',
      npcName: 'Kakashi Hatake',
      npcDialogue: 'Sasuke, focus your lightning. Do not let anger overtake your posture.',
      narrativeText: 'You stand in the forest, staring at the scarred tree trunks. The dark energy of the Curse Mark on your neck burns, promising supreme power at a terrifying price. You seek immediate strength. Do you accept the Mark\'s cold whisper or hone your traditional Fire Style?',
      choices: [
        {
          text: 'Fuel your fire! Unleash the Grand Fireball Jutsu!',
          nextId: 'learn_fire',
          xpMod: 10,
          chakraMod: -15
        },
        {
          text: 'Let the Curse Mark flare, accelerating your physical limits!',
          nextId: 'learn_curse',
          xpMod: 25,
          chakraMod: 20
        }
      ]
    },
    learn_fire: {
      id: 'learn_fire',
      chapterNumber: 1,
      title: 'Searing Refinement',
      npcName: 'Leaf Scout',
      npcDialogue: 'Unbelievable fire mastery... but Rogue Sound Ninja have tracked your signature!',
      narrativeText: 'Your Fireball incinerates the training logs in a single blast. You feel your Sharingan eyes sharpening, capturing subtle visual shifts around you. Suddenly, Sound spies jump from the shadows. Perfect test dummies.',
      choices: [
        {
          text: 'Eliminate the invaders with ruthless speed!',
          nextId: 'sasuke_b1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'sasuke_b1'
    },
    learn_curse: {
      id: 'learn_curse',
      chapterNumber: 1,
      title: 'Dark Surge',
      npcName: 'Orochimaru',
      npcDialogue: 'Excellent... let that anger flow through your veins, young Sasuke...',
      narrativeText: 'A creeping purple and black flame spills across your arm. Your speed increases threefold, and your pain disappears. Sound spies swarm the area to assess your experimental compatibility. Teach them Uchiha pride.',
      choices: [
        {
          text: 'Crush them under your absolute speed!',
          nextId: 'sasuke_b1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'sasuke_b1'
    },
    sasuke_b1_intro: {
      id: 'sasuke_b1_intro',
      chapterNumber: 2,
      title: 'The Curse Mark Final Arena',
      npcName: 'Naruto Uzumaki',
      npcDialogue: 'Sasuke! Wake up! Don\'t let that snake-freak control your heart!',
      narrativeText: 'You are at the Valley of the End, packing your gear to leave the village. Naruto refuses to let you go, standing in your path with absolute desperation. Red Nine-Tails chakra boils around him. This fight is inevitable if you wish to claim your freedom.',
      choices: [
        {
          text: 'Draw your weapon! Prove that the Uchiha bloodline reigns supreme!',
          nextId: 'sasuke_victory_scene',
          unlocksBattle: true
        }
      ],
      battleId: 'sasuke_bfinal'
    },
    sasuke_victory_scene: {
      id: 'sasuke_victory_scene',
      chapterNumber: 2,
      title: 'Cruel Path of Solitude',
      npcName: 'Self Legacy',
      npcDialogue: 'I have chosen a road where nobody can follow. Sleep well, Naruto.',
      narrativeText: 'Standing victorious, you look down at Naruto\'s scratched headband, wet in the rain. You turn your back on the Leaf village, walking into the twilight shadows of Orochimaru\'s keep. No matter the darkness, you will have your vengeance.',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  },
  sakura: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Sakura Blooms',
      npcName: 'Tsunade Senju',
      npcDialogue: 'A medical ninja must survive in order to heal. Focus your chakra to physical precision!',
      narrativeText: 'You are tired of watching your friends walk ahead while you observe from behind. Lady Tsunade commands you to shatter a giant stone boulder using absolute chakra control. How do you approach this training?',
      choices: [
        {
          text: 'Focus chakra with mathematical perfection in your fist!',
          nextId: 'shatter_success',
          xpMod: 20
        },
        {
          text: 'Meditate on medical textbook concepts first.',
          nextId: 'meditate_slow',
          xpMod: 8
        }
      ]
    },
    shatter_success: {
      id: 'shatter_success',
      chapterNumber: 1,
      title: 'Cherry Blossom Impact',
      npcName: 'Tsunade Senju',
      npcDialogue: 'Hahaha! That\'s my girl! You cracked the entire mountainside!',
      narrativeText: 'The ground explodes under your fist. Naruto and Kakashi drop their jaws in absolute terror. Suddenly, high-tier Rogue Genin attack the training camps to steal Tsunade\'s medical scrolls. It\'s time to demonstrate your raw, devastating strength.',
      choices: [
        {
          text: 'Protect the scrolls and smash their defenses!',
          nextId: 'sakura_b1_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'sakura_b1'
    },
    meditate_slow: {
      id: 'meditate_slow',
      chapterNumber: 1,
      title: 'Mind over Matter',
      npcName: 'Tsunade Senju',
      npcDialogue: 'Books can guide you, but only sheer guts can shatter steel.',
      narrativeText: 'You spent hours understanding chakra pathways. Realizing your limits, you channel everything into a singular sudden leap, obliterating the training sphere in style! Sound ninja invaders leap onto the perimeter.',
      choices: [
        {
          text: 'Shatter their confidence with tactical strikes!',
          nextId: 'sakura_b1_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'sakura_b1'
    },
    sakura_b1_ready: {
      id: 'sakura_b1_ready',
      chapterNumber: 2,
      title: 'Ultimate Medical Resolution',
      npcName: 'Rogue Elite',
      npcDialogue: 'Just a useless support ninja! You can\'t stop our assault!',
      narrativeText: 'They think you are weak. They think you are a bystander. Form a medical chakra aura and show them the terrifying force of a girl who possesses the strength of Lady Tsunade!',
      choices: [
        {
          text: 'Crush the elite vanguard single-handedly!',
          nextId: 'sakura_end_node',
          unlocksBattle: true
        }
      ],
      battleId: 'sakura_bfinal'
    },
    sakura_end_node: {
      id: 'sakura_end_node',
      chapterNumber: 2,
      title: 'The Pillar of Leaf',
      npcName: 'Self Legacy',
      npcDialogue: 'I am no longer the girl who cried for help. I stand beside my team as an equal!',
      narrativeText: 'Standing atop a shattered battleground, you heal your minor injuries effortlessly. You have proven that medical ninjas are the most dangerous fighters of all. Your journey of strength has reached legendary status!',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  },
  kakashi: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Command of the Copy Ninja',
      npcName: 'Guy Sensei',
      npcDialogue: 'Kakashi! My eternal rival! Today we shall challenge ourselves in a high-speed duel!',
      narrativeText: 'You stand on the leafy roofs of the Hokage monument. Guy is ready to challenge you, but an urgent scroll arrives: Rogue ANBU have infiltrated the outskirts of the Forest of Death. Do you duel Guy first or prioritize Leaf Village security?',
      choices: [
        {
          text: 'Engage in a friendly rival battle to sharpen your speed!',
          nextId: 'guy_spar',
          xpMod: 15
        },
        {
          text: 'Head straight to the forest to secure the borders.',
          nextId: 'forest_scout',
          xpMod: 5
        }
      ]
    },
    guy_spar: {
      id: 'guy_spar',
      chapterNumber: 1,
      title: 'Youthful Fire',
      npcName: 'Guy Sensei',
      npcDialogue: 'Outstanding, Kakashi! Your movements are like writing water!',
      narrativeText: 'After a spectacular sparring matches, Guy points towards the Southern Forest where dark chakra signatures are gathering. Sharingan-equipped and fully warmed up, you arrive to find Rogue Ninja searching for secret scrolls.',
      choices: [
        {
          text: 'Execute operational strike as an Elite Jonin!',
          nextId: 'kakashi_b1_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'kakashi_b1'
    },
    forest_scout: {
      id: 'forest_scout',
      chapterNumber: 1,
      title: 'Shadow Lurkers',
      npcName: 'Leaf Scout',
      npcDialogue: 'Thank goodness you arrived, Captain Kakashi! The enemies have created barricades.',
      narrativeText: 'Using your tracking hounds (Ninken), you isolate the exact coordinates of the infiltrators. They represent a secret Sound contingent planning a high-level sabotage. Draw your kunai.',
      choices: [
        {
          text: 'Let the Copy Ninja handle this threat!',
          nextId: 'kakashi_b1_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'kakashi_b1'
    },
    kakashi_b1_ready: {
      id: 'kakashi_b1_ready',
      chapterNumber: 2,
      title: 'Confrontation of the White Fang Heritage',
      npcName: 'Rogue ANBU Commander',
      npcDialogue: 'So, you are the legendary Hatake... Show us if your blade lives up to your father\'s shadow!',
      narrativeText: 'An elite rogue strike team ambushes you inside ancient sand ruins. He uses custom forbidden elemental styles. Form your hand signs and unleash the Raikiri to split their defenses.',
      choices: [
        {
          text: 'Unleash your Lightning Blade!',
          nextId: 'kakashi_end_node',
          unlocksBattle: true
        }
      ],
      battleId: 'kakashi_bfinal'
    },
    kakashi_end_node: {
      id: 'kakashi_end_node',
      chapterNumber: 2,
      title: 'The Guardian of Leaf',
      npcName: 'Self Legacy',
      npcDialogue: 'In the shinobi world, those who break rules are scum. But those who abandon friends are worse than scum.',
      narrativeText: 'Wiping your headband over your Sharingan eye, you sheath your weapons. Konoha enjoys another day of peace under your silent guardianship. Team 7 is in capable, legendary hands.',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  },
  gaara: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Desert Solitude',
      npcName: 'Baki',
      npcDialogue: 'Gaara, control your bloodlust... we need the Leaf Village to trust us for the joint Chunin operations.',
      narrativeText: 'You sit on a ruined castle wall, carrying your heavy Sand Gourd. A cool desert wind blows across Sunagakure. You feel the constant hunger of the Shukaku inside you, demanding sacrifices. Do you look to Sunagakure\'s orange sunset or unleash your sand on rogue mercenaries?',
      choices: [
        {
          text: 'Contain the demon\'s voice, trying to understand Naruto\'s ideas.',
          nextId: 'contain_power',
          xpMod: 10
        },
        {
          text: 'Feed the sand! Let the desert devour rogue trespassers nearby!',
          nextId: 'feed_beast',
          xpMod: 20
        }
      ]
    },
    contain_power: {
      id: 'contain_power',
      chapterNumber: 1,
      title: 'A New Resolve',
      npcName: 'Temari',
      npcDialogue: 'Gaara... you seem different today. Are you alright?',
      narrativeText: 'You choose an inner struggle, controlling your sand with perfect elegance. Suddenly, a band of elite Sand Traitors tries to hijack your transport. You decide to eliminate them to protect Sunagakure.',
      choices: [
        {
          text: 'Exterminate the traitors with sand traps!',
          nextId: 'gaara_b1_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'gaara_b1'
    },
    feed_beast: {
      id: 'feed_beast',
      chapterNumber: 1,
      title: 'Blood Sated',
      npcName: 'Suna Traitor',
      npcDialogue: 'Monster! Get away! Help-!',
      narrativeText: 'The sands rise of their own accord, crushing the rogue ninjas before they can scream. Your eye pulses with red bloodlust. A secondary squad of elite mercenaries surrounds you, seeking revenge. Let the sand feed.',
      choices: [
        {
          text: 'Infiltrate their ranks and bury them!',
          nextId: 'gaara_b1_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'gaara_b1'
    },
    gaara_b1_ready: {
      id: 'gaara_b1_ready',
      chapterNumber: 2,
      title: 'The Leaf Invasion Test',
      npcName: 'Orochimaru\'s Mutant',
      npcDialogue: 'The sand brat thinks his defense is absolute! Let\'s test your armored gourd!',
      narrativeText: 'In the middle of the battle, Orochimaru\'s high-tier snake experiments breach the Leaf stadium. The ground trembles. It\'s time to unleash the Shukaku desert power to show the world the true absolute defense.',
      choices: [
        {
          text: 'Awaken the Sand Tsunami and wipe out the beasts!',
          nextId: 'gaara_end_node',
          unlocksBattle: true
        }
      ],
      battleId: 'gaara_bfinal'
    },
    gaara_end_node: {
      id: 'gaara_end_node',
      chapterNumber: 2,
      title: 'Empathy in the Sand',
      npcName: 'Self Legacy',
      npcDialogue: 'Perhaps some day... I can make someone love me too, just as Uzumaki Naruto does.',
      narrativeText: 'Having stood unharmed in your Sand Shield, you look up. The leaf falls. For the first time, your heart feels warm. You vow to become Kazekage, to rule not through fear, but through love and protection.',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  },
  itachi: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Shadows of the Akatsuki',
      npcName: 'Kisame Hoshigaki',
      npcDialogue: 'Itachi, the Leaf Village is just ahead... Are we going to see your little brother, or are we retrieving the Nine-Tails?',
      narrativeText: 'You stand in the rain at the border of the Hidden Leaf. The black cloak with red clouds flaps in the wind. Memories of your past haunt your mind, but your resolve remains unshaken. Kisame watches with dangerous curiosity. How do you approach the mission?',
      choices: [
        {
          text: 'Use Tsukuyomi to silently bypass the Leaf border guards.',
          nextId: 'itachi_illusion_path',
          xpMod: 15,
          chakraMod: -15
        },
        {
          text: 'Walk directly through the front gates, confronting your old village!',
          nextId: 'itachi_direct_confrontation',
          xpMod: 5,
          chakraMod: 0
        }
      ]
    },
    itachi_illusion_path: {
      id: 'itachi_illusion_path',
      chapterNumber: 1,
      title: 'The Border Genjutsu',
      npcName: 'Asuma Sarutobi',
      npcDialogue: 'This feeling... Itachi Uchiha, so you have returned to our village after all. We cannot let you pass!',
      narrativeText: 'Your silent approach is interrupted by the elite Leaf Jonin! Asuma and Kurenai draw their weapons. To secure your path, you must engage them in battle to show them the depth of the Sharingan.',
      choices: [
        {
          text: 'Disperse into crows and strike!',
          nextId: 'itachi_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'itachi_b1'
    },
    itachi_direct_confrontation: {
      id: 'itachi_direct_confrontation',
      chapterNumber: 1,
      title: 'The Gate Clash',
      npcName: 'Might Guy',
      npcDialogue: 'I know how to fight the Sharingan—by looking only at your feet! Let\'s see your genjutsu work against that!',
      narrativeText: 'Your direct entrance has triggered the full alarm of Konoha\'s defenders. Might Guy stands ready, refusing to look into your eyes. You have to break their defensive formation to complete your goal of observing Sasuke\'s progress.',
      choices: [
        {
          text: 'Engage Guy\'s defensive squad!',
          nextId: 'itachi_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'itachi_b1'
    },
    itachi_battle_1_intro: {
      id: 'itachi_battle_1_intro',
      chapterNumber: 2,
      title: 'The Brothers\' Encounter',
      npcName: 'Sasuke Uchiha',
      npcDialogue: 'Itachi!!! I\'ve lived my entire life to destroy you... Feel the hatred of the Uchiha!',
      narrativeText: 'Having breached the Leaf outer circle, you track down Sasuke. Driven by extreme fury, your younger brother charges you with a screeching Chidori. To test his limits and fuel his progress, you must face him in battle with your Sharingan eyes.',
      choices: [
        {
          text: 'Deflect Sasuke\'s Chidori and test his hatred!',
          nextId: 'itachi_battle_final_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'itachi_bfinal'
    },
    itachi_battle_final_ready: {
      id: 'itachi_battle_final_ready',
      chapterNumber: 3,
      title: 'The Unspoken Legacy',
      npcName: 'Self Legacy',
      npcDialogue: 'You do not have enough hatred, Sasuke... but you have grown. Some day, we will settle this under the Uchiha crest.',
      narrativeText: 'With Sasuke defeated and the Leaf forces closing in, you and Kisame retreat back into the shadows of Akatsuki. Your body coughs from the terminal disease, but you smile. Your beloved brother has taken the bait, and his eyes will one day surpass yours. You remain Konoha\'s ultimate guardian from the darkness.',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  },
  rocklee: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Youth at its Peak',
      npcName: 'Might Guy',
      npcDialogue: 'Lee! If you believe in your youth, do 500 handstands! If you can\'t, do 1000 squats!',
      narrativeText: 'The afternoon sun shines brightly over the Leaf Training Grounds. You are dripping with sweat, legs burning from heavy leg weights. Guy-sensei challenges your limits. Do you take off your weights to demonstrate maximum speed, or fight through the exhaustion?',
      choices: [
        {
          text: 'Unstrap the extreme weights and unleash your raw speed!',
          nextId: 'lee_weights_off',
          xpMod: 20,
          chakraMod: -5
        },
        {
          text: 'Maintain the weights to build peak raw endurance and power!',
          nextId: 'lee_weights_on',
          xpMod: 10,
          chakraMod: 15
        }
      ]
    },
    lee_weights_off: {
      id: 'lee_weights_off',
      chapterNumber: 1,
      title: 'Unbound Speed',
      npcName: 'Neji Hyuga',
      npcDialogue: 'Lee, effort alone cannot distort destiny. But show me what your training can do against my Gentle Fist.',
      narrativeText: 'The weight drop causes two massive craters in the ground! Your rival Neji Hyuga steps forward, impressed but stoic. He activates his Byakugan, challenging you to test your taijutsu against the Hyuga genius.',
      choices: [
        {
          text: 'Show Neji the true power of hard work!',
          nextId: 'lee_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'rocklee_b1'
    },
    lee_weights_on: {
      id: 'lee_weights_on',
      chapterNumber: 1,
      title: 'Endurance Training',
      npcName: 'Might Guy',
      npcDialogue: 'Beautiful, Lee! That is the burning spirit of youth! Rogue ninjas are approaching—keep the weights on and beat them!',
      narrativeText: 'Your endurance has reached boiling limits! Just then, rogue intruders disrupt your training session. It is the perfect opportunity to prove that effort is the ultimate weapon.',
      choices: [
        {
          text: 'Smash the rogues with your weighted punches!',
          nextId: 'lee_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'rocklee_b1'
    },
    lee_battle_1_intro: {
      id: 'lee_battle_1_intro',
      chapterNumber: 2,
      title: 'Chunin Arena: The Gaara Challenge',
      npcName: 'Gaara of the Sand',
      npcDialogue: 'Your physical exercises are meaningless... My sand armor will crush your bones and blood.',
      narrativeText: 'The Chunin Exams arena is packed with spectators! You stand opposite Gaara of the Sand, whose sand shields are legendary. Guy-sensei nods to you from the stands—it is time to release the Inner Gates and break through Gaara\'s ultimate defense!',
      choices: [
        {
          text: 'Open the Gates and clash against the Sand Shield!',
          nextId: 'lee_battle_final_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'rocklee_bfinal'
    },
    lee_battle_final_ready: {
      id: 'lee_battle_final_ready',
      chapterNumber: 3,
      title: 'The Spirit of a Lotus',
      npcName: 'Self Legacy',
      npcDialogue: 'Even if I cannot use Ninjutsu... I will become a splendid ninja! Watch me, world!',
      narrativeText: 'The arena stands in awe after your legendary clash. Though your muscles burn with extreme intensity, you stand proud, remaining upright even when unconscious. Your extreme guts have earned the respect of every shinobi alive. Your ninja way is immortalized.',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  },
  hinata: {
    start: {
      id: 'start',
      chapterNumber: 1,
      title: 'Overcoming the Doubt',
      npcName: 'Kurenai Yuhi',
      npcDialogue: 'Hinata, focus your Byakugan. Believe in your steps and the Gentle Fist.',
      narrativeText: 'You stand in the quiet training woods of the Hyuga estate. Your family\'s high expectations feel like a heavy shadow. You see Naruto training hard in the distance, screaming and never giving up. His courage fills you with warmth. How do you prepare your training?',
      choices: [
        {
          text: 'Meditate deeply to refine your internal chakra flow.',
          nextId: 'hinata_focus_chakra',
          xpMod: 15,
          chakraMod: 15
        },
        {
          text: 'Sprint through the woods, practicing Byakugan vision!',
          nextId: 'hinata_practice_byakugan',
          xpMod: 10,
          chakraMod: -10
        }
      ]
    },
    hinata_focus_chakra: {
      id: 'hinata_focus_chakra',
      chapterNumber: 1,
      title: 'Gentle Flow',
      npcName: 'Kiba Inuzuka',
      npcDialogue: 'Hinata! Don\'t let Neji\'s words get to you. Let\'s practice our coordination—Akamaru and I are ready!',
      narrativeText: 'Your chakra flow feels as smooth as silk. Kiba and Akamaru charge forward in a playful but serious sparring test, encouraging you to sharpen your Gentle Fist reflexes before the upcoming assessments.',
      choices: [
        {
          text: 'Strike Kiba\'s defenses with gentle precision!',
          nextId: 'hinata_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'hinata_b1'
    },
    hinata_practice_byakugan: {
      id: 'hinata_practice_byakugan',
      chapterNumber: 1,
      title: 'Vast Vision',
      npcName: 'Shino Aburame',
      npcDialogue: 'My insects have detected rogue ninja scouts in the outer woods... Hinata, lead us with your Byakugan eyes.',
      narrativeText: 'Under Shino\'s guidance, you activate the Byakugan. The veins around your eyes pulse as you spot rogue attackers lurking in the brush. It is time to defend your team and prove your courage.',
      choices: [
        {
          text: 'Lead the attack and strike!',
          nextId: 'hinata_battle_1_intro',
          unlocksBattle: true
        }
      ],
      battleId: 'hinata_b1'
    },
    hinata_battle_1_intro: {
      id: 'hinata_battle_1_intro',
      chapterNumber: 2,
      title: 'Chunin Arena: Facing Neji',
      npcName: 'Neji Hyuga',
      npcDialogue: 'People cannot change their destiny, Hinata. Give up and return to your quiet estate.',
      narrativeText: 'The Chunin Selection Arena is silent. Your cousin Neji stands opposite you, cold and mocking. Naruto screams from the railings: "Don\'t give up, Hinata! Beat him!" His voice echoes in your chest. You stand tall, raising your hands in the Hyuga fighting stance.',
      choices: [
        {
          text: 'Awaken your gentle strength and face Neji\'s Eight Trigrams!',
          nextId: 'hinata_battle_final_ready',
          unlocksBattle: true
        }
      ],
      battleId: 'hinata_bfinal'
    },
    hinata_battle_final_ready: {
      id: 'hinata_battle_final_ready',
      chapterNumber: 3,
      title: 'Standing Tall',
      npcName: 'Self Legacy',
      npcDialogue: 'I will never back down... because I also want to walk beside Naruto, watching his back.',
      narrativeText: 'Your hands pulse with Twin Lion Fists chakra. Though Neji\'s strikes were overwhelming, your spirit refused to break. You stood up again and again, defining your own destiny. You have proven yourself to your clan, to Naruto, and most of all, to yourself. Your journey of courage has truly blossomed.',
      choices: [
        {
          text: 'Return to character selection',
          nextId: null
        }
      ]
    }
  }
};

export const BATTLES_DATA: Record<string, BattleConfig> = {
  // Naruto Battles
  naruto_b1: {
    id: 'naruto_b1',
    title: 'Defend training grounds from Sound Invaders',
    enemyName: 'Sound Elite Ninja',
    enemyType: 'rebel',
    enemyHealth: 150,
    enemyMaxHealth: 150,
    enemyDamage: 8,
    enemySpeed: 10,
    arenaTheme: 'grass_field',
    winConditionText: 'Defeat the Sound Spy before your health hits zero.',
    unlocksStoryNodeId: 'naruto_battle_1_intro',
    rewards: { xp: 100, ninjutsuUp: 5 }
  },
  naruto_b2: {
    id: 'naruto_b2',
    title: 'Subdue Gaara\'s Sand Bloodlust',
    enemyName: 'Gaara of the Sand',
    enemyType: 'boss_gaara',
    enemyHealth: 300,
    enemyMaxHealth: 300,
    enemyDamage: 12,
    enemySpeed: 12,
    arenaTheme: 'chunin_stadium',
    winConditionText: 'Break through Gaara\'s Sand Armor and knock him down!',
    unlocksStoryNodeId: 'naruto_battle_2_ready',
    rewards: { xp: 200, ninjutsuUp: 10 }
  },
  naruto_bfinal: {
    id: 'naruto_bfinal',
    title: 'The Ultimate Clash of Bonds',
    enemyName: 'Sasuke Uchiha (Curse Mark Stage)',
    enemyType: 'boss_sasuke',
    enemyHealth: 450,
    enemyMaxHealth: 450,
    enemyDamage: 16,
    enemySpeed: 18,
    arenaTheme: 'valley_end',
    winConditionText: 'Confront Sasuke in the rain and defeat him to reach your climax!',
    unlocksStoryNodeId: 'final_stage',
    rewards: { xp: 500, ninjutsuUp: 20 }
  },

  // Sasuke Battles
  sasuke_b1: {
    id: 'sasuke_b1',
    title: 'Eliminate Leaf Border Spies',
    enemyName: 'Orochimaru\'s Rebel Scout',
    enemyType: 'rebel',
    enemyHealth: 180,
    enemyMaxHealth: 180,
    enemyDamage: 10,
    enemySpeed: 12,
    arenaTheme: 'forest_of_death',
    winConditionText: 'Defeat the Orochimaru Recon Scout using fire or curses.',
    unlocksStoryNodeId: 'sasuke_b1_intro',
    rewards: { xp: 120, ninjutsuUp: 7 }
  },
  sasuke_bfinal: {
    id: 'sasuke_bfinal',
    title: 'Valley of the End: Severing the bond',
    enemyName: 'Naruto Uzumaki (Nine-Tails Shroud)',
    enemyType: 'rival',
    enemyHealth: 500,
    enemyMaxHealth: 500,
    enemyDamage: 18,
    enemySpeed: 16,
    arenaTheme: 'valley_end',
    winConditionText: 'Defeat Naruto in his red feral form to claim your infinite destiny.',
    unlocksStoryNodeId: 'sasuke_victory_scene',
    rewards: { xp: 600, ninjutsuUp: 25 }
  },

  // Sakura Battles
  sakura_b1: {
    id: 'sakura_b1',
    title: 'Chakra Control Shockwave Test',
    enemyName: 'Stone Thief Champion',
    enemyType: 'rebel',
    enemyHealth: 160,
    enemyMaxHealth: 160,
    enemyDamage: 8,
    enemySpeed: 9,
    arenaTheme: 'grass_field',
    winConditionText: 'Shatter the Stone Thief with physical enhanced blows!',
    unlocksStoryNodeId: 'sakura_b1_ready',
    rewards: { xp: 120, ninjutsuUp: 8 }
  },
  sakura_bfinal: {
    id: 'sakura_bfinal',
    title: 'Defeat the Sound Saboteurs',
    enemyName: 'Orochimaru\'s Elite Summoner',
    enemyType: 'boss_orochimaru',
    enemyHealth: 380,
    enemyMaxHealth: 380,
    enemyDamage: 15,
    enemySpeed: 11,
    arenaTheme: 'forest_of_death',
    winConditionText: 'Crush the summoner and heal your injuries using absolute timing.',
    unlocksStoryNodeId: 'sakura_end_node',
    rewards: { xp: 400, ninjutsuUp: 18 }
  },

  // Kakashi Battles
  kakashi_b1: {
    id: 'kakashi_b1',
    title: 'ANBU Shadow Patrol',
    enemyName: 'Masked Rebel ANBU',
    enemyType: 'rogue_ninja',
    enemyHealth: 200,
    enemyMaxHealth: 200,
    enemyDamage: 12,
    enemySpeed: 14,
    arenaTheme: 'forest_of_death',
    winConditionText: 'Neutralize the Masked ANBU defector using timing and Mud Walls.',
    unlocksStoryNodeId: 'kakashi_b1_ready',
    rewards: { xp: 180, ninjutsuUp: 12 }
  },
  kakashi_bfinal: {
    id: 'kakashi_bfinal',
    title: 'Copy Ninja Climax Strike',
    enemyName: 'Kabuto Yakushi (Spy Mode)',
    enemyType: 'boss_orochimaru',
    enemyHealth: 420,
    enemyMaxHealth: 420,
    enemyDamage: 16,
    enemySpeed: 16,
    arenaTheme: 'chunin_stadium',
    winConditionText: 'Expose and defeat Kabuto to preserve Leaf Village archives.',
    unlocksStoryNodeId: 'kakashi_end_node',
    rewards: { xp: 500, ninjutsuUp: 20 }
  },

  // Gaara Battles
  gaara_b1: {
    id: 'gaara_b1',
    title: 'Bury the Desert Traitors',
    enemyName: 'Suna Rebel Captain',
    enemyType: 'rogue_ninja',
    enemyHealth: 220,
    enemyMaxHealth: 220,
    enemyDamage: 11,
    enemySpeed: 12,
    arenaTheme: 'desert_ruins',
    winConditionText: 'Drown the Sand Rebels in Sand Bullets.',
    unlocksStoryNodeId: 'gaara_b1_ready',
    rewards: { xp: 150, ninjutsuUp: 10 }
  },
  gaara_bfinal: {
    id: 'gaara_bfinal',
    title: 'Eruption of the Sand Demon',
    enemyName: 'Shukaku Experiment Mutant',
    enemyType: 'beast_shukaku',
    enemyHealth: 480,
    enemyMaxHealth: 480,
    enemyDamage: 18,
    enemySpeed: 10,
    arenaTheme: 'chunin_stadium',
    winConditionText: 'Unleash your Sand Waves to disintegrate the experimental beast!',
    unlocksStoryNodeId: 'gaara_end_node',
    rewards: { xp: 550, ninjutsuUp: 22 }
  },

  // Itachi Battles
  itachi_b1: {
    id: 'itachi_b1',
    title: 'Show Leaf Defenders Tsukuyomi\'s Depth',
    enemyName: 'Asuma & Kurenai Defensive Squad',
    enemyType: 'rebel',
    enemyHealth: 250,
    enemyMaxHealth: 250,
    enemyDamage: 12,
    enemySpeed: 13,
    arenaTheme: 'forest_of_death',
    winConditionText: 'Defeat the defensive squad to enter the village.',
    unlocksStoryNodeId: 'itachi_battle_1_intro',
    rewards: { xp: 180, ninjutsuUp: 10 }
  },
  itachi_bfinal: {
    id: 'itachi_bfinal',
    title: 'Test Sasuke\'s Hatred',
    enemyName: 'Sasuke Uchiha',
    enemyType: 'rival',
    enemyHealth: 450,
    enemyMaxHealth: 450,
    enemyDamage: 15,
    enemySpeed: 17,
    arenaTheme: 'chunin_stadium',
    winConditionText: 'Shatter Sasuke\'s offensive and force him to his limits!',
    unlocksStoryNodeId: 'itachi_battle_final_ready',
    rewards: { xp: 550, ninjutsuUp: 25 }
  },

  // Rock Lee Battles
  rocklee_b1: {
    id: 'rocklee_b1',
    title: 'The Genius vs Hard Work Duel',
    enemyName: 'Neji Hyuga',
    enemyType: 'rival',
    enemyHealth: 240,
    enemyMaxHealth: 240,
    enemyDamage: 11,
    enemySpeed: 14,
    arenaTheme: 'grass_field',
    winConditionText: 'Strike Neji down to demonstrate your perfect hard work!',
    unlocksStoryNodeId: 'lee_battle_1_intro',
    rewards: { xp: 160, ninjutsuUp: 12 }
  },
  rocklee_bfinal: {
    id: 'rocklee_bfinal',
    title: 'The Absolute Shield vs Absolute Speed Clash',
    enemyName: 'Gaara (Sand Shield Mode)',
    enemyType: 'boss_gaara',
    enemyHealth: 500,
    enemyMaxHealth: 500,
    enemyDamage: 16,
    enemySpeed: 10,
    arenaTheme: 'chunin_stadium',
    winConditionText: 'Open the gate and dismantle the ultimate sand defense!',
    unlocksStoryNodeId: 'lee_battle_final_ready',
    rewards: { xp: 600, ninjutsuUp: 24 }
  },

  // Hinata Battles
  hinata_b1: {
    id: 'hinata_b1',
    title: 'Friendly Sparring with Team 8',
    enemyName: 'Kiba & Akamaru Duo',
    enemyType: 'rebel',
    enemyHealth: 200,
    enemyMaxHealth: 200,
    enemyDamage: 9,
    enemySpeed: 12,
    arenaTheme: 'grass_field',
    winConditionText: 'Land the Gentle Fist on Kiba to assert your progress.',
    unlocksStoryNodeId: 'hinata_battle_1_intro',
    rewards: { xp: 150, ninjutsuUp: 8 }
  },
  hinata_bfinal: {
    id: 'hinata_bfinal',
    title: 'Break the Destiny Chains',
    enemyName: 'Neji Hyuga (Bloodline Limit)',
    enemyType: 'rival',
    enemyHealth: 420,
    enemyMaxHealth: 420,
    enemyDamage: 14,
    enemySpeed: 16,
    arenaTheme: 'chunin_stadium',
    winConditionText: 'Defeat Neji to define your own path of courage!',
    unlocksStoryNodeId: 'hinata_battle_final_ready',
    rewards: { xp: 500, ninjutsuUp: 20 }
  }
};
