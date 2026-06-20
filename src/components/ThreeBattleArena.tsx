/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BattleConfig, CharacterId, CharacterInfo } from '../types';
import { Sword, RotateCcw, Volume2, VolumeX, ShieldAlert, Zap, Flame, Trophy, Skull } from 'lucide-react';

interface ThreeBattleArenaProps {
  character: CharacterInfo;
  config: BattleConfig;
  onVictory: (xpEarned: number, ninjutsuBonus: number) => void;
  onDefeat: () => void;
  onExit: () => void;
}

// Retro Web Audio SFX Engine (Avoids static assets, highly reliable, loads in sandbox instantly)
class ShinobiSoundEngine {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playWhoosh() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playHit() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.setValueAtTime(60, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }

  playLightning() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const duration = 0.4;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(400, this.ctx.currentTime + duration);

    filter.type = 'peaking';
    filter.frequency.setValueAtTime(2000, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playFire() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.35);

    gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.35);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playImpact() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(10, this.ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  playHeal() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, this.ctx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  }
}

const sfx = new ShinobiSoundEngine();

export default function ThreeBattleArena({
  character,
  config,
  onVictory,
  onDefeat,
  onExit
}: ThreeBattleArenaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Health and game trackers (bridged between standard React HUD and optimized ThreeJS anim loop)
  const [playerHp, setPlayerHp] = useState(100);
  const [playerChakra, setPlayerChakra] = useState(100);
  const [enemyHp, setEnemyHp] = useState(config.enemyHealth);
  const [enemyMaxHp] = useState(config.enemyMaxHealth);
  
  const [sigCooldown, setSigCooldown] = useState(0);
  const [ultCooldown, setUltCooldown] = useState(0);
  const [combatFinished, setCombatFinished] = useState<null | 'win' | 'lose'>(null);
  const [soundOn, setSoundOn] = useState(true);

  // References to keep Three.js update loop fully sync without React state tearing lag
  const stateRef = useRef({
    playerHp: 100,
    playerChakra: 100,
    enemyHp: config.enemyHealth,
    sigCooldown: 0,
    ultCooldown: 0,
    combatFinished: false,
    keys: { w: false, a: false, s: false, d: false, space: false, j: false, k: false, l: false },
    playerPosition: { x: 0, z: 0 },
    enemyPosition: { x: 14, z: -4 },
    lastAttackTime: 0,
    lastEnemyAttackTime: 0,
    activeUltimateDuration: 0,
    screenShake: 0
  });

  // Toggle sound setting
  const toggleSound = () => {
    sfx.enabled = !soundOn;
    setSoundOn(!soundOn);
  };

  // Keyboard controls handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current.combatFinished) return;
      const k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowUp') stateRef.current.keys.w = true;
      if (k === 'a' || e.key === 'ArrowLeft') stateRef.current.keys.a = true;
      if (k === 's' || e.key === 'ArrowDown') stateRef.current.keys.s = true;
      if (k === 'd' || e.key === 'ArrowRight') stateRef.current.keys.d = true;
      if (e.key === ' ') stateRef.current.keys.space = true;
      if (k === 'j') triggerNormalAttack();
      if (k === 'k') triggerSignatureJutsu();
      if (k === 'l') triggerUltimateJutsu();
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowUp') stateRef.current.keys.w = false;
      if (k === 'a' || e.key === 'ArrowLeft') stateRef.current.keys.a = false;
      if (k === 's' || e.key === 'ArrowDown') stateRef.current.keys.s = false;
      if (k === 'd' || e.key === 'ArrowRight') stateRef.current.keys.d = false;
      if (e.key === ' ') stateRef.current.keys.space = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [character, config]);

  // Action methods (triggers sound & particle flags for the WebGL loop)
  const triggerNormalAttack = () => {
    const now = Date.now();
    if (now - stateRef.current.lastAttackTime < 350) return;
    stateRef.current.lastAttackTime = now;
    stateRef.current.keys.j = true; // Flashed for math calculations in the loop
    sfx.playWhoosh();
  };

  const triggerSignatureJutsu = () => {
    if (stateRef.current.sigCooldown > 0) return;
    if (stateRef.current.playerChakra < character.signatureJutsu.chakraCost) return;

    // Expend Chakra
    const nextChakra = Math.max(0, stateRef.current.playerChakra - character.signatureJutsu.chakraCost);
    stateRef.current.playerChakra = nextChakra;
    setPlayerChakra(nextChakra);

    // Enter Cooldown
    stateRef.current.sigCooldown = character.signatureJutsu.cooldown;
    setSigCooldown(character.signatureJutsu.cooldown);

    // Sound effect based on type
    if (character.id === 'sasuke' || character.id === 'itachi') sfx.playFire();
    else if (character.id === 'kakashi' || character.id === 'sakura' || character.id === 'rocklee' || character.id === 'hinata') sfx.playImpact();
    else if (character.id === 'naruto') sfx.playWhoosh();
    else sfx.playLightning();

    stateRef.current.keys.k = true; // Signalled to WebGL animator
  };

  const triggerUltimateJutsu = () => {
    if (stateRef.current.ultCooldown > 0) return;
    if (stateRef.current.playerChakra < character.ultimateJutsu.chakraCost) return;

    // Expend Chakra
    const nextChakra = Math.max(0, stateRef.current.playerChakra - character.ultimateJutsu.chakraCost);
    stateRef.current.playerChakra = nextChakra;
    setPlayerChakra(nextChakra);

    // Enter Cooldown
    stateRef.current.ultCooldown = character.ultimateJutsu.cooldown;
    setUltCooldown(character.ultimateJutsu.cooldown);

    // Play ultra Sound
    if (character.id === 'sasuke' || character.id === 'kakashi' || character.id === 'itachi') {
      sfx.playLightning();
    } else if (character.id === 'sakura' || character.id === 'hinata') {
      sfx.playImpact();
      sfx.playHeal();
    } else if (character.id === 'rocklee') {
      sfx.playImpact();
      sfx.playWhoosh();
    } else {
      sfx.playLightning();
    }

    stateRef.current.keys.l = true; // Trigger standard ultimate activation
  };

  // Cooldown ticking stopwatch
  useEffect(() => {
    const interval = setInterval(() => {
      if (stateRef.current.sigCooldown > 0) {
        stateRef.current.sigCooldown = Math.max(0, stateRef.current.sigCooldown - 0.5);
        setSigCooldown(stateRef.current.sigCooldown);
      }
      if (stateRef.current.ultCooldown > 0) {
        stateRef.current.ultCooldown = Math.max(0, stateRef.current.ultCooldown - 0.5);
        setUltCooldown(stateRef.current.ultCooldown);
      }

      // Slow passive chakra restoration
      if (stateRef.current.playerChakra < 100 && !stateRef.current.combatFinished) {
        const nextC = Math.min(100, stateRef.current.playerChakra + 2);
        stateRef.current.playerChakra = nextC;
        setPlayerChakra(nextC);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // Main ThreeJS Setup & Animation loop
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Create Scene & Cam
    const scene = new THREE.Scene();

    // Backdrop atmospheric coloring corresponding to thematic arenas
    let skyColor = 0x1e293b; // Deep slate default
    let groundColor = 0x15803d; // Vibrant grass default

    if (config.arenaTheme === 'forest_of_death') {
      skyColor = 0x090514;
      groundColor = 0x14532d;
      scene.fog = new THREE.FogExp2(0x090514, 0.03);
    } else if (config.arenaTheme === 'chunin_stadium') {
      skyColor = 0x3b82f6;
      groundColor = 0xb45309; // Sandy ochre
    } else if (config.arenaTheme === 'valley_end') {
      skyColor = 0x0f172a; // Moody storm grey
      groundColor = 0x334155; // Wet stone rock
      scene.fog = new THREE.FogExp2(0x0f172a, 0.02);
    } else if (config.arenaTheme === 'desert_ruins') {
      skyColor = 0xca8a04; // Evening sun
      groundColor = 0xd97706; // Pure sand
    }

    scene.background = new THREE.Color(skyColor);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 16, 20);
    camera.lookAt(0, 0, -2);

    // 2. Setup WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: false
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 3. Add Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfffaed, 0.8);
    dirLight.position.set(10, 20, 10);
    scene.add(dirLight);

    // 4. Construct Environment (Procedural Ground & Obstacles)
    const arenaRadius = 24;
    const groundGeo = new THREE.CylinderGeometry(arenaRadius, arenaRadius, 1, 32);
    const groundMat = new THREE.MeshStandardMaterial({
      color: groundColor,
      flatShading: true,
      roughness: 0.8
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -0.5;
    scene.add(ground);

    // Add visual boundary fence rings
    const boundaryGeo = new THREE.TorusGeometry(arenaRadius, 0.3, 8, 48);
    const boundaryMat = new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true, transparent: true, opacity: 0.4 });
    const boundaryFence = new THREE.Mesh(boundaryGeo, boundaryMat);
    boundaryFence.rotation.x = Math.PI / 2;
    boundaryFence.position.y = 0.1;
    scene.add(boundaryFence);

    // Construct thematic 3D models (trees, stone bricks, sand pillars, etc.)
    const ambientObjectsGroup = new THREE.Group();
    scene.add(ambientObjectsGroup);

    if (config.arenaTheme === 'forest_of_death') {
      // Procedural stylized trees (Cones on trunks)
      for (let i = 0; i < 15; i++) {
        const treeAngle = Math.random() * Math.PI * 2;
        const treeDist = 12 + Math.random() * 10;
        const px = Math.cos(treeAngle) * treeDist;
        const pz = Math.sin(treeAngle) * treeDist;

        const tree = new THREE.Group();
        const trunkGeo = new THREE.CylinderGeometry(0.3, 0.5, 4, 6);
        const trunkMat = new THREE.MeshPhongMaterial({ color: 0x451a03 });
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 2;
        tree.add(trunk);

        const leavesGeo = new THREE.ConeGeometry(1.8, 4, 5);
        const leavesMat = new THREE.MeshPhongMaterial({ color: 0x064e3b, flatShading: true });
        const leaves = new THREE.Mesh(leavesGeo, leavesMat);
        leaves.position.y = 4.5;
        tree.add(leaves);

        tree.position.set(px, 0, pz);
        ambientObjectsGroup.add(tree);
      }
    } else if (config.arenaTheme === 'valley_end') {
      // Build great ancient stone ruins and water river representations on sides
      const stoneGeo = new THREE.BoxGeometry(4, 9, 4);
      const stoneMat = new THREE.MeshPhongMaterial({ color: 0x475569, flatShading: true });
      
      const statueLeft = new THREE.Mesh(stoneGeo, stoneMat);
      statueLeft.position.set(-18, 4, -12);
      ambientObjectsGroup.add(statueLeft);

      const statueRight = new THREE.Mesh(stoneGeo, stoneMat);
      statueRight.position.set(18, 4, -12);
      ambientObjectsGroup.add(statueRight);

      // Water plane down the center line
      const riverGeo = new THREE.PlaneGeometry(8, 48);
      const riverMat = new THREE.MeshPhongMaterial({ color: 0x2563eb, transparent: true, opacity: 0.61 });
      const river = new THREE.Mesh(riverGeo, riverMat);
      river.rotation.x = -Math.PI / 2;
      river.position.set(0, 0.03, 0);
      ambientObjectsGroup.add(river);
    } else if (config.arenaTheme === 'desert_ruins') {
      // Crumbling golden columns
      const columnGeo = new THREE.CylinderGeometry(0.7, 0.9, 6, 8);
      const columnMat = new THREE.MeshPhongMaterial({ color: 0x9a3412, flatShading: true });
      for (let i = 0; i < 6; i++) {
        const phi = (i / 6) * Math.PI * 2 + 0.5;
        const col = new THREE.Mesh(columnGeo, columnMat);
        col.position.set(Math.cos(phi) * 16, 3, Math.sin(phi) * 16);
        ambientObjectsGroup.add(col);
      }
    } else {
      // Standard training ground with wooden targets & green trees
      for (let i = 0; i < 8; i++) {
        const treeAngle = Math.random() * Math.PI * 2;
        const treeDist = 14 + Math.random() * 8;
        const px = Math.cos(treeAngle) * treeDist;
        const pz = Math.sin(treeAngle) * treeDist;

        const tree = new THREE.Group();
        const trunkGeo = new THREE.CylinderGeometry(0.2, 0.4, 3, 6);
        const trunkMat = new THREE.MeshPhongMaterial({ color: 0x78350f });
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 1.5;
        tree.add(trunk);

        const leavesGeo = new THREE.SphereGeometry(1.4, 5, 5);
        const leavesMat = new THREE.MeshPhongMaterial({ color: 0x16a34a, flatShading: true });
        const leaves = new THREE.Mesh(leavesGeo, leavesMat);
        leaves.position.y = 3.2;
        tree.add(leaves);

        tree.position.set(px, 0, pz);
        ambientObjectsGroup.add(tree);
      }
    }

    // 5. Build Procedural 3D Player Character Models
    const playerGroup = new THREE.Group();
    scene.add(playerGroup);

    // Torso (matching characters element apparel colors)
    let outfitColor = 0xf97316; // Orange
    if (character.id === 'sasuke') outfitColor = 0x312e81; // Navyindigo
    else if (character.id === 'sakura') outfitColor = 0xf43f5e; // Rosepink
    else if (character.id === 'kakashi') outfitColor = 0x1e3a8a; // Dark combat blue
    else if (character.id === 'gaara') outfitColor = 0x7f1d1d; // Dark red/burgundy
    else if (character.id === 'itachi') outfitColor = 0x111827; // Akatsuki black
    else if (character.id === 'rocklee') outfitColor = 0x16a34a; // Emerald green jumpsuit
    else if (character.id === 'hinata') outfitColor = 0x818cf8; // Lavender jacket

    const bodyGeo = new THREE.CylinderGeometry(0.5, 0.4, 1.2, 8);
    const bodyMat = new THREE.MeshPhongMaterial({ color: outfitColor, flatShading: true });
    const bodyMe = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMe.position.y = 0.9;
    playerGroup.add(bodyMe);

    // Head
    const headGeo = new THREE.SphereGeometry(0.4, 8, 8);
    const headMat = new THREE.MeshPhongMaterial({ color: 0xffdbac }); // skin
    const headMe = new THREE.Mesh(headGeo, headMat);
    headMe.position.y = 1.7;
    playerGroup.add(headMe);

    // Custom Hair based on selected character!
    const hairGroup = new THREE.Group();
    playerGroup.add(hairGroup);

    let hairColor = 0xfacc15; // Yellow for Naruto
    if (character.id === 'sasuke') hairColor = 0x1e1b4b; // Indigoish short spiky
    else if (character.id === 'sakura') hairColor = 0xf472b6; // Cotton pink
    else if (character.id === 'kakashi') hairColor = 0xe2e8f0; // Silver gray
    else if (character.id === 'gaara') hairColor = 0x991b1b; // Auburn Red
    else if (character.id === 'itachi') hairColor = 0x090d16; // Pure Jet black
    else if (character.id === 'rocklee') hairColor = 0x020617; // Shiny bowl-cut black
    else if (character.id === 'hinata') hairColor = 0x1e1b4b; // Dark midnight indigo

    const hairMat = new THREE.MeshPhongMaterial({ color: hairColor, flatShading: true });

    if (character.id === 'naruto') {
      // Naruto: Yellow spikes sticking out in all directions
      for (let i = 0; i < 7; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.4, 4), hairMat);
        spike.position.set(
          (Math.random() - 0.5) * 0.4,
          1.9 + Math.random() * 0.2,
          (Math.random() - 0.5) * 0.4
        );
        spike.rotation.set((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5);
        hairGroup.add(spike);
      }
    } else if (character.id === 'sasuke') {
      // Sasuke: Sharp bangs sagging downwards and spikes pointing backwards
      for (let i = 0; i < 5; i++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 4), hairMat);
        cone.position.set((Math.random() - 0.5) * 0.3, 1.8 + Math.random() * 0.2, -0.2 + (Math.random() - 0.5) * 0.2);
        cone.rotation.set(-0.8, (Math.random() - 0.5) * 0.8, 0);
        hairGroup.add(cone);
      }
    } else if (character.id === 'kakashi') {
      // Kakashi: High slanted spikes angled towards the right
      for (let i = 0; i < 6; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 4), hairMat);
        spike.position.set(-0.1 + (Math.random() - 0.5) * 0.3, 2.0 + Math.random() * 0.1, (Math.random() - 0.5) * 0.2);
        spike.rotation.set(0.1, 0, -0.4);
        hairGroup.add(spike);
      }
    } else if (character.id === 'rocklee') {
      // Rock Lee: Shiny flat top bowl cut cylinder
      const bowlGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.35, 12);
      const bowl = new THREE.Mesh(bowlGeo, hairMat);
      bowl.position.set(0, 1.85, 0);
      hairGroup.add(bowl);
    } else if (character.id === 'hinata') {
      // Hinata: Long flat hair falling framing her face
      const capGeo = new THREE.SphereGeometry(0.43, 8, 8);
      const hairCap = new THREE.Mesh(capGeo, hairMat);
      hairCap.position.set(0, 1.8, 0);
      hairGroup.add(hairCap);
      const strandL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.2), hairMat);
      strandL.position.set(-0.38, 1.5, 0.15);
      const strandR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.2), hairMat);
      strandR.position.set(0.38, 1.5, 0.15);
      hairGroup.add(strandL);
      hairGroup.add(strandR);
    } else if (character.id === 'itachi') {
      // Itachi: Middle parted bangs with high ponytail behind
      const capGeo = new THREE.SphereGeometry(0.43, 8, 8);
      const hairCap = new THREE.Mesh(capGeo, hairMat);
      hairCap.position.set(0, 1.8, 0);
      hairGroup.add(hairCap);
      const bL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.16), hairMat);
      bL.position.set(-0.32, 1.6, 0.22);
      bL.rotation.z = 0.22;
      const bR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.16), hairMat);
      bR.position.set(0.32, 1.6, 0.22);
      bR.rotation.z = -0.22;
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.65, 6), hairMat);
      tail.position.set(0, 1.35, -0.42);
      tail.rotation.x = 0.28;
      hairGroup.add(bL);
      hairGroup.add(bR);
      hairGroup.add(tail);
    } else {
      // Gaara & Sakura: Smoother rounder spiky layer
      const capGeo = new THREE.SphereGeometry(0.42, 6, 6);
      const hairCap = new THREE.Mesh(capGeo, hairMat);
      hairCap.position.set(0, 1.8, 0);
      hairGroup.add(hairCap);
    }

    // Leaf Headband strip
    const headbandGeo = new THREE.CylinderGeometry(0.43, 0.43, 0.16, 12);
    const headbandMat = new THREE.MeshPhongMaterial({ color: 0x1e293b });
    const headband = new THREE.Mesh(headbandGeo, headbandMat);
    headband.position.set(0, 1.7, 0);
    playerGroup.add(headband);

    const metalPlateGeo = new THREE.BoxGeometry(0.25, 0.1, 0.05);
    const metalPlateMat = new THREE.MeshPhongMaterial({ color: 0x94a3b8 });
    const metalPlate = new THREE.Mesh(metalPlateGeo, metalPlateMat);
    metalPlate.position.set(0, 1.7, 0.42);
    playerGroup.add(metalPlate);

    // Gaara Gourd Accessory (Unique feature!)
    let sandGourd: THREE.Group | null = null;
    if (character.id === 'gaara') {
      sandGourd = new THREE.Group();
      const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 6), new THREE.MeshPhongMaterial({ color: 0xd97706 }));
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.25, 6, 6), new THREE.MeshPhongMaterial({ color: 0xd97706 }));
      top.position.y = 0.4;
      sandGourd.add(bottom);
      sandGourd.add(top);
      sandGourd.position.set(0, 0.9, -0.45);
      sandGourd.rotation.z = 0.2;
      playerGroup.add(sandGourd);
    }

    // Kakashi Mask (Unique detail)
    if (character.id === 'kakashi') {
      const maskGeo = new THREE.BoxGeometry(0.36, 0.25, 0.2);
      const maskMat = new THREE.MeshPhongMaterial({ color: 0x334155 });
      const mask = new THREE.Mesh(maskGeo, maskMat);
      mask.position.set(0, 1.55, 0.3);
      playerGroup.add(mask);
    }

    // Hands (left and right glowing fist details)
    const fistGeo = new THREE.SphereGeometry(0.12, 4, 4);
    const fistMat = new THREE.MeshPhongMaterial({ color: 0xffdbac });
    const handLeft = new THREE.Mesh(fistGeo, fistMat);
    handLeft.position.set(-0.6, 0.9, 0.2);
    const handRight = new THREE.Mesh(fistGeo, fistMat);
    handRight.position.set(0.6, 0.9, 0.2);
    playerGroup.add(handLeft);
    playerGroup.add(handRight);

    // Legs / Feet
    const legGeo = new THREE.BoxGeometry(0.2, 0.6, 0.2);
    const legMat = new THREE.MeshPhongMaterial({ color: outfitColor });
    const legLeft = new THREE.Mesh(legGeo, legMat);
    legLeft.position.set(-0.25, 0.3, 0);
    const legRight = new THREE.Mesh(legGeo, legMat);
    legRight.position.set(0.25, 0.3, 0);
    playerGroup.add(legLeft);
    playerGroup.add(legRight);

    // Glowing Character Aura Ring under the feet
    const auraRingGeo = new THREE.RingGeometry(0.7, 0.8, 16);
    const auraRingMat = new THREE.MeshBasicMaterial({
      color: character.avatarColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const auraRing = new THREE.Mesh(auraRingGeo, auraRingMat);
    auraRing.rotation.x = -Math.PI / 2;
    auraRing.position.y = 0.05;
    playerGroup.add(auraRing);

    // 6. Build Enemy Character Model!
    const enemyGroup = new THREE.Group();
    scene.add(enemyGroup);
    
    // Position enemy
    enemyGroup.position.set(stateRef.current.enemyPosition.x, 0, stateRef.current.enemyPosition.z);

    // Enemy Outfit Customization based on type
    let enemyColor = 0xd977061; // Traitor gold outline
    if (config.enemyType === 'boss_sasuke') enemyColor = 0x312e81;
    else if (config.enemyType === 'boss_gaara') enemyColor = 0xb45309;
    else if (config.enemyType === 'rival') enemyColor = 0xe11d48;
    else if (config.enemyType === 'boss_orochimaru') enemyColor = 0xa855f7; // Snake purple
    else enemyColor = 0x475569; // Gray spy robe

    const enemyBodyGeo = new THREE.CylinderGeometry(0.55, 0.45, 1.25, 8);
    const enemyBodyMat = new THREE.MeshPhongMaterial({ color: enemyColor, flatShading: true });
    const enemyBody = new THREE.Mesh(enemyBodyGeo, enemyBodyMat);
    enemyBody.position.y = 0.9;
    enemyGroup.add(enemyBody);

    const enemyHeadGeo = new THREE.SphereGeometry(0.42, 8, 8);
    const enemyHeadMat = new THREE.MeshPhongMaterial({ color: 0xe0a96d }); // Darker alien or ninja tone
    const enemyHead = new THREE.Mesh(enemyHeadGeo, enemyHeadMat);
    enemyHead.position.y = 1.7;
    enemyGroup.add(enemyHead);

    // Dark Spiky enemy Hair
    const enemyHairGeo = new THREE.ConeGeometry(0.2, 0.55, 4);
    const enemyHairMat = new THREE.MeshPhongMaterial({ color: 0x111827, flatShading: true });
    for (let i = 0; i < 5; i++) {
      const sp = new THREE.Mesh(enemyHairGeo, enemyHairMat);
      sp.position.set((Math.random() - 0.5) * 0.4, 1.85 + Math.random() * 0.15, (Math.random() - 0.5) * 0.4);
      enemyGroup.add(sp);
    }

    // Red glowing visor or rogue forehead protector marked with a scratch line
    const enemyProtector = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.05), new THREE.MeshPhongMaterial({ color: 0x991b1b }));
    enemyProtector.position.set(0, 1.7, 0.4);
    enemyGroup.add(enemyProtector);

    // Red aura for enemy
    const enemyAuraGeo = new THREE.RingGeometry(0.8, 0.9, 16);
    const enemyAuraMat = new THREE.MeshBasicMaterial({ color: 0xd97706, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
    const enemyAura = new THREE.Mesh(enemyAuraGeo, enemyAuraMat);
    enemyAura.rotation.x = -Math.PI / 2;
    enemyAura.position.y = 0.05;
    enemyGroup.add(enemyAura);


    // 7. Spark / Jet FX visual element pools (Managed dynamically in animation loop)
    const activeJutsuProjectiles: {
      mesh: THREE.Mesh;
      velocityRange: { x: number; z: number };
      strength: number;
      isEnemy: boolean;
      life: number;
    }[] = [];

    // Damage floating text billboard particle array
    const floatsActive: {
      element: HTMLDivElement;
      x: number;
      y: number;
      z: number;
      life: number;
    }[] = [];

    // Helper to spawn elegant local 2.5D visual floating damage popups over targets
    const spawnDamageText = (text: string, x: number, z: number, colorClass: string) => {
      if (!containerRef.current) return;
      const popup = document.createElement('div');
      popup.className = `absolute text-sm font-bold font-mono px-2 py-0.5 rounded shadow z-50 transform pointer-events-none transition-transform duration-300 ${colorClass}`;
      popup.innerText = text;
      containerRef.current.appendChild(popup);

      floatsActive.push({
        element: popup,
        x: x,
        y: 2, // Head height
        z: z,
        life: 1.0 // Decrements in animation frame
      });
    };

    // Spawn 3D Shadow Clones (Specific to Naruto!)
    const activeShadowClones: {
      group: THREE.Group;
      life: number;
    }[] = [];

    const spawnNarutoShadowClone = () => {
      const clone = new THREE.Group();
      
      // Copy vital structures from PlayerGroup
      const cloneBody = new THREE.Mesh(bodyGeo, new THREE.MeshPhongMaterial({ color: outfitColor, transparent: true, opacity: 0.7 }));
      cloneBody.position.y = 0.9;
      clone.add(cloneBody);

      const cloneHead = new THREE.Mesh(headGeo, headMat);
      cloneHead.position.y = 1.7;
      clone.add(cloneHead);

      const cloneAura = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.7, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
      cloneAura.rotation.x = -Math.PI / 2;
      cloneAura.position.y = 0.05;
      clone.add(cloneAura);

      // Distort initial point around player
      const angle = Math.random() * Math.PI * 2;
      const cloneX = stateRef.current.playerPosition.x + Math.cos(angle) * 3;
      const cloneZ = stateRef.current.playerPosition.z + Math.sin(angle) * 3;
      clone.position.set(cloneX, 0, cloneZ);

      scene.add(clone);
      activeShadowClones.push({
        group: clone,
        life: 5.0 // Ticks down in seconds
      });

      // Swirling smoke particle ring
      spawnDamageText('CLONE!', cloneX, cloneZ, 'bg-sky-500 text-white');
    };

    // 8. Dynamic Animation Render Loop
    let lastTime = Date.now();
    let animationFrameId: number;

    const gameLoop = () => {
      const now = Date.now();
      const dt = (now - lastTime) / 1000; // seconds
      lastTime = now;

      // Ensure stable canvas container dimensions update smoothly
      if (containerRef.current) {
        const curW = containerRef.current.clientWidth;
        const curH = containerRef.current.clientHeight;
        if (curW !== renderer.domElement.width || curH !== renderer.domElement.height) {
          renderer.setSize(curW, curH);
          camera.aspect = curW / curH;
          camera.updateProjectionMatrix();
        }
      }

      // Skip action if combat concluded
      if (stateRef.current.combatFinished) {
        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(gameLoop);
        return;
      }

      // Apply screen shake cooling
      if (stateRef.current.screenShake > 0) {
        stateRef.current.screenShake -= dt;
        camera.position.x = (Math.random() - 0.5) * stateRef.current.screenShake * 1.5;
        camera.position.z = 20 + (Math.random() - 0.5) * stateRef.current.screenShake * 1.5;
      } else {
        camera.position.x = 0;
        camera.position.z = 20;
      }

      // Tick animations
      const bounce = Math.sin(now * 0.007) * 0.05;
      bodyMe.position.y = 0.9 + bounce;
      headMe.position.y = 1.7 + bounce;
      enemyBody.position.y = 0.9 - bounce;
      enemyHead.position.y = 1.7 - bounce;

      // Move player character based on WASD or arrow keys
      let moveX = 0;
      let moveZ = 0;
      if (stateRef.current.keys.w) moveZ -= 1;
      if (stateRef.current.keys.s) moveZ += 1;
      if (stateRef.current.keys.a) moveX -= 1;
      if (stateRef.current.keys.d) moveX += 1;

      // Speed boost on Dash
      const currSpeed = stateRef.current.keys.space ? 12 : 6;
      if (moveX !== 0 || moveZ !== 0) {
        const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
        const dx = (moveX / length) * currSpeed * dt;
        const dz = (moveZ / length) * currSpeed * dt;

        // Apply arena radius clamping
        const nextX = stateRef.current.playerPosition.x + dx;
        const nextZ = stateRef.current.playerPosition.z + dz;
        const distFromCenter = Math.sqrt(nextX * nextX + nextZ * nextZ);

        if (distFromCenter < arenaRadius - 1) {
          stateRef.current.playerPosition.x = nextX;
          stateRef.current.playerPosition.z = nextZ;
        }

        // Steer characters angle
        const targetAngle = Math.atan2(dx, dz);
        playerGroup.rotation.y = targetAngle;
      }

      // Update actual group positions
      playerGroup.position.set(stateRef.current.playerPosition.x, 0, stateRef.current.playerPosition.z);

      // Camera soft-lag following player
      camera.lookAt(stateRef.current.playerPosition.x * 0.4, 0, stateRef.current.playerPosition.z * 0.4);

      // TACTICAL ENEMY AI LOOP
      const pX = stateRef.current.playerPosition.x;
      const pZ = stateRef.current.playerPosition.z;
      const eX = stateRef.current.enemyPosition.x;
      const eZ = stateRef.current.enemyPosition.z;

      const diffX = pX - eX;
      const diffZ = pZ - eZ;
      const distToPlayer = Math.sqrt(diffX * diffX + diffZ * diffZ);

      // Rotate enemy to face active player
      enemyGroup.rotation.y = Math.atan2(diffX, diffZ);

      // Chasing parameters
      const enemySpeed = config.enemySpeed * 0.45;
      if (distToPlayer > 1.8 && distToPlayer < 20) {
        stateRef.current.enemyPosition.x += (diffX / distToPlayer) * enemySpeed * dt;
        stateRef.current.enemyPosition.z += (diffZ / distToPlayer) * enemySpeed * dt;
      }
      enemyGroup.position.set(stateRef.current.enemyPosition.x, 0, stateRef.current.enemyPosition.z);

      // Enemy active strike logic (melee swing when super close)
      if (distToPlayer <= 2.2 && now - stateRef.current.lastEnemyAttackTime > 1200) {
        stateRef.current.lastEnemyAttackTime = now;
        sfx.playHit();
        
        // Inflict player damage
        const damage = config.enemyDamage + Math.floor(Math.random() * 4);
        const nextHp = Math.max(0, stateRef.current.playerHp - damage);
        stateRef.current.playerHp = nextHp;
        setPlayerHp(nextHp);
        
        stateRef.current.screenShake = 0.35;
        spawnDamageText(`-${damage} HP`, pX, pZ, 'bg-red-600 text-white scale-125');

        // Check lose condition
        if (nextHp <= 0) {
          stateRef.current.combatFinished = true;
          setCombatFinished('lose');
          onDefeat();
        }
      }

      // Enemy Ranged dynamic projectile throwing (fires Sand balls or dark Shurikens!)
      if (distToPlayer > 6 && now - stateRef.current.lastEnemyAttackTime > 2500 && Math.random() < 0.4) {
        stateRef.current.lastEnemyAttackTime = now;
        
        const projGeo = new THREE.SphereGeometry(0.35, 4, 4);
        const projMat = new THREE.MeshPhongMaterial({ color: 0x9a3412, emissive: 0x541a02 }); // Dark glowing orbs
        const projMesh = new THREE.Mesh(projGeo, projMat);
        projMesh.position.set(eX, 1.2, eZ);
        scene.add(projMesh);

        sfx.playWhoosh();

        activeJutsuProjectiles.push({
          mesh: projMesh,
          velocityRange: {
            x: (diffX / distToPlayer) * 12,
            z: (diffZ / distToPlayer) * 12
          },
          strength: Math.floor(config.enemyDamage * 0.7),
          isEnemy: true,
          life: 2.5
        });
      }

      // CHOOSE JUTSU GRAPHICS PROCESSOR
      if (stateRef.current.keys.k) {
        stateRef.current.keys.k = false; // reset flag
        
        if (character.id === 'naruto') {
          // Naruto: Spawns Shadow clones to instantly harass the enemy
          spawnNarutoShadowClone();
          spawnNarutoShadowClone();
        } else if (character.id === 'sasuke') {
          // Sasuke: Fireball projectile launched!
          const fireGeo = new THREE.SphereGeometry(0.8, 8, 8);
          const fireMat = new THREE.MeshPhongMaterial({ color: 0xef4444, emissive: 0xb91c1c });
          const fireMesh = new THREE.Mesh(fireGeo, fireMat);
          fireMesh.position.set(pX, 1.2, pZ);
          scene.add(fireMesh);

          // Calculate direct vectors towards enemy
          const rad = Math.atan2(diffX, diffZ);
          activeJutsuProjectiles.push({
            mesh: fireMesh,
            velocityRange: {
              x: Math.sin(rad) * 15,
              z: Math.cos(rad) * 15
            },
            strength: Math.floor(character.stats.ninjutsu * 0.25),
            isEnemy: false,
            life: 2.0
          });
        } else if (character.id === 'sakura') {
          // Sakura: Earth Ground Slam. Instantly hurts enemy if nearby of crater shockwave
          const shockRing = new THREE.Mesh(
            new THREE.RingGeometry(0.1, 4.0, 16),
            new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
          );
          shockRing.rotation.x = -Math.PI / 2;
          shockRing.position.set(pX, 0.08, pZ);
          scene.add(shockRing);

          // Fade-out decay visual animation logic directly injected
          const destroyRingLater = () => {
            let scaleVal = 1;
            const anim = () => {
              scaleVal += 12 * dt;
              shockRing.scale.set(scaleVal, scaleVal, 1);
              if (shockRing.material instanceof THREE.Material) {
                shockRing.material.opacity -= 4 * dt;
              }
              if (scaleVal < 5) {
                requestAnimationFrame(anim);
              } else {
                scene.remove(shockRing);
                shockRing.geometry.dispose();
              }
            };
            anim();
          };
          destroyRingLater();

          // Calculate splash distance
          const splashDist = Math.sqrt((pX - eX) * (pX - eX) + (pZ - eZ) * (pZ - eZ));
          if (splashDist <= 4.5) {
            const dmg = Math.floor(character.stats.taijutsu * 0.3) + 12;
            applyDamageToEnemy(dmg);
          }
        } else if (character.id === 'kakashi') {
          // Kakashi: Spawns a physical mud boulder block in front of us that shields incoming projectiles
          const wallGeo = new THREE.BoxGeometry(3, 2, 0.6);
          const wallMat = new THREE.MeshPhongMaterial({ color: 0x78350f, flatShading: true });
          const mudWall = new THREE.Mesh(wallGeo, wallMat);
          
          // Place slightly offset looking towards movement
          mudWall.position.set(pX + Math.sin(playerGroup.rotation.y) * 2, 1, pZ + Math.cos(playerGroup.rotation.y) * 2);
          scene.add(mudWall);

          setTimeout(() => {
            scene.remove(mudWall);
            wallGeo.dispose();
          }, 4000);

          spawnDamageText('MUD WALL!', pX, pZ, 'bg-amber-800 text-white');
        } else if (character.id === 'gaara') {
          // Gaara Sand Bullets (Fires 3 seeking bullets in quick successions!)
          for (let i = 0; i < 3; i++) {
            setTimeout(() => {
              if (stateRef.current.combatFinished) return;
              const sandBall = new THREE.Mesh(new THREE.SphereGeometry(0.3, 4, 4), new THREE.MeshPhongMaterial({ color: 0xd97706 }));
              // Start slightly above
              sandBall.position.set(stateRef.current.playerPosition.x, 1.8, stateRef.current.playerPosition.z);
              scene.add(sandBall);
              
              // Direct vector recalculation
              const ep = stateRef.current.enemyPosition;
              const sp = stateRef.current.playerPosition;
              const dirVectorX = ep.x - sp.x;
              const dirVectorZ = ep.z - sp.z;
              const dirLen = Math.sqrt(dirVectorX * dirVectorX + dirVectorZ * dirVectorZ) || 1;

              activeJutsuProjectiles.push({
                mesh: sandBall,
                velocityRange: {
                  x: (dirVectorX / dirLen) * 14,
                  z: (dirVectorZ / dirLen) * 14
                },
                strength: 15,
                isEnemy: false,
                life: 2.0
              });
            }, i * 180);
          }
        } else if (character.id === 'itachi') {
          // Itachi Fireballs (3 homing fires in quick succession)
          for (let i = 0; i < 3; i++) {
            setTimeout(() => {
              if (stateRef.current.combatFinished) return;
              const fireRing = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 6), new THREE.MeshPhongMaterial({ color: 0xf97316, emissive: 0xe11d48 }));
              fireRing.position.set(stateRef.current.playerPosition.x, 1.4, stateRef.current.playerPosition.z);
              scene.add(fireRing);
              
              const ep = stateRef.current.enemyPosition;
              const sp = stateRef.current.playerPosition;
              const dirVectorX = ep.x - sp.x;
              const dirVectorZ = ep.z - sp.z;
              const dirLen = Math.sqrt(dirVectorX * dirVectorX + dirVectorZ * dirVectorZ) || 1;

              activeJutsuProjectiles.push({
                mesh: fireRing,
                velocityRange: {
                  x: (dirVectorX / dirLen) * 16,
                  z: (dirVectorZ / dirLen) * 16
                },
                strength: Math.floor(character.stats.ninjutsu * 0.1) + 4,
                isEnemy: false,
                life: 2.0
              });
            }, i * 150);
          }
        } else if (character.id === 'rocklee') {
          // Lee: Leaf Hurricane slam ring (Emerald color)
          const leafRing = new THREE.Mesh(
            new THREE.RingGeometry(0.1, 3.5, 12),
            new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
          );
          leafRing.rotation.x = -Math.PI / 2;
          leafRing.position.set(pX, 0.08, pZ);
          scene.add(leafRing);

          const animLee = () => {
            let scaleVal = 1;
            const anim = () => {
              scaleVal += 14 * dt;
              leafRing.scale.set(scaleVal, scaleVal, 1);
              if (leafRing.material instanceof THREE.Material) {
                leafRing.material.opacity -= 4.5 * dt;
              }
              if (scaleVal < 4.5) {
                requestAnimationFrame(anim);
              } else {
                scene.remove(leafRing);
                leafRing.geometry.dispose();
              }
            };
            anim();
          };
          animLee();

          const splashDist = Math.sqrt((pX - eX) * (pX - eX) + (pZ - eZ) * (pZ - eZ));
          if (splashDist <= 4.0) {
            const dmg = Math.floor(character.stats.taijutsu * 0.35) + 8;
            applyDamageToEnemy(dmg);
          }
          spawnDamageText('LEAF HURRICANE!', pX, pZ, 'bg-emerald-600 text-white font-mono font-bold');
        } else if (character.id === 'hinata') {
          // Hinata: Byakugan Strike (Lilac ring, slows enemy speed temporarily)
          const byakuganRing = new THREE.Mesh(
            new THREE.RingGeometry(0.1, 3.2, 16),
            new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
          );
          byakuganRing.rotation.x = -Math.PI / 2;
          byakuganRing.position.set(pX, 0.08, pZ);
          scene.add(byakuganRing);

          const animHinata = () => {
            let scaleVal = 1;
            const anim = () => {
              scaleVal += 12 * dt;
              byakuganRing.scale.set(scaleVal, scaleVal, 1);
              if (byakuganRing.material instanceof THREE.Material) {
                byakuganRing.material.opacity -= 4 * dt;
              }
              if (scaleVal < 4) {
                requestAnimationFrame(anim);
              } else {
                scene.remove(byakuganRing);
                byakuganRing.geometry.dispose();
              }
            };
            anim();
          };
          animHinata();

          const splashDist = Math.sqrt((pX - eX) * (pX - eX) + (pZ - eZ) * (pZ - eZ));
          if (splashDist <= 4.0) {
            const dmg = Math.floor(character.stats.taijutsu * 0.2) + 15;
            applyDamageToEnemy(dmg);
            // Slow down enemy temporarily
            stateRef.current.enemySpeed = Math.max(2, stateRef.current.enemySpeed - 4);
            setTimeout(() => {
              stateRef.current.enemySpeed = config.enemySpeed;
            }, 3000);
          }
          spawnDamageText('BYAKUGAN STRIKE!', pX, pZ, 'bg-violet-600 text-white font-mono');
        }
      }

      // ULTIMATE JUTSU PROCESSOR
      if (stateRef.current.keys.l) {
        stateRef.current.keys.l = false;

        // Visual flash full screen or glowing orb
        const giantSphereGeo = new THREE.SphereGeometry(0.2, 16, 16);
        let ultColor = 0x0ea5e9; // Cyan glowing default
        if (character.id === 'sasuke') ultColor = 0xa855f7; // Purple lightning Chidori
        else if (character.id === 'sakura') ultColor = 0xf43f5e; // Mitotic cherry
        else if (character.id === 'kakashi') ultColor = 0x06b6d4; // Ice blue Lightning Blade
        else if (character.id === 'gaara') ultColor = 0xb45309; // Earthy brown tsunami
        else if (character.id === 'itachi') ultColor = 0xdc2626; // Tsukuyomi crimson red
        else if (character.id === 'rocklee') ultColor = 0x059669; // Inner gates emerald green
        else if (character.id === 'hinata') ultColor = 0x8b5cf6; // Twin lion fists purple-violet

        const giantSphereMat = new THREE.MeshPhongMaterial({
          color: ultColor,
          emissive: ultColor,
          transparent: true,
          opacity: 0.9,
          flatShading: true
        });
        const giantSphere = new THREE.Mesh(giantSphereGeo, giantSphereMat);
        giantSphere.position.set(pX, 1.5, pZ);
        scene.add(giantSphere);

        // Flash expansion animation
        const animateUltimateSlam = () => {
          let sVal = 0.5;
          const uAnim = () => {
            sVal += 15 * dt;
            giantSphere.scale.set(sVal, sVal, sVal);
            giantSphere.position.x = stateRef.current.playerPosition.x;
            giantSphere.position.z = stateRef.current.playerPosition.z;

            if (sVal < 20) {
              requestAnimationFrame(uAnim);
            } else {
              scene.remove(giantSphere);
              giantSphereGeo.dispose();
            }
          };
          uAnim();
        };
        animateUltimateSlam();

        // Calculate huge splash ultimate impact
        const shockDistance = distToPlayer;
        if (shockDistance <= 9.0) {
          const dmg = Math.floor(character.stats.ninjutsu * 0.5) + 35;
          applyDamageToEnemy(dmg);
          stateRef.current.screenShake = 0.8;
          spawnDamageText(`ULTIMATE: ${character.ultimateJutsu.name}!!!!`, eX, eZ, 'bg-amber-500 text-slate-900 font-extrabold text-lg animate-ping');
        } else {
          spawnDamageText('MISSED ULTIMATE!', pX, pZ, 'bg-slate-700 text-slate-250');
        }
      }

      // SHADOW CLONES SUB-AI LOOP
      for (let i = activeShadowClones.length - 1; i >= 0; i--) {
        const clData = activeShadowClones[i];
        clData.life -= dt;
        if (clData.life <= 0) {
          scene.remove(clData.group);
          activeShadowClones.splice(i, 1);
          continue;
        }

        // Direct clone to run at enemy & throw tiny punches
        const clX = clData.group.position.x;
        const clZ = clData.group.position.z;
        const clDiffX = eX - clX;
        const clDiffZ = eZ - clZ;
        const clDist = Math.sqrt(clDiffX * clDiffX + clDiffZ * clDiffZ);

        clData.group.rotation.y = Math.atan2(clDiffX, clDiffZ);
        if (clDist > 1.2) {
          clData.group.position.x += (clDiffX / clDist) * 7 * dt;
          clData.group.position.z += (clDiffZ / clDist) * 7 * dt;
        } else {
          // Explode deals small persistent melee punches to target
          if (Math.random() < 0.2) {
            applyDamageToEnemy(4);
            sfx.playWhoosh();
            spawnDamageText('PUNCH!', eX, eZ, 'bg-sky-400 text-slate-900 text-xs');
          }
        }
      }

      // UPDATE PROJECTILES POSITIONS & DAMAGE DETECTION
      for (let i = activeJutsuProjectiles.length - 1; i >= 0; i--) {
        const proj = activeJutsuProjectiles[i];
        proj.life -= dt;

        if (proj.life <= 0) {
          scene.remove(proj.mesh);
          proj.mesh.geometry.dispose();
          activeJutsuProjectiles.splice(i, 1);
          continue;
        }

        // Advanced position translation
        proj.mesh.position.x += proj.velocityRange.x * dt;
        proj.mesh.position.z += proj.velocityRange.z * dt;

        // Collision Check
        const curProjX = proj.mesh.position.x;
        const curProjZ = proj.mesh.position.z;

        if (proj.isEnemy) {
          // Collides with player?
          const hitDist = Math.sqrt((curProjX - pX) * (curProjX - pX) + (curProjZ - pZ) * (curProjZ - pZ));
          if (hitDist <= 1.3) {
            // Player struck!
            const hpLeft = Math.max(0, stateRef.current.playerHp - proj.strength);
            stateRef.current.playerHp = hpLeft;
            setPlayerHp(hpLeft);
            
            spawnDamageText(`-${proj.strength} HP`, pX, pZ, 'bg-orange-600 text-white');
            sfx.playHit();
            stateRef.current.screenShake = 0.2;

            scene.remove(proj.mesh);
            proj.mesh.geometry.dispose();
            activeJutsuProjectiles.splice(i, 1);

            if (hpLeft <= 0) {
              stateRef.current.combatFinished = true;
              setCombatFinished('lose');
              onDefeat();
            }
            continue;
          }
        } else {
          // Collides with Enemy?
          const hitDist = Math.sqrt((curProjX - eX) * (curProjX - eX) + (curProjZ - pZ) * (curProjZ - pZ)); // Wait! It must be clashing against enemy z! Typo checked: (curProjZ - eZ)
          const properHitDist = Math.sqrt((curProjX - eX) * (curProjX - eX) + (curProjZ - eZ) * (curProjZ - eZ));
          
          if (properHitDist <= 1.5) {
            applyDamageToEnemy(proj.strength);
            
            scene.remove(proj.mesh);
            proj.mesh.geometry.dispose();
            activeJutsuProjectiles.splice(i, 1);
            continue;
          }
        }
      }

      // FLOATING TRANSCRIPTIONS POSITIONING OVERLAY
      for (let i = floatsActive.length - 1; i >= 0; i--) {
        const float = floatsActive[i];
        float.life -= dt;
        if (float.life <= 0) {
          if (float.element.parentNode) {
            float.element.parentNode.removeChild(float.element);
          }
          floatsActive.splice(i, 1);
          continue;
        }

        // Float upwards
        float.y += dt * 3.5;

        // Convert world-coordinates (x, y, z) into 2D Screen dimensions!
        const vector = new THREE.Vector3(float.x, float.y, float.z);
        vector.project(camera);

        const cx = (vector.x * .5 + .5) * width;
        const cy = (-(vector.y * .5) + .5) * height;

        float.element.style.left = `${cx}px`;
        float.element.style.top = `${cy}px`;
        float.element.style.opacity = `${float.life}`;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    // Helper handler to subtract health & trigger victory mechanics
    const applyDamageToEnemy = (val: number) => {
      const nextHp = Math.max(0, stateRef.current.enemyHp - val);
      stateRef.current.enemyHp = nextHp;
      setEnemyHp(nextHp);
      
      spawnDamageText(`-${val} DMG`, stateRef.current.enemyPosition.x, stateRef.current.enemyPosition.z, 'bg-amber-300 text-slate-900 border border-yellow-500 text-base scale-110 font-bold');
      sfx.playHit();

      // Check win condition
      if (nextHp <= 0) {
        stateRef.current.combatFinished = true;
        setCombatFinished('win');
        setTimeout(() => {
          onVictory(config.rewards.xp, config.rewards.ninjutsuUp);
        }, 1500);
      }
    };

    // Initialize render
    gameLoop();

    // 9. Clean-up WebGL Context correctly to guard sandbox from CPU bottlenecks
    return () => {
      cancelAnimationFrame(animationFrameId);
      
      // Remove any lingering floating layout div elements
      floatsActive.forEach(f => {
        if (f.element.parentNode) f.element.parentNode.removeChild(f.element);
      });

      // Clear memory buffers
      groundGeo.dispose();
      groundMat.dispose();
      boundaryGeo.dispose();
      boundaryMat.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      headGeo.dispose();
      headMat.dispose();
      hairMat.dispose();
      headbandGeo.dispose();
      headbandMat.dispose();
      metalPlateGeo.dispose();
      metalPlateMat.dispose();
      fistGeo.dispose();
      fistMat.dispose();
      legGeo.dispose();
      legMat.dispose();
      enemyBodyGeo.dispose();
      enemyBodyMat.dispose();
      enemyHeadGeo.dispose();
      enemyHeadMat.dispose();
      enemyHairGeo.dispose();
      enemyHairMat.dispose();

      activeShadowClones.forEach(cl => {
        scene.remove(cl.group);
      });

      activeJutsuProjectiles.forEach(pr => {
        scene.remove(pr.mesh);
        pr.mesh.geometry.dispose();
      });

      renderer.dispose();
    };
  }, [config, character]);

  // Player HP Color Helper
  const getHpColor = (percent: number) => {
    if (percent > 60) return 'bg-emerald-500';
    if (percent > 25) return 'bg-amber-500';
    return 'bg-rose-600 animate-pulse';
  };

  return (
    <div id={`arena-screen-${config.id}`} className="relative w-full h-[620px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col md:flex-row font-sans">
      
      {/* ThreeJS Container */}
      <div ref={containerRef} className="relative flex-1 h-[420px] md:h-full bg-slate-900">
        <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" id="shinobi-canvas-stage" />

        {/* TOP HUD ROW */}
        <div className="absolute top-4 inset-x-4 flex justify-between items-start pointer-events-none z-10">
          
          {/* Active Side: Player */}
          <div className="bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-700/60 max-w-[180px] md:max-w-[240px] pointer-events-auto shadow-md">
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`w-3 h-3 rounded-full ${character.id === 'naruto' ? 'bg-orange-500' : character.id === 'sasuke' ? 'bg-indigo-500' : character.id === 'sakura' ? 'bg-pink-500' : character.id === 'kakashi' ? 'bg-slate-400' : character.id === 'gaara' ? 'bg-amber-600' : character.id === 'itachi' ? 'bg-red-500' : character.id === 'rocklee' ? 'bg-emerald-500' : 'bg-violet-500'}`} />
              <p className="text-xs font-bold text-white tracking-wide uppercase truncate">{character.fullName}</p>
            </div>
            
            {/* HP Bar */}
            <div className="mb-2">
              <div className="flex justify-between text-[10px] text-slate-300 font-mono mb-0.5">
                <span>HEALTH</span>
                <span className="font-bold">{playerHp}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5">
                <div className={`h-full rounded-full transition-all duration-300 ${getHpColor(playerHp)}`} style={{ width: `${playerHp}%` }} />
              </div>
            </div>

            {/* Chakra Bar */}
            <div>
              <div className="flex justify-between text-[10px] text-sky-300 font-mono mb-0.5">
                <span>CHAKRA</span>
                <span className="font-bold">{playerChakra}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-sky-500 rounded-full transition-all duration-300" style={{ width: `${playerChakra}%` }} />
              </div>
            </div>
          </div>

          {/* Center Title overlay indicators */}
          <div className="hidden md:flex flex-col items-center bg-slate-900/40 px-3 py-1.5 rounded-full backdrop-blur-sm border border-slate-700/30">
            <p className="text-[10px] text-amber-500 font-mono tracking-widest uppercase">STORY POV MISSION</p>
            <p className="text-xs font-bold text-slate-100 uppercase tracking-tight">{config.title}</p>
          </div>

          {/* Opposite Side: Opponent Enemy */}
          <div className="bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-700/60 max-w-[180px] md:max-w-[240px] pointer-events-auto text-right shadow-md">
            <div className="flex items-center justify-end gap-2 mb-1.5 font-bold">
              <p className="text-xs text-rose-300 tracking-wide uppercase truncate">{config.enemyName}</p>
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
            </div>

            {/* Enemy HP */}
            <div>
              <div className="flex justify-between text-[10px] text-slate-300 font-mono mb-0.5">
                <span>ENEMY BOSS</span>
                <span className="font-bold">{enemyHp} / {enemyMaxHp}</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5">
                <div className="h-full bg-rose-600 rounded-full transition-all duration-150" style={{ width: `${(enemyHp / enemyMaxHp) * 100}%` }} />
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM FLOATING CONTROL TUTORIAL OVERLAYS */}
        <div className="absolute bottom-4 left-4 pointer-events-auto bg-slate-900/80 hover:bg-slate-900/90 transition-colors px-3 py-2 rounded-lg border border-slate-700/40 text-[10px] text-slate-300 leading-relaxed font-mono z-10 max-w-[200px] shadow-lg backdrop-blur-sm">
          <p className="text-amber-500 font-bold mb-1 border-b border-slate-700/50 pb-0.5">KEYBOARD BINDINGS</p>
          <p><kbd className="bg-slate-800 px-1 rounded text-white">W,A,S,D</kbd> : Run movement</p>
          <p><kbd className="bg-slate-800 px-1 rounded text-white">Space</kbd> : Flash Dodge Speed</p>
          <p><kbd className="bg-slate-800 px-1 rounded text-white">J Key</kbd> : Basic physical punch</p>
          <p><kbd className="bg-slate-800 px-1 rounded text-white">K Key</kbd> : {character.signatureJutsu.name}</p>
          <p><kbd className="bg-slate-800 px-1 rounded text-white">L Key</kbd> : {character.ultimateJutsu.name}</p>
        </div>

        {/* SYSTEM ACTIONS PANEL */}
        <div className="absolute bottom-4 right-4 z-10 flex gap-2 pointer-events-auto">
          <button
            onClick={toggleSound}
            title={soundOn ? 'Mute Sound' : 'Enable Sound'}
            className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/50 rounded-full text-slate-300 hover:text-white transition-colors backdrop-blur-sm"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={onExit}
            className="px-3 py-1 bg-slate-950 hover:bg-slate-900 text-[11px] font-mono border border-slate-800 hover:border-slate-700 rounded-full text-slate-300 transition-colors"
          >
            Retreat
          </button>
        </div>

        {/* INTERSTITIAL CELEBRATORY SCREEN */}
        {combatFinished === 'win' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col justify-center items-center p-6 z-40 animate-fade-in text-center">
            <Trophy className="w-16 h-16 text-yellow-500 mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold font-sans text-yellow-400 tracking-wider">MISSION COMPLETED!</h3>
            <p className="text-slate-200 mt-2 max-w-sm text-sm">
              You fought magnificently! You successfully executed key combat moves of the shinobi legacy as <span className="font-bold text-amber-400">{character.name}</span>.
            </p>
            <div className="mt-4 bg-slate-900 px-4 py-2.5 rounded-lg border border-slate-800 flex gap-4 text-xs font-mono">
              <p className="text-slate-300">XP REWARD: <span className="text-emerald-400 font-bold">+{config.rewards.xp}</span></p>
              <p className="text-slate-300">NINJUTSU INTEL: <span className="text-cyan-400 font-bold">+{config.rewards.ninjutsuUp}</span></p>
            </div>
            <p className="text-[10px] text-slate-400 mt-4 animate-pulse">Syncing back to the story arc POV progression...</p>
          </div>
        )}

        {combatFinished === 'lose' && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col justify-center items-center p-6 z-40 text-center">
            <Skull className="w-16 h-16 text-rose-600 mb-4 animate-pulse" />
            <h3 className="text-2xl font-bold text-rose-500 tracking-wider uppercase font-sans">K.O. — RETREAT TO RECOVERY</h3>
            <p className="text-slate-300 mt-2 text-sm max-w-sm">
              Your chakra disintegrated under the opponent\'s devastating attacks. Do not weep—true shinobi find power in rising from defeat.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-xs text-white font-bold tracking-wider uppercase rounded-lg shadow-lg flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
              <button
                onClick={onExit}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-bold tracking-wider uppercase rounded-lg border border-slate-700 transition"
              >
                Close Arena
              </button>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT ACTION DASHBOARD PANEL / MOBILE CONTROL DECK */}
      <div className="w-full md:w-[280px] bg-slate-950 border-t md:border-t-0 md:border-l border-slate-800/80 p-4 flex flex-col justify-between select-none">
        <div>
          <div className="border-b border-slate-800 pb-3 mb-3">
            <span className="text-[9px] text-sky-400 font-mono font-bold tracking-widest uppercase">SHINOBI CORE ENGINE</span>
            <h4 className="text-sm font-semibold text-white uppercase">{character.name}'s Battle Board</h4>
          </div>

          <div className="space-y-4">
            
            {/* Control panel: Dynamic tactile tap keys for touchscreens */}
            <div>
              <p className="text-[10px] text-slate-400 mb-2 font-mono uppercase tracking-wider">Tactical Jutsu Actions</p>
              
              <div className="grid grid-cols-2 gap-2">
                
                {/* Normal Punch */}
                <button
                  onClick={triggerNormalAttack}
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg flex flex-col items-center justify-center text-center transition-all group active:scale-95"
                >
                  <div className="p-1 bg-slate-800 group-hover:bg-slate-700 rounded-full text-slate-300 mb-1">
                    <Sword className="w-3.5 h-3.5 text-slate-300" />
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase">Strike</span>
                  <span className="text-[8px] text-slate-500 font-mono">Cooldown: 0</span>
                </button>

                {/* Dash Dodge */}
                <button
                  onMouseDown={() => { stateRef.current.keys.space = true; }}
                  onMouseUp={() => { stateRef.current.keys.space = false; }}
                  onTouchStart={() => { stateRef.current.keys.space = true; }}
                  onTouchEnd={() => { stateRef.current.keys.space = false; }}
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg flex flex-col items-center justify-center text-center transition-all group active:scale-95"
                >
                  <div className="p-1 bg-slate-800 group-hover:bg-slate-700 rounded-full text-slate-300 mb-1">
                    <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase">DASH DODGE</span>
                  <span className="text-[8px] text-slate-500 font-mono">Hold space</span>
                </button>

              </div>
            </div>

            {/* Special Ninjutsu Panel */}
            <div className="space-y-2">
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Ninjutsu Scrolls</p>
              
              {/* Signature Jutsu */}
              <button
                disabled={sigCooldown > 0 || playerChakra < character.signatureJutsu.chakraCost}
                onClick={triggerSignatureJutsu}
                className="w-full text-left p-3 rounded-lg border transition-all text-xs flex justify-between items-center bg-slate-900/60 hover:bg-slate-900 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
                style={{ borderColor: sigCooldown > 0 ? '#334155' : character.signatureJutsu.color }}
              >
                <div>
                  <p className="font-bold text-white uppercase flex items-center gap-1">
                    <Flame className="w-3 h-3 text-red-400" />
                    {character.signatureJutsu.name}
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5 line-clamp-1">{character.signatureJutsu.description}</p>
                </div>
                <div className="text-right">
                  {sigCooldown > 0 ? (
                    <span className="px-1.5 py-0.5 bg-slate-800 text-[10px] text-slate-400 font-mono rounded">
                      {Math.ceil(sigCooldown)}s
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.5 bg-sky-950/60 text-[10px] text-sky-400 font-bold font-mono rounded border border-sky-800/40">
                      {character.signatureJutsu.chakraCost}C
                    </span>
                  )}
                </div>
              </button>

              {/* Ultimate Jutsu */}
              <button
                disabled={ultCooldown > 0 || playerChakra < character.ultimateJutsu.chakraCost}
                onClick={triggerUltimateJutsu}
                className="w-full text-left p-3 rounded-lg border transition-all text-xs flex justify-between items-center bg-slate-900/60 hover:bg-slate-900 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
                style={{ borderColor: ultCooldown > 0 ? '#334155' : character.ultimateJutsu.color }}
              >
                <div>
                  <p className="font-bold uppercase text-yellow-400 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-yellow-500 animate-pulse" />
                    {character.ultimateJutsu.name}
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5 line-clamp-1">{character.ultimateJutsu.description}</p>
                </div>
                <div className="text-right">
                  {ultCooldown > 0 ? (
                    <span className="px-1.5 py-0.5 bg-slate-800 text-[10px] text-slate-400 font-mono rounded">
                      {Math.ceil(ultCooldown)}s
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.5 bg-yellow-950/60 text-[10px] text-yellow-500 font-bold font-mono rounded border border-yellow-800/40">
                      {character.ultimateJutsu.chakraCost}C
                    </span>
                  )}
                </div>
              </button>

            </div>

          </div>
        </div>

        {/* Directional Pad helper (For clicks & touches) */}
        <div className="mt-4 pt-3 border-t border-slate-800/80">
          <p className="text-[9px] text-slate-500 text-center font-mono uppercase mb-2">Virtual Analog Steer</p>
          <div className="flex flex-col items-center gap-1.5 select-none pointer-events-auto">
            
            {/* UP button */}
            <button
              onMouseDown={() => { stateRef.current.keys.w = true; }}
              onMouseUp={() => { stateRef.current.keys.w = false; }}
              onTouchStart={() => { stateRef.current.keys.w = true; }}
              onTouchEnd={() => { stateRef.current.keys.w = false; }}
              onMouseLeave={() => { stateRef.current.keys.w = false; }}
              className="w-10 h-10 bg-slate-900 border border-slate-800 hover:bg-slate-800 active:bg-slate-700 rounded-lg text-slate-400 font-bold flex items-center justify-center transition-all shadow"
            >
              ▲
            </button>

            <div className="flex gap-4">
              
              {/* LEFT button */}
              <button
                onMouseDown={() => { stateRef.current.keys.a = true; }}
                onMouseUp={() => { stateRef.current.keys.a = false; }}
                onTouchStart={() => { stateRef.current.keys.a = true; }}
                onTouchEnd={() => { stateRef.current.keys.a = false; }}
                onMouseLeave={() => { stateRef.current.keys.a = false; }}
                className="w-10 h-10 bg-slate-900 border border-slate-800 hover:bg-slate-800 active:bg-slate-700 rounded-lg text-slate-400 font-bold flex items-center justify-center transition-all shadow"
              >
                ◀
              </button>

              <div className="w-10 h-10 bg-slate-950 border border-slate-850 rounded-full flex items-center justify-center text-[10px] font-mono text-slate-600 uppercase">
                Run
              </div>

              {/* RIGHT button */}
              <button
                onMouseDown={() => { stateRef.current.keys.d = true; }}
                onMouseUp={() => { stateRef.current.keys.d = false; }}
                onTouchStart={() => { stateRef.current.keys.d = true; }}
                onTouchEnd={() => { stateRef.current.keys.d = false; }}
                onMouseLeave={() => { stateRef.current.keys.d = false; }}
                className="w-10 h-10 bg-slate-900 border border-slate-800 hover:bg-slate-800 active:bg-slate-700 rounded-lg text-slate-400 font-bold flex items-center justify-center transition-all shadow"
              >
                ▶
              </button>

            </div>

            {/* DOWN button */}
            <button
              onMouseDown={() => { stateRef.current.keys.s = true; }}
              onMouseUp={() => { stateRef.current.keys.s = false; }}
              onTouchStart={() => { stateRef.current.keys.s = true; }}
              onTouchEnd={() => { stateRef.current.keys.s = false; }}
              onMouseLeave={() => { stateRef.current.keys.s = false; }}
              className="w-10 h-10 bg-slate-900 border border-slate-800 hover:bg-slate-800 active:bg-slate-700 rounded-lg text-slate-400 font-bold flex items-center justify-center transition-all shadow"
            >
              ▼
            </button>

          </div>
        </div>

      </div>

    </div>
  );
}
