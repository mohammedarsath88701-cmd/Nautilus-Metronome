(() => {
  'use strict';

  // DOM References
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const metroCanvas = document.getElementById('metronome-canvas');
  const metroCtx = metroCanvas.getContext('2d');

  const hudEl = document.getElementById('hud');
  const metroHudEl = document.getElementById('metronome-hud');
  const titleOverlay = document.getElementById('title-overlay');
  const stageSelectOverlay = document.getElementById('stage-select-overlay');
  const levelsOverlay = document.getElementById('levels-overlay');
  const instructionsOverlay = document.getElementById('instructions-overlay');
  const pauseOverlay = document.getElementById('pause-overlay');
  const gameoverOverlay = document.getElementById('gameover-overlay');
  const levelCompleteOverlay = document.getElementById('level-complete-overlay');
  const levelCompleteTitle = document.getElementById('level-complete-title');
  const levelCompleteSubtitle = document.getElementById('level-complete-subtitle');

  const hudScore = document.getElementById('hud-score');
  const hudCoins = document.getElementById('hud-coins');
  const hudCombo = document.getElementById('hud-combo');
  const comboPill = document.getElementById('combo-pill');
  const hudLevelNumber = document.getElementById('hud-level-number');
  const hudLevel = document.getElementById('hud-level');
  const hudTimer = document.getElementById('hud-timer');
  const hudObjective = document.getElementById('hud-objective');
  const hudObjectiveText = document.getElementById('hud-objective-text');
  const hudDepth = document.getElementById('hud-depth');
  const hudBpm = document.getElementById('hud-bpm');
  const healthTrack = document.getElementById('health-track');
  const healthFill = document.getElementById('health-fill');
  const healthText = document.getElementById('health-text');

  const titleBest = document.getElementById('title-best');
  const titleZoneName = document.getElementById('title-zone-name');
  const titleZoneBpm = document.getElementById('title-zone-bpm');
  const titleZoneDot = document.getElementById('title-zone-dot');
  const titlePlayerSpacer = document.querySelector('.spacer-for-player');

  const gameoverZone = document.getElementById('gameover-zone');
  const finalScore = document.getElementById('final-score');
  const finalBest = document.getElementById('final-best');
  const finalDepth = document.getElementById('final-depth');
  const finalCombo = document.getElementById('final-combo');
  const finalPerfect = document.getElementById('final-perfect');
  const levelCompleteScore = document.getElementById('level-complete-score');
  const levelCompleteCoins = document.getElementById('level-complete-coins');

  const btnStart = document.getElementById('btn-start');
  const btnLevel1 = document.getElementById('btn-level1');
  const btnLevel2 = document.getElementById('btn-level2');
  const btnLevel3 = document.getElementById('btn-level3');
  const btnLevels = document.getElementById('btn-levels');
  const btnZones = document.getElementById('btn-zones');
  const btnInstructions = document.getElementById('btn-instructions');
  const btnSoundMenu = document.getElementById('btn-sound-menu');
  const soundMenuLabel = document.getElementById('sound-menu-label');
  const soundStatePill = document.getElementById('sound-state-pill');

  const btnLevelsBack = document.getElementById('btn-levels-back');
  const btnLevelsPlay = document.getElementById('btn-levels-play');
  const btnStageSelectBack = document.getElementById('btn-stage-select-back');
  const btnStageSelectEndless = document.getElementById('btn-stage-select-endless');
  const level2Status = document.getElementById('level2-status');
  const level3Status = document.getElementById('level3-status');
  const levelCards = Array.from(document.querySelectorAll('.level-card'));

  const btnInstructionsBack = document.getElementById('btn-instructions-back');
  const btnInstructionsPlay = document.getElementById('btn-instructions-play');

  const btnPause = document.getElementById('btn-pause');
  const btnResume = document.getElementById('btn-resume');
  const btnRestartPause = document.getElementById('btn-restart-pause');
  const btnMenuPause = document.getElementById('btn-menu-pause');
  const btnRetry = document.getElementById('btn-retry');
  const btnTitle = document.getElementById('btn-title');
  const btnStageRetry = document.getElementById('btn-stage-retry');
  const btnLevelCompleteNext = document.getElementById('btn-level-complete-next');
  const btnLevelCompleteEndless = document.getElementById('btn-level-complete-endless');
  const btnLevelCompleteTitle = document.getElementById('btn-level-complete-title');

  const muteButtons = [
    document.getElementById('btn-mute-hud'),
    document.getElementById('btn-mute-title'),
    btnSoundMenu,
  ];

  // Ocean Zones / Level Configurations
  const LEVELS = {
    reef: {
      id: 'reef',
      name: 'Sunlit Reef',
      startBpm: 78,
      maxBpm: 98,
      bpmStepDepth: 85,
      scoreMult: 0.8,
      hazardSpeedMult: 0.82,
      hazardIntervalMult: 1.28,
      pearlIntervalMult: 0.88,
      dotColor: '#6cf7e6',
      palette: {
        top: '#17758c',
        mid1: '#0c4b63',
        mid2: '#062c40',
        bottom: '#021521',
        surface: '150, 255, 244',
        ray: '162, 255, 248',
        caustic: '175, 255, 248',
        waveTop: '#9efcf4',
        waveMid: '#2cb3c2',
        farRidge: '#073647',
        nearRidge: '#031e2b',
        rockDark: '#072a36',
        rockMid: '#114d5e',
        rockRim: '#4ee6dc',
        platformTop: '#3e8c96',
        platformFace: '#163f4c',
        platformEdge: '#7af7e8',
        runeColor: '255, 224, 140',
        coralColors: ['#ff8a80', '#ffbe76', '#5cf2d6'],
        lightColors: ['108, 247, 230', '255, 222, 138', '132, 255, 212'],
        kelpHue: 162,
        fishColor: 'rgba(12, 74, 92, 0.55)',
      },
    },
    twilight: {
      id: 'twilight',
      name: 'Twilight Shelf',
      startBpm: 90,
      maxBpm: 122,
      bpmStepDepth: 75,
      scoreMult: 1.0,
      hazardSpeedMult: 1.0,
      hazardIntervalMult: 1.0,
      pearlIntervalMult: 1.0,
      dotColor: '#5cf2e2',
      palette: {
        top: '#0a3a4f',
        mid1: '#062538',
        mid2: '#031524',
        bottom: '#010912',
        surface: '116, 240, 232',
        ray: '130, 246, 238',
        caustic: '112, 238, 232',
        waveTop: '#76f2e8',
        waveMid: '#1b7a91',
        farRidge: '#041d2c',
        nearRidge: '#02101a',
        rockDark: '#041724',
        rockMid: '#0c3045',
        rockRim: '#3fd8d2',
        platformTop: '#245869',
        platformFace: '#0c2736',
        platformEdge: '#5cf2e2',
        runeColor: '255, 217, 138',
        coralColors: ['#4ae3d2', '#ff8aa1', '#94b8ff'],
        lightColors: ['92, 242, 226', '255, 217, 138', '128, 198, 255'],
        kelpHue: 168,
        fishColor: 'rgba(5, 34, 50, 0.55)',
      },
    },
    hadal: {
      id: 'hadal',
      name: 'Hadal Trench',
      startBpm: 108,
      maxBpm: 140,
      bpmStepDepth: 65,
      scoreMult: 1.5,
      hazardSpeedMult: 1.26,
      hazardIntervalMult: 0.78,
      pearlIntervalMult: 0.94,
      dotColor: '#c67eff',
      palette: {
        top: '#1a1b47',
        mid1: '#0e1333',
        mid2: '#060a1f',
        bottom: '#02030c',
        surface: '162, 132, 255',
        ray: '158, 128, 255',
        caustic: '168, 134, 255',
        waveTop: '#bfa0ff',
        waveMid: '#4c3a9e',
        farRidge: '#0b0e26',
        nearRidge: '#040614',
        rockDark: '#08091a',
        rockMid: '#1a1d42',
        rockRim: '#b37dff',
        platformTop: '#312b63',
        platformFace: '#141230',
        platformEdge: '#c67eff',
        runeColor: '92, 242, 226',
        coralColors: ['#c67eff', '#ff75c3', '#5cf2e2'],
        lightColors: ['198, 126, 255', '92, 242, 226', '255, 130, 210'],
        kelpHue: 252,
        fishColor: 'rgba(18, 16, 52, 0.62)',
      },
    },
  };

  const LEVEL_THREE_CONFIG = {
    ...LEVELS.hadal,
    startBpm: 142,
    maxBpm: 178,
    bpmStepDepth: 42,
    scoreMult: 1.9,
    hazardSpeedMult: 1.55,
    hazardIntervalMult: 0.62,
  };

  // Persistent Settings & Best Score
  const BEST_KEY = 'abyssal_metronome_best_v1';
  const LEVEL_KEY = 'abyssal_metronome_level_v1';
  const MUTE_KEY = 'abyssal_metronome_muted_v1';
  const LEVEL_TWO_UNLOCK_KEY = 'abyssal_metronome_level2_unlocked_v1';
  const LEVEL_THREE_UNLOCK_KEY = 'abyssal_metronome_level3_unlocked_v1';
  const LEVEL_ONE_COIN_TARGET = 5;
  const LEVEL_TWO_COIN_TARGET = 8;
  const LEVEL_THREE_COIN_TARGET = 10;

  let bestScore = 0;
  let selectedLevelId = 'twilight';
  let runType = 'endless';
  let level2Unlocked = false;
  let level3Unlocked = false;
  let savedMuted = false;
  try {
    bestScore = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0;
    const lvl = localStorage.getItem(LEVEL_KEY);
    if (lvl && LEVELS[lvl]) selectedLevelId = lvl;
    level2Unlocked = localStorage.getItem(LEVEL_TWO_UNLOCK_KEY) === '1';
    level3Unlocked = localStorage.getItem(LEVEL_THREE_UNLOCK_KEY) === '1';
    savedMuted = localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    // Ignore storage access errors
  }

  function currentLevel() {
    if (runType === 'level1') return LEVELS.reef;
    if (runType === 'level2') return LEVELS.hadal;
    if (runType === 'level3') return LEVEL_THREE_CONFIG;
    return LEVELS[selectedLevelId] || LEVELS.twilight;
  }

  function stageCoinTarget() {
    if (runType === 'level1') return LEVEL_ONE_COIN_TARGET;
    if (runType === 'level2') return LEVEL_TWO_COIN_TARGET;
    if (runType === 'level3') return LEVEL_THREE_COIN_TARGET;
    return 0;
  }

  function updateLevel2UnlockUi() {
    btnLevel2.disabled = !level2Unlocked;
    btnLevel2.setAttribute('aria-disabled', String(!level2Unlocked));
    btnLevel2.title = level2Unlocked ? 'Play Level 2' : 'Complete Level 1 to unlock';
    level2Status.textContent = level2Unlocked ? 'Ready' : 'Locked';
    btnLevel2.classList.toggle('locked', !level2Unlocked);
  }

  function updateLevel3UnlockUi() {
    btnLevel3.disabled = !level3Unlocked;
    btnLevel3.setAttribute('aria-disabled', String(!level3Unlocked));
    btnLevel3.title = level3Unlocked ? 'Play Level 3' : 'Complete Level 2 to unlock';
    level3Status.textContent = level3Unlocked ? 'Ready' : 'Locked';
    btnLevel3.classList.toggle('locked', !level3Unlocked);
  }

  titleBest.textContent = bestScore.toLocaleString();

  // Viewport sizing
  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mw = 280;
    const mh = 84;
    metroCanvas.width = Math.floor(mw * dpr);
    metroCanvas.height = Math.floor(mh * dpr);
    metroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    rebuildScenery();
  }

  // Web Audio Synthesizer (zero external assets)
  const audio = {
    ctx: null,
    muted: savedMuted,
    ambientGain: null,
    masterGain: null,
    ambientTimer: null,
    ensure() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);
        this.startAmbient();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => { });
      }
    },
    toggleMute() {
      this.muted = !this.muted;
      try {
        localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.03);
      }
      updateMuteIcons();
      if (!this.muted) {
        this.ensure();
        this.playUiClick(620);
      }
    },
    startAmbient() {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      const currentLfo = this.ctx.createOscillator();
      const currentDepth = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(55, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(82.41, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(190, now);

      gain.gain.setValueAtTime(0.035, now);
      currentLfo.type = 'sine';
      currentLfo.frequency.setValueAtTime(0.07, now);
      currentDepth.gain.setValueAtTime(70, now);

      osc1.connect(filter);
      osc2.connect(filter);
      currentLfo.connect(currentDepth);
      currentDepth.connect(filter.frequency);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc1.start();
      osc2.start();
      currentLfo.start();
      this.ambientGain = gain;

      const notes = [146.83, 174.61, 196, 220, 261.63, 220, 196, 174.61, 130.81];
      let noteIndex = 0;
      const playNextNote = () => {
        if (!this.ctx || this.ctx.state === 'closed') return;
        if (!this.muted && this.ctx.state === 'running') {
          this.playTone(notes[noteIndex % notes.length], 1.9, 0.035);
          this.playTone(notes[noteIndex % notes.length] * 1.5, 1.3, 0.009, 'sine', 0.08);
        }
        noteIndex += 1;
        this.ambientTimer = window.setTimeout(playNextNote, 2300);
      };
      this.ambientTimer = window.setTimeout(playNextNote, 650);
    },
    playTone(freq, duration, volume, waveform = 'sine', delay = 0, endFreq = freq) {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const start = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = waveform;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration * 0.75);
      }
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + Math.min(0.025, duration * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    },
    playJump(isDoubleJump = false) {
      this.playTone(isDoubleJump ? 480 : 330, 0.2, 0.11, 'sine', 0, isDoubleJump ? 760 : 540);
      this.playTone(isDoubleJump ? 220 : 165, 0.16, 0.045, 'triangle', 0.02, 320);
    },
    playCoin(combo) {
      const notes = [659.25, 783.99, 880, 987.77, 1174.66, 1318.51];
      const note = notes[Math.min(combo, notes.length - 1)];
      this.playTone(note, 0.2, 0.13, 'sine', 0, note * 1.24);
      this.playTone(note * 1.5, 0.25, 0.055, 'sine', 0.035, note * 1.75);
    },
    playEnemyHit() {
      this.playTone(180, 0.34, 0.2, 'triangle', 0, 58);
      this.playTone(112, 0.26, 0.08, 'sine', 0.04, 52);
    },
    playEnemyStomp() {
      this.playTone(260, 0.15, 0.13, 'triangle', 0, 95);
      this.playTone(620, 0.18, 0.075, 'sine', 0.035, 310);
    },
    playWin() {
      [523.25, 659.25, 783.99, 1046.5].forEach((note, index) => {
        this.playTone(note, 0.55, 0.12, 'sine', index * 0.13);
      });
      this.playTone(523.25, 0.85, 0.06, 'sine', 0.42);
      this.playTone(659.25, 0.85, 0.06, 'sine', 0.42);
    },
    playGameOver() {
      [392, 311.13, 233.08].forEach((note, index) => {
        this.playTone(note, 0.58, 0.13, 'triangle', index * 0.17, note * 0.76);
      });
      this.playTone(116.54, 0.8, 0.1, 'sine', 0.2, 58.27);
    },
    playUiClick(freq = 510) {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.32, now + 0.065);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    },
    playTick(isDownbeat) {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      const baseFreq = isDownbeat ? 520 : 370;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, now + 0.075);

      gain.gain.setValueAtTime(isDownbeat ? 0.2 : 0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.1);
    },
    playPulse(quality) {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      if (quality === 'perfect') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(293.66, now);
        osc2.frequency.exponentialRampToValueAtTime(196, now + 0.28);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      } else if (quality === 'good') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.14);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(220, now);
        osc2.frequency.exponentialRampToValueAtTime(160, now + 0.22);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(140, now);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      }

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.45);
      osc2.stop(now + 0.45);
    },
    playCollect(combo) {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const scale = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0, 987.77];
      const freq = scale[Math.min(combo, scale.length - 1)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.14);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.28);
    },
    playShatter() {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.18);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.22);
    },
  };

  function updateMuteIcons() {
    for (const btn of muteButtons) {
      if (!btn) continue;
      const onIcon = btn.querySelector('.icon-sound-on');
      const offIcon = btn.querySelector('.icon-sound-off');
      if (onIcon && offIcon) {
        onIcon.classList.toggle('hidden', audio.muted);
        offIcon.classList.toggle('hidden', !audio.muted);
      }
      btn.setAttribute('aria-pressed', String(audio.muted));
    }

    if (btnSoundMenu) {
      btnSoundMenu.classList.toggle('muted', audio.muted);
    }
    if (soundMenuLabel) {
      soundMenuLabel.textContent = audio.muted ? 'Sound: Off' : 'Sound: On';
    }
    if (soundStatePill) {
      soundStatePill.textContent = audio.muted ? 'OFF' : 'ON';
    }
  }

  function applyLevelSelection(levelId, playChime = false) {
    if (!LEVELS[levelId]) return;
    selectedLevelId = levelId;
    const lvl = currentLevel();
    try {
      localStorage.setItem(LEVEL_KEY, levelId);
    } catch {
      // Ignore storage errors
    }

    levelCards.forEach((card) => {
      const isSelected = card.dataset.level === levelId;
      card.classList.toggle('selected', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
    });

    titleZoneName.textContent = lvl.name;
    titleZoneBpm.textContent = `${lvl.startBpm} BPM`;
    titleZoneDot.style.background = lvl.dotColor;
    titleZoneDot.style.boxShadow = `0 0 10px ${lvl.dotColor}`;
    hudLevel.textContent = lvl.name;

    if (mode === 'title') {
      metro.bpm = lvl.startBpm;
    }

    rebuildScenery();

    if (playChime) {
      audio.ensure();
      const pitch = levelId === 'reef' ? 540 : levelId === 'twilight' ? 460 : 390;
      audio.playUiClick(pitch);
    }
  }

  function isMenuModalOpen() {
    return (
      !stageSelectOverlay.classList.contains('hidden') ||
      !levelsOverlay.classList.contains('hidden') ||
      !instructionsOverlay.classList.contains('hidden')
    );
  }

  function closeMenuModals() {
    stageSelectOverlay.classList.add('hidden');
    levelsOverlay.classList.add('hidden');
    instructionsOverlay.classList.add('hidden');
  }

  function openStageSelect() {
    audio.ensure();
    audio.playUiClick(520);
    levelsOverlay.classList.add('hidden');
    instructionsOverlay.classList.add('hidden');
    stageSelectOverlay.classList.remove('hidden');
  }

  function openLevelsModal() {
    audio.ensure();
    audio.playUiClick(520);
    stageSelectOverlay.classList.add('hidden');
    instructionsOverlay.classList.add('hidden');
    levelsOverlay.classList.remove('hidden');
  }

  function openInstructionsModal() {
    audio.ensure();
    audio.playUiClick(560);
    stageSelectOverlay.classList.add('hidden');
    levelsOverlay.classList.add('hidden');
    instructionsOverlay.classList.remove('hidden');
  }

  // Game State
  let mode = 'title'; // 'title' | 'playing' | 'paused' | 'gameover' | 'levelcomplete'
  let time = 0;
  let elapsedSeconds = 0;
  let displayedElapsedSeconds = -1;
  let score = 0;
  let depth = 0;
  let combo = 1;
  let maxCombo = 1;
  let perfectBeats = 0;
  let coinCount = 0;
  const MAX_HEALTH = 100;
  let health = MAX_HEALTH;
  let gameOverLock = 0;
  let shakeMag = 0;
  let hitFlash = 0;

  // Metronome state
  const metro = {
    bpm: currentLevel().startBpm,
    beatAccum: 0,
    beatIndex: 0,
    phase: 0,
    pulseGlow: 0,
    lastFeedback: '',
    feedbackTimer: 0,
    swingDir: 1,
    get period() {
      return 60 / this.bpm;
    },
    offsetSeconds() {
      const p = this.period;
      return Math.min(this.beatAccum, p - this.beatAccum);
    },
  };

  // Player (2D Deep-Sea Diver / Aquanaut)
  const player = {
    x: W * 0.5,
    y: H * 0.57,
    vx: 0,
    vy: 0,
    radius: 22,
    width: 28,
    height: 46,
    angle: 0,
    facing: 1,
    grounded: false,
    standingPlat: null,
    coyoteTimer: 0,
    jumpBuffer: 0,
    dropThroughTimer: 0,
    jumpsLeft: 2,
    walkPhase: 0,
    squashX: 1,
    squashY: 1,
    invuln: 0,
    pulseCooldown: 0,
    propPhase: 0,
    glow: 0,
    bubbleTimer: 0,
  };

  // Input state
  const keys = new Set();
  const pointer = {
    active: false,
    x: 0,
    y: 0,
  };

  // Entities & visuals
  let bubbles = [];
  let marineSnow = [];
  let biolumSpores = [];
  let kelpFronds = [];
  let farRidge = [];
  let nearRidge = [];
  let oceanRocks = [];
  let platforms = [];
  let corals = [];
  let glowLights = [];
  let currentStreams = [];
  let fishSchool = [];
  let ventSources = [];
  let ventTimer = 0;
  let godRays = [];
  let pearls = [];
  let coins = [];
  let hazards = [];
  let gates = [];
  let shockwaves = [];
  let ambientRings = [];
  let particles = [];
  let popups = [];

  let pearlSpawnTimer = 0;
  let coinSpawnTimer = 0;
  let hazardSpawnTimer = 0;
  let gateSpawnTimer = 0;

  // Scenery Builder
  function rebuildScenery() {
    const pal = currentLevel().palette;
    const baseHue = pal.kelpHue;

    godRays = [];
    const rayCount = Math.max(6, Math.floor(W / 190));
    for (let i = 0; i < rayCount; i++) {
      godRays.push({
        x: (i + 0.5) * (W / rayCount) + (Math.random() - 0.5) * 90,
        width: 65 + Math.random() * 120,
        swayOffset: Math.random() * Math.PI * 2,
        speed: 0.28 + Math.random() * 0.28,
        alpha: 0.048 + Math.random() * 0.052,
      });
    }

    farRidge = buildRidge(20, H * 0.72, 42);
    nearRidge = buildRidge(16, H * 0.87, 30);

    // Sculpted layered ocean rocks & pillars along the seabed
    oceanRocks = [];
    ventSources = [];
    const rockCount = Math.max(7, Math.floor(W / 165));
    for (let i = 0; i < rockCount; i++) {
      const rx = (i + 0.2 + Math.random() * 0.65) * (W / rockCount);
      const rw = 74 + Math.random() * 88;
      const rh = 48 + Math.random() * 76;
      const isBack = i % 2 === 0;
      const baseY = H + 12;
      const peakCount = 5 + Math.floor(Math.random() * 3);
      const pts = [];
      for (let p = 0; p < peakCount; p++) {
        const frac = p / (peakCount - 1);
        const arch = Math.sin(frac * Math.PI);
        const px = -rw * 0.5 + frac * rw + (Math.random() - 0.5) * 14;
        const py = -arch * rh - Math.random() * (p === 0 || p === peakCount - 1 ? 8 : 22);
        pts.push({ x: px, y: py });
      }
      oceanRocks.push({
        x: rx,
        y: baseY,
        w: rw,
        h: rh,
        isBack,
        pts,
        crackOffset: (Math.random() - 0.5) * rw * 0.28,
        hasCrystal: Math.random() < 0.7,
        crystalColor: pal.lightColors[i % pal.lightColors.length],
        crystalPhase: Math.random() * Math.PI * 2,
      });

      if (Math.random() < 0.5) {
        ventSources.push({
          x: rx + (Math.random() - 0.5) * rw * 0.35,
          y: baseY - rh * 0.65,
        });
      }
    }

    // Glowing coral fans & sea anemones nestled on rocks and seabed
    corals = [];
    const coralCount = Math.max(9, Math.floor(W / 130));
    for (let i = 0; i < coralCount; i++) {
      const cx = (i + 0.15 + Math.random() * 0.7) * (W / coralCount);
      const rock = oceanRocks[i % oceanRocks.length];
      const onRock = Math.random() < 0.55 && rock;
      const cy = onRock ? rock.y - rock.h * 0.68 : H - 10 - Math.random() * 26;
      const x = onRock ? rock.x + (Math.random() - 0.5) * rock.w * 0.36 : cx;
      const branches = 4 + Math.floor(Math.random() * 3);
      corals.push({
        x,
        y: cy,
        size: 16 + Math.random() * 20,
        branches,
        color: pal.coralColors[i % pal.coralColors.length],
        phase: Math.random() * Math.PI * 2,
        speed: 1.1 + Math.random() * 0.6,
        type: i % 3 === 0 ? 'anemone' : 'fan',
      });
    }

    // Ancient stone & brass-rimmed static and moving underwater platforms
    platforms = [];
    const platConfigs = runType === 'level1' ? [
      { fx: 0.15, fy: 0.82, w: Math.min(220, Math.max(165, W * 0.18)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.37, fy: 0.73, w: Math.min(220, Math.max(165, W * 0.18)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.60, fy: 0.81, w: Math.min(220, Math.max(165, W * 0.18)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.83, fy: 0.72, w: Math.min(220, Math.max(165, W * 0.18)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.50, fy: 0.61, w: 150, pillar: false, moveType: 'horizontal', range: Math.min(38, W * 0.035), speed: 0.45 },
    ] : runType === 'level3' ? [
      { fx: 0.10, fy: 0.82, w: 106, pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.27, fy: 0.67, w: 96, pillar: false, moveType: 'horizontal', range: Math.min(155, W * 0.13), speed: 2.2 },
      { fx: 0.45, fy: 0.78, w: 94, pillar: false, moveType: 'vertical', range: 98, speed: 2.65 },
      { fx: 0.64, fy: 0.59, w: 96, pillar: false, moveType: 'horizontal', range: Math.min(160, W * 0.14), speed: 2.4 },
      { fx: 0.82, fy: 0.74, w: 94, pillar: false, moveType: 'vertical', range: 88, speed: 2.45 },
      { fx: 0.97, fy: 0.82, w: 106, pillar: true, moveType: 'static', range: 0, speed: 0 },
    ] : runType === 'level2' ? [
      { fx: 0.12, fy: 0.82, w: 124, pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.30, fy: 0.69, w: 120, pillar: false, moveType: 'horizontal', range: Math.min(120, W * 0.1), speed: 1.35 },
      { fx: 0.49, fy: 0.78, w: 118, pillar: false, moveType: 'vertical', range: 82, speed: 1.75 },
      { fx: 0.69, fy: 0.62, w: 116, pillar: false, moveType: 'horizontal', range: Math.min(130, W * 0.11), speed: 1.65 },
      { fx: 0.88, fy: 0.79, w: 124, pillar: true, moveType: 'static', range: 0, speed: 0 },
    ] : [
      // Static grounded pillar platforms
      { fx: 0.14, fy: 0.8, w: Math.min(180, Math.max(120, W * 0.14)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.5, fy: 0.84, w: Math.min(220, Math.max(145, W * 0.17)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      { fx: 0.86, fy: 0.78, w: Math.min(176, Math.max(120, W * 0.14)), pillar: true, moveType: 'static', range: 0, speed: 0 },
      // Moving platforms with different speeds & paths
      { fx: 0.31, fy: 0.65, w: 132, pillar: false, moveType: 'horizontal', range: Math.min(95, W * 0.08), speed: 0.85 },
      { fx: 0.7, fy: 0.62, w: 128, pillar: false, moveType: 'vertical', range: 52, speed: 1.25 },
    ];
    if (runType === 'level3' && W >= 900) {
      platConfigs.push({ fx: 0.5, fy: 0.43, w: 94, pillar: false, moveType: 'horizontal', range: Math.min(180, W * 0.15), speed: 2.9 });
    } else if (runType === 'level2' && W >= 900) {
      platConfigs.push({ fx: 0.52, fy: 0.47, w: 108, pillar: false, moveType: 'vertical', range: 68, speed: 2.1 });
    } else if (runType === 'endless' && W >= 900) {
      platConfigs.push({ fx: 0.5, fy: 0.48, w: 118, pillar: false, moveType: 'horizontal', range: Math.min(140, W * 0.11), speed: 1.65 });
    }
    platConfigs.forEach((cfg, idx) => {
      platforms.push({
        x: W * cfg.fx,
        y: H * cfg.fy,
        baseX: W * cfg.fx,
        baseY: H * cfg.fy,
        dx: 0,
        dy: 0,
        w: cfg.w,
        h: 22,
        pillar: cfg.pillar,
        moveType: cfg.moveType,
        moveRange: cfg.range,
        moveSpeed: cfg.speed,
        bobPhase: idx * 1.35,
        glow: 0,
        lightColor: pal.lightColors[idx % pal.lightColors.length],
        vines: Array.from({ length: 3 + (idx % 2) }, (_, v) => ({
          ox: -cfg.w * 0.36 + v * (cfg.w * 0.25),
          len: 20 + Math.random() * 34,
          phase: Math.random() * Math.PI * 2,
        })),
      });
    });

    // Ambient floating deep-sea lanterns & glowing crystal orbs
    glowLights = [];
    const lightCount = Math.max(6, Math.floor(W / 185));
    for (let i = 0; i < lightCount; i++) {
      glowLights.push({
        x: (i + 0.3 + Math.random() * 0.45) * (W / lightCount),
        y: rand(H * 0.22, H * 0.78),
        baseY: 0,
        r: rand(4.2, 7.5),
        halo: rand(46, 92),
        color: pal.lightColors[i % pal.lightColors.length],
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.8, 1.6),
      });
      glowLights[i].baseY = glowLights[i].y;
    }

    // Gentle horizontal underwater current ribbons
    currentStreams = [];
    for (let i = 0; i < 6; i++) {
      currentStreams.push({
        x: Math.random() * W,
        y: rand(H * 0.14, H * 0.76),
        len: rand(160, 320),
        speed: rand(24, 52),
        amp: rand(8, 22),
        freq: rand(0.014, 0.025),
        phase: Math.random() * Math.PI * 2,
        alpha: rand(0.06, 0.14),
      });
    }

    // Distant ambient fish school silhouettes
    fishSchool = [];
    const schoolY = H * 0.34;
    for (let i = 0; i < 9; i++) {
      fishSchool.push({
        x: Math.random() * W,
        y: schoolY + (Math.random() - 0.5) * 90,
        size: rand(7, 13),
        speed: rand(22, 34),
        phase: Math.random() * Math.PI * 2,
        wiggleSpeed: rand(5.5, 8.5),
      });
    }

    // Swaying kelp fronds
    kelpFronds = [];
    const kelpCount = Math.max(12, Math.floor(W / 86));
    for (let i = 0; i < kelpCount; i++) {
      kelpFronds.push({
        x: (i + Math.random() * 0.85) * (W / kelpCount),
        height: 82 + Math.random() * 140,
        segments: 8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 0.65,
        hue: Math.random() > 0.35 ? baseHue : baseHue + 18,
        thickness: 4.5 + Math.random() * 5.2,
      });
    }

    if (bubbles.length === 0) {
      for (let i = 0; i < 58; i++) {
        const tier = i % 7 === 0 ? 'hero' : i % 3 === 0 ? 'mid' : 'micro';
        bubbles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: tier === 'hero' ? rand(6.2, 9.5) : tier === 'mid' ? rand(3.1, 5.4) : rand(1.1, 2.5),
          speed: tier === 'hero' ? rand(24, 38) : tier === 'mid' ? rand(20, 42) : rand(26, 56),
          wobble: Math.random() * Math.PI * 2,
          alpha: tier === 'hero' ? rand(0.32, 0.52) : tier === 'mid' ? rand(0.22, 0.42) : rand(0.14, 0.28),
          tier,
        });
      }
    }

    if (marineSnow.length === 0) {
      for (let i = 0; i < 72; i++) {
        marineSnow.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.8 + Math.random() * 1.8,
          vx: -8 - Math.random() * 14,
          vy: 4 + Math.random() * 10,
          alpha: 0.14 + Math.random() * 0.42,
          twinkle: Math.random() * Math.PI * 2,
        });
      }
    }

    biolumSpores = [];
    for (let i = 0; i < 28; i++) {
      biolumSpores.push({
        x: Math.random() * W,
        y: rand(H * 0.16, H * 0.92),
        r: rand(1.6, 3.4),
        vx: rand(-12, 12),
        vy: rand(-18, -6),
        color: pal.lightColors[i % pal.lightColors.length],
        phase: Math.random() * Math.PI * 2,
        alpha: rand(0.35, 0.82),
      });
    }
  }

  function buildRidge(points, baseY, variance) {
    const arr = [];
    for (let i = 0; i <= points; i++) {
      const t = i / points;
      const wave =
        Math.sin(t * Math.PI * 4 + Math.random() * 0.9) * variance * 0.6 +
        (Math.random() - 0.5) * variance * 0.7;
      arr.push({ t, y: baseY + wave });
    }
    return arr;
  }

  // Helpers
  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function addPopup(x, y, text, color = '#5cf2e2', scale = 1) {
    popups.push({
      x,
      y,
      vy: -48,
      text,
      color,
      life: 0.95,
      maxLife: 0.95,
      scale,
    });
  }

  function spawnParticles(x, y, count, color, speedMin = 40, speedMax = 170, lifeMax = 0.65) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = rand(speedMin, speedMax);
      particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: rand(2, 5.2),
        color,
        life: rand(0.28, lifeMax),
        maxLife: lifeMax,
      });
    }
  }

  function spawnPlayerBubble(amount = 1, boost = false) {
    for (let i = 0; i < amount; i++) {
      const behindX = player.x - player.facing * (player.radius + 4);
      bubbles.push({
        x: behindX + rand(-6, 6),
        y: player.y + rand(-8, 8),
        r: boost ? rand(2.5, 5.8) : rand(1.6, 3.8),
        speed: boost ? rand(45, 95) : rand(24, 52),
        wobble: Math.random() * Math.PI * 2,
        alpha: boost ? 0.65 : 0.42,
        temp: true,
        life: rand(0.6, 1.4),
      });
    }
    if (bubbles.length > 130) {
      bubbles.splice(0, bubbles.length - 130);
    }
  }

  // Spawners
  function spawnPearl(pattern = 'single') {
    const marginY = 92;
    const baseY = rand(marginY, H - 140);
    if (pattern === 'arc') {
      const count = 3;
      const startX = W + 40;
      for (let i = 0; i < count; i++) {
        pearls.push({
          x: startX + i * 54,
          y: clamp(baseY + Math.sin(i * 1.1) * 44, marginY, H - 145),
          baseY: clamp(baseY + Math.sin(i * 1.1) * 44, marginY, H - 145),
          vx: -rand(88, 118),
          r: 12,
          phase: i * 0.7,
          bobAmp: 10,
          golden: i === 2,
        });
      }
      return;
    }

    pearls.push({
      x: W + 34,
      y: baseY,
      baseY,
      vx: -rand(92, 138),
      r: 13,
      phase: Math.random() * Math.PI * 2,
      bobAmp: rand(12, 26),
      golden: Math.random() < 0.22,
    });
  }

  function spawnCoin(x = W + 36, baseY = rand(100, H - 155), vx = -rand(95, 135)) {
    coins.push({
      x,
      y: baseY,
      baseY,
      vx,
      r: 13,
      phase: Math.random() * Math.PI * 2,
      bobAmp: rand(12, 24),
    });
  }

  function spawnHazard() {
    const lvl = currentLevel();
    const roll = Math.random();
    const kind = runType === 'level1'
      ? roll < 0.42 ? 'mine' : roll < 0.76 ? 'jelly' : 'angler'
      : runType === 'level2'
        ? roll < 0.2 ? 'mine' : roll < 0.36 ? 'jelly' : roll < 0.52 ? 'urchin' : roll < 0.74 ? 'angler' : roll < 0.88 ? 'crystal' : 'electric'
        : runType === 'level3'
          ? roll < 0.15 ? 'mine' : roll < 0.27 ? 'jelly' : roll < 0.39 ? 'urchin' : roll < 0.55 ? 'angler' : roll < 0.68 ? 'crystal' : roll < 0.78 ? 'electric' : roll < 0.9 ? 'vortex' : 'seeker'
          : roll < 0.30 ? 'mine' : roll < 0.56 ? 'jelly' : roll < 0.78 ? 'urchin' : 'angler';
    const difficulty = Math.min(1, depth / 600);
    const hazardSpeedMult = lvl.hazardSpeedMult * (runType === 'level1' ? 0.72 : runType === 'level2' ? 1.15 : runType === 'level3' ? 1.28 : 1);

    if (kind === 'urchin') {
      const r = rand(17, 22);
      const floorY = H - 56;
      hazards.push({
        kind: 'urchin',
        x: W + 48,
        y: floorY - r * 0.72,
        baseY: floorY - r * 0.72,
        vx: -(rand(115, 168) + difficulty * 70) * hazardSpeedMult,
        r,
        phase: Math.random() * Math.PI * 2,
        rot: 0,
        rotSpeed: -4.2,
        swayAmp: 0,
        pulseBoost: 0,
      });
      return;
    }

    if (kind === 'seeker') {
      const y = rand(100, H - 150);
      hazards.push({
        kind: 'seeker',
        x: W + 64,
        y,
        baseY: y,
        vx: -(rand(145, 190) + difficulty * 60) * hazardSpeedMult,
        vy: 0,
        r: 25,
        phase: Math.random() * Math.PI * 2,
        rot: 0,
        rotSpeed: 0,
        swayAmp: 8,
        chasing: false,
        pulseBoost: 0,
      });
      return;
    }

    if (kind === 'angler') {
      const y = rand(120, H - 180);
      hazards.push({
        kind: 'angler',
        x: W + 56,
        y,
        baseY: y,
        vx: -(rand(86, 128) + difficulty * 50) * hazardSpeedMult,
        vy: 0,
        r: 22,
        phase: Math.random() * Math.PI * 2,
        rot: 0,
        rotSpeed: 0,
        swayAmp: 14,
        chasing: false,
        pulseBoost: 0,
      });
      return;
    }

    const marginY = 86;
    const y = rand(marginY, H - 150);
    hazards.push({
      kind,
      x: W + 48,
      y,
      baseY: y,
      vx: -(rand(96, 148) + difficulty * 65) * hazardSpeedMult * (kind === 'vortex' ? 0.58 : 1),
      r: kind === 'crystal' ? rand(20, 26) : kind === 'electric' ? rand(18, 23) : kind === 'vortex' ? rand(28, 34) : kind === 'mine' ? rand(18, 25) : rand(17, 23),
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: rand(-1.2, 1.2),
      swayAmp: kind === 'jelly' ? rand(32, 62) : kind === 'crystal' ? rand(24, 44) : kind === 'electric' ? rand(18, 34) : kind === 'vortex' ? rand(10, 22) : rand(8, 20),
      pulseBoost: 0,
    });
  }

  function spawnGate() {
    const y = rand(125, H - 175);
    gates.push({
      x: W + 65,
      y,
      vx: -102,
      radius: 44,
      passed: false,
      glow: 0,
    });
  }

  // HUD Updates
  function updateRunTimer() {
    const wholeSeconds = Math.floor(elapsedSeconds);
    if (wholeSeconds === displayedElapsedSeconds) return;
    displayedElapsedSeconds = wholeSeconds;
    const minutes = Math.floor(wholeSeconds / 60);
    const seconds = wholeSeconds % 60;
    hudTimer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    hudTimer.setAttribute('datetime', `PT${wholeSeconds}S`);
  }

  function updateHud() {
    hudScore.textContent = Math.floor(score).toLocaleString();
    hudCoins.textContent = String(coinCount);
    hudCombo.textContent = `x${combo}`;
    comboPill.classList.toggle('hot', combo >= 3);
    const objectiveTarget = stageCoinTarget();
    hudLevelNumber.textContent = runType === 'level1' ? 'LEVEL 01'
      : runType === 'level2' ? 'LEVEL 02'
        : runType === 'level3' ? 'LEVEL 03'
          : 'ENDLESS';
    hudLevel.textContent = runType === 'level1' ? 'Sunlit Reef'
      : runType === 'level2' ? 'Hadal Run'
        : runType === 'level3' ? 'Abyssal Gauntlet'
          : currentLevel().name;
    hudObjective.classList.toggle('hidden', objectiveTarget === 0);
    if (objectiveTarget > 0) hudObjectiveText.textContent = `${coinCount} / ${objectiveTarget} coins`;
    hudDepth.textContent = `${Math.floor(depth)}m`;
    hudBpm.textContent = `${Math.round(metro.bpm)}`;
    updateRunTimer();

    const pct = clamp((health / MAX_HEALTH) * 100, 0, 100);
    healthFill.style.width = `${pct}%`;
    healthFill.classList.toggle('mid', pct <= 60 && pct > 30);
    healthFill.classList.toggle('low', pct <= 30);
    const healthValue = Math.max(0, Math.round(health));
    healthText.textContent = `${healthValue}%`;
    healthTrack.setAttribute('aria-valuenow', String(healthValue));
    healthTrack.setAttribute('aria-valuetext', `${healthValue}% health`);
  }

  // Game Transitions
  function resetEntities() {
    pearls = [];
    coins = [];
    hazards = [];
    gates = [];
    shockwaves = [];
    ambientRings = [];
    particles = [];
    popups = [];
    pearlSpawnTimer = 0.6;
    coinSpawnTimer = runType === 'level1' ? 2.1 : runType === 'level2' ? 1.6 : runType === 'level3' ? 1.1 : 2.5;
    hazardSpawnTimer = runType === 'level1' ? 3.5 : runType === 'level2' ? 1.25 : runType === 'level3' ? 0.9 : 1.65;
    gateSpawnTimer = 9.5;
  }

  function startGame(nextRunType = 'endless') {
    if (nextRunType === 'level2' && !level2Unlocked) return;
    if (nextRunType === 'level3' && !level3Unlocked) return;
    const previousRunType = runType;
    runType = nextRunType;
    const lvl = currentLevel();
    if (previousRunType !== runType) rebuildScenery();
    audio.ensure();
    audio.playUiClick(640);
    mode = 'playing';
    elapsedSeconds = 0;
    displayedElapsedSeconds = -1;
    score = 0;
    depth = 0;
    combo = 1;
    maxCombo = 1;
    perfectBeats = 0;
    coinCount = 0;
    health = MAX_HEALTH;
    shakeMag = 0;
    hitFlash = 0;

    metro.bpm = lvl.startBpm;
    metro.beatAccum = 0;
    metro.beatIndex = 0;
    metro.phase = 0;
    metro.pulseGlow = 0.9;
    metro.lastFeedback = '';
    metro.feedbackTimer = 0;
    metro.swingDir = 1;

    player.x = Math.min(W * 0.28, 300);
    player.y = H * 0.5;
    player.vx = 0;
    player.vy = 0;
    player.angle = 0;
    player.facing = 1;
    player.grounded = false;
    player.standingPlat = null;
    player.coyoteTimer = 0;
    player.jumpBuffer = 0;
    player.dropThroughTimer = 0;
    player.jumpsLeft = 2;
    player.squashX = 1;
    player.squashY = 1;
    player.invuln = 0.8;
    player.pulseCooldown = 0;
    player.glow = 0.7;

    resetEntities();
    if (runType === 'level1' || runType === 'level2' || runType === 'level3') {
      const coinSpeed = runType === 'level1' ? -55 : runType === 'level2' ? -85 : -110;
      spawnCoin(W * 0.36, H * 0.54, coinSpeed);
    } else {
      pearls.push({
        x: W * 0.68,
        y: H * 0.48,
        baseY: H * 0.48,
        vx: -90,
        r: 13,
        phase: 0,
        bobAmp: 14,
        golden: false,
      });
    }

    closeMenuModals();
    titleOverlay.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    gameoverOverlay.classList.add('hidden');
    levelCompleteOverlay.classList.add('hidden');
    hudEl.classList.remove('hidden');
    metroHudEl.classList.remove('hidden');
    updateHud();
    audio.playTick(true);
  }

  function restartCurrentGame() {
    startGame(runType);
  }

  function startNextStage() {
    if (runType === 'level1') startGame('level2');
    else if (runType === 'level2') startGame('level3');
  }

  function pauseGame() {
    if (mode !== 'playing') return;
    mode = 'paused';
    pauseOverlay.classList.remove('hidden');
    audio.ensure();
    audio.playUiClick(460);
    btnResume.focus();
  }

  function resumeGame() {
    if (mode !== 'paused') return;
    audio.ensure();
    audio.playUiClick(580);
    mode = 'playing';
    pauseOverlay.classList.add('hidden');
    btnPause.focus();
  }

  function showTitle() {
    mode = 'title';
    const previousRunType = runType;
    runType = 'endless';
    if (previousRunType !== runType) rebuildScenery();
    resetEntities();
    player.x = W * 0.5;
    player.y = H * 0.57;
    player.vx = 0;
    player.vy = 0;
    player.angle = 0;
    player.facing = 1;
    player.invuln = 0;
    metro.bpm = currentLevel().startBpm;

    closeMenuModals();
    hudEl.classList.add('hidden');
    metroHudEl.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    gameoverOverlay.classList.add('hidden');
    levelCompleteOverlay.classList.add('hidden');
    titleOverlay.classList.remove('hidden');
    titleBest.textContent = bestScore.toLocaleString();
  }

  function recordBestScore() {
    if (Math.floor(score) > bestScore) {
      bestScore = Math.floor(score);
      try {
        localStorage.setItem(BEST_KEY, String(bestScore));
      } catch {
        // Ignore storage errors
      }
    }
    titleBest.textContent = bestScore.toLocaleString();
  }

  function triggerGameOver() {
    mode = 'gameover';
    gameOverLock = 0.55;
    audio.playGameOver();
    recordBestScore();
    gameoverZone.textContent = runType === 'level1'
      ? 'Signal Lost · Level 1'
      : runType === 'level2' ? 'Signal Lost · Level 2'
        : runType === 'level3' ? 'Signal Lost · Level 3'
          : `Signal Lost · ${currentLevel().name}`;
    finalScore.textContent = Math.floor(score).toLocaleString();
    finalBest.textContent = bestScore.toLocaleString();
    finalDepth.textContent = `${Math.floor(depth)}m`;
    finalCombo.textContent = `x${maxCombo}`;
    finalPerfect.textContent = String(perfectBeats);
    gameoverOverlay.classList.remove('hidden');
    metroHudEl.classList.add('hidden');
  }

  function triggerStageComplete() {
    mode = 'levelcomplete';
    audio.playWin();
    recordBestScore();
    if (runType === 'level1' && !level2Unlocked) {
      level2Unlocked = true;
      try {
        localStorage.setItem(LEVEL_TWO_UNLOCK_KEY, '1');
      } catch {
        // Keep the unlock for this session if storage is unavailable.
      }
      updateLevel2UnlockUi();
    }
    if (runType === 'level2' && !level3Unlocked) {
      level3Unlocked = true;
      try {
        localStorage.setItem(LEVEL_THREE_UNLOCK_KEY, '1');
      } catch {
        // Keep the unlock for this session if storage is unavailable.
      }
      updateLevel3UnlockUi();
    }
    const stageNumber = runType === 'level1' ? 1 : runType === 'level2' ? 2 : 3;
    levelCompleteTitle.textContent = `Level ${stageNumber} Cleared!`;
    levelCompleteSubtitle.textContent = `You collected ${coinCount} abyssal coins.`;
    levelCompleteScore.textContent = Math.floor(score).toLocaleString();
    levelCompleteCoins.textContent = String(coinCount);
    btnStageRetry.textContent = `Replay Level ${stageNumber}`;
    btnLevelCompleteNext.textContent = `Play Level ${stageNumber + 1}`;
    btnLevelCompleteNext.classList.toggle('hidden', runType === 'level3');
    levelCompleteOverlay.classList.remove('hidden');
    metroHudEl.classList.add('hidden');
  }

  // Player Sonar Pulse (Metronome Action)
  function triggerPulse() {
    if (mode !== 'playing') return;
    if (player.pulseCooldown > 0) return;

    const lvl = currentLevel();
    audio.ensure();
    const offset = metro.offsetSeconds();
    const period = metro.period;
    const ratio = offset / period;

    let quality = 'off';
    let maxRadius = 115;
    let color = '#6cd2dd';
    let dashBoost = 190;

    if (ratio <= 0.14) {
      quality = 'perfect';
      maxRadius = 215;
      color = '#ffd98a';
      dashBoost = 320;
      perfectBeats += 1;
      combo = Math.min(8, combo + 1);
      maxCombo = Math.max(maxCombo, combo);
      score += 25 * combo * lvl.scoreMult;
      player.pulseCooldown = 0.18;
      player.invuln = Math.max(player.invuln, 0.24);
      metro.lastFeedback = 'PERFECT!';
      metro.feedbackTimer = 0.7;
      addPopup(player.x, player.y - 36, 'PERFECT!', '#ffd98a', 1.18);
    } else if (ratio <= 0.27) {
      quality = 'good';
      maxRadius = 168;
      color = '#5cf2e2';
      dashBoost = 250;
      score += 10 * combo * lvl.scoreMult;
      player.pulseCooldown = 0.22;
      player.invuln = Math.max(player.invuln, 0.14);
      metro.lastFeedback = 'GOOD';
      metro.feedbackTimer = 0.55;
      addPopup(player.x, player.y - 34, 'GOOD', '#5cf2e2', 1.0);
    } else {
      player.pulseCooldown = 0.34;
      metro.lastFeedback = 'OFF-BEAT';
      metro.feedbackTimer = 0.45;
      addPopup(player.x, player.y - 30, 'OFF-BEAT', '#8ab0b8', 0.85);
    }

    audio.playPulse(quality);
    player.glow = quality === 'perfect' ? 1.2 : 0.75;

    let dx = 0;
    let dy = 0;
    if (keys.has('ArrowLeft') || keys.has('KeyA')) dx -= 1;
    if (keys.has('ArrowRight') || keys.has('KeyD')) dx += 1;
    if (keys.has('ArrowUp') || keys.has('KeyW')) dy -= 1;
    if (keys.has('ArrowDown') || keys.has('KeyS')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      player.vx += (dx / len) * dashBoost;
      player.vy += (dy / len) * dashBoost;
    } else {
      player.vx += player.facing * dashBoost * 0.45;
    }

    spawnPlayerBubble(quality === 'perfect' ? 10 : 5, true);
    shockwaves.push({
      x: player.x,
      y: player.y,
      r: 18,
      maxR: maxRadius,
      life: 0.48,
      maxLife: 0.48,
      color,
      quality,
    });
    if (quality === 'perfect') {
      shakeMag = Math.max(shakeMag, 4.5);
    }
    updateHud();
  }

  // Update Loop
  function update(dt) {
    if (mode === 'paused') return;
    time += dt;
    if (mode === 'playing') {
      elapsedSeconds += dt;
      updateRunTimer();
    }
    const lvl = currentLevel();

    if (gameOverLock > 0) gameOverLock = Math.max(0, gameOverLock - dt);
    if (shakeMag > 0) shakeMag = Math.max(0, shakeMag - dt * 22);
    if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - dt * 2.8);

    // Update ambient bubbles & marine snow across all modes
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.y -= b.speed * dt;
      b.x += Math.sin(time * 1.8 + b.wobble) * 14 * dt;
      if (b.temp) {
        b.life -= dt;
        b.alpha = Math.max(0, b.life * 0.45);
        if (b.life <= 0) {
          bubbles.splice(i, 1);
          continue;
        }
      } else if (b.y < -12) {
        b.y = H + 12;
        b.x = Math.random() * W;
      }
    }

    for (const s of marineSnow) {
      const driftMult = mode === 'playing' ? 1.8 : 0.7;
      s.x += s.vx * driftMult * dt;
      s.y += s.vy * dt;
      if (s.x < -10) {
        s.x = W + 10;
        s.y = Math.random() * H;
      }
      if (s.y > H + 10) {
        s.y = -10;
        s.x = Math.random() * W;
      }
    }

    // Bioluminescent spores & drifting lights
    for (const sp of biolumSpores) {
      sp.x += (sp.vx + Math.sin(time * 0.9 + sp.phase) * 14) * dt;
      sp.y += sp.vy * dt;
      if (sp.y < H * 0.08) {
        sp.y = H - 8;
        sp.x = Math.random() * W;
      }
      if (sp.x < -12) sp.x = W + 12;
      if (sp.x > W + 12) sp.x = -12;
    }

    for (const gl of glowLights) {
      gl.y = gl.baseY + Math.sin(time * gl.speed + gl.phase) * 10;
    }

    // Update static & moving platforms and track frame deltas for smooth riding
    for (const plat of platforms) {
      const prevX = plat.x;
      const prevY = plat.y;
      if (plat.moveType === 'horizontal') {
        plat.x = plat.baseX + Math.sin(time * plat.moveSpeed + plat.bobPhase) * plat.moveRange;
      } else if (plat.moveType === 'vertical') {
        plat.y = plat.baseY + Math.sin(time * plat.moveSpeed + plat.bobPhase) * plat.moveRange;
      }
      plat.dx = plat.x - prevX;
      plat.dy = plat.y - prevY;
      plat.glow = Math.max(0, plat.glow - dt * 1.9);
    }

    // Ambient current streams
    const streamMult = mode === 'playing' ? 2.1 : 1.0;
    for (const cs of currentStreams) {
      cs.x -= cs.speed * streamMult * dt;
      if (cs.x + cs.len < -20) {
        cs.x = W + rand(20, 140);
        cs.y = rand(H * 0.14, H * 0.76);
      }
    }

    // Distant fish school
    for (const f of fishSchool) {
      f.x += f.speed * dt;
      f.y += Math.sin(time * 1.2 + f.phase) * 9 * dt;
      if (f.x > W + 40) {
        f.x = -40;
        f.y = H * 0.34 + (Math.random() - 0.5) * 95;
      }
    }

    // Hydrothermal vent rising bubble streams
    ventTimer -= dt;
    if (ventTimer <= 0 && ventSources.length > 0) {
      ventTimer = rand(0.18, 0.34);
      const src = ventSources[Math.floor(Math.random() * ventSources.length)];
      bubbles.push({
        x: src.x + rand(-8, 8),
        y: src.y,
        r: rand(2.2, 5.4),
        speed: rand(36, 72),
        wobble: Math.random() * Math.PI * 2,
        alpha: rand(0.32, 0.58),
        temp: true,
        life: rand(1.6, 3.2),
        tier: 'mid',
      });
      if (bubbles.length > 160) {
        bubbles.splice(0, bubbles.length - 160);
      }
    }

    // Metronome clock runs gently on title screen too for visual ambiance
    if (mode !== 'paused') {
      metro.beatAccum += dt;
      const period = metro.period;
      if (metro.beatAccum >= period) {
        metro.beatAccum -= period;
        metro.beatIndex += 1;
        metro.swingDir = metro.beatIndex % 2 === 0 ? 1 : -1;
        metro.pulseGlow = 1;
        if (mode === 'playing') {
          audio.playTick(metro.beatIndex % 4 === 0);
          ambientRings.push({
            x: player.x,
            y: player.y,
            r: 20,
            maxR: 135,
            alpha: 0.3,
            color: metro.beatIndex % 4 === 0 ? '#ffd98a' : '#5cf2e2',
          });
          for (const h of hazards) {
            h.pulseBoost = 1;
          }
        }
      }
      metro.phase = clamp(metro.beatAccum / period, 0, 1);
      metro.pulseGlow = Math.max(0, metro.pulseGlow - dt * 2.8);
      if (metro.feedbackTimer > 0) {
        metro.feedbackTimer = Math.max(0, metro.feedbackTimer - dt);
      }
    }

    // Title idle animation anchored inside spacer-for-player
    if (mode === 'title') {
      let baseY = H * 0.44;
      if (titlePlayerSpacer) {
        const rect = titlePlayerSpacer.getBoundingClientRect();
        if (rect.height > 0) {
          baseY = rect.top + rect.height * 0.54;
        }
      }
      player.x = W * 0.5 + Math.sin(time * 0.7) * 18;
      player.y = baseY + Math.sin(time * 1.45) * 10;
      player.angle = Math.cos(time * 1.45) * 0.06;
      player.facing = 1;
      player.propPhase += dt * 7;
      player.glow = 0.35 + metro.pulseGlow * 0.35;
      player.bubbleTimer += dt;
      if (player.bubbleTimer > 0.24) {
        player.bubbleTimer = 0;
        spawnPlayerBubble(1, false);
      }
      return;
    }

    if (mode === 'gameover' || mode === 'levelcomplete') {
      updateParticles(dt);
      return;
    }

    // --- Active Gameplay Update (Smooth Left / Right / Jump) ---
    depth += dt * 7.5;
    score += dt * 6 * lvl.scoreMult;
    metro.bpm = Math.min(lvl.maxBpm, lvl.startBpm + Math.floor(depth / lvl.bpmStepDepth) * 2);

    // Horizontal movement (A/D or Left/Right) with snappy turn-around
    let moveDir = 0;
    if (keys.has('ArrowLeft') || keys.has('KeyA')) moveDir -= 1;
    if (keys.has('ArrowRight') || keys.has('KeyD')) moveDir += 1;

    const maxMoveSpeed = 335;
    const reversing = moveDir !== 0 && Math.sign(player.vx) !== 0 && Math.sign(player.vx) !== moveDir;
    const accel = player.grounded
      ? reversing ? 3200 : 2150
      : reversing ? 2100 : 1480;
    const friction = player.grounded ? 1900 : 680;

    if (moveDir !== 0) {
      player.vx += moveDir * accel * dt;
      player.vx = clamp(player.vx, -maxMoveSpeed, maxMoveSpeed);
      player.facing = moveDir;
    } else {
      const decel = friction * dt;
      if (Math.abs(player.vx) <= decel) player.vx = 0;
      else player.vx -= Math.sign(player.vx) * decel;
    }

    // Drop through one-way platforms with S / ArrowDown
    if (player.dropThroughTimer > 0) {
      player.dropThroughTimer = Math.max(0, player.dropThroughTimer - dt);
    }
    if ((keys.has('ArrowDown') || keys.has('KeyS')) && player.grounded && player.standingPlat) {
      player.dropThroughTimer = 0.22;
      player.grounded = false;
      player.standingPlat = null;
      player.y += 6;
      player.vy = 90;
    }

    // Coyote time & jump buffer
    if (player.grounded) {
      player.coyoteTimer = 0.13;
      player.jumpsLeft = 2;
    } else {
      player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
    }
    if (player.jumpBuffer > 0) {
      player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
    }

    // Execute buffered jump (ground/coyote jump or double jump in water)
    if (player.jumpBuffer > 0 && (player.coyoteTimer > 0 || player.jumpsLeft > 0)) {
      const isFirstJump = player.coyoteTimer > 0;
      player.vy = isFirstJump ? -505 : -445;
      player.grounded = false;
      player.standingPlat = null;
      player.coyoteTimer = 0;
      player.jumpBuffer = 0;
      player.jumpsLeft = isFirstJump ? 1 : Math.max(0, player.jumpsLeft - 1);
      player.squashX = 0.78;
      player.squashY = 1.25;
      spawnPlayerBubble(isFirstJump ? 6 : 9, true);
      audio.playJump(!isFirstJump);
    }

    // Tuned underwater gravity: lighter apex hang-time, snappier fall
    let gravity = 920;
    if (!player.grounded && Math.abs(player.vy) < 90) {
      gravity = 700;
    } else if (player.vy > 0) {
      gravity = 1120;
    }
    player.vy += gravity * dt;
    if (player.vy > 560) player.vy = 560;

    // Carry player smoothly with moving platform when standing on it
    if (player.grounded && player.standingPlat) {
      player.x += player.standingPlat.dx;
      player.y += player.standingPlat.dy;
    }

    const halfH = player.height * 0.5;
    const halfFootW = player.width * 0.42;
    const prevBottom = player.y + halfH;
    player.x += player.vx * dt;
    player.y += player.vy * dt;
    const newBottom = player.y + halfH;

    // Horizontal screen bounds
    const padX = 28;
    if (player.x < padX) {
      player.x = padX;
      player.vx = Math.max(0, player.vx);
    } else if (player.x > W - padX) {
      player.x = W - padX;
      player.vx = Math.min(0, player.vx);
    }

    // Ceiling bound
    const padTop = 64;
    if (player.y < padTop) {
      player.y = padTop;
      player.vy = Math.max(0, player.vy);
    }

    const wasGrounded = player.grounded;
    const prevPlat = player.standingPlat;
    player.grounded = false;
    player.standingPlat = null;

    // Accurate swept one-way collision on glowing stone platforms
    if (player.vy >= 0 && player.dropThroughTimer <= 0) {
      for (const plat of platforms) {
        const halfW = plat.w * 0.5;
        const inX = player.x + halfFootW > plat.x - halfW && player.x - halfFootW < plat.x + halfW;
        const ridingSame = wasGrounded && prevPlat === plat && inX && Math.abs(newBottom - plat.y) <= 14;
        const crossedTop = inX && prevBottom <= plat.y + 8 && newBottom >= plat.y;
        if (ridingSame || crossedTop) {
          player.y = plat.y - halfH;
          if (!wasGrounded && player.vy > 140) {
            player.squashX = 1.22;
            player.squashY = 0.8;
            spawnParticles(player.x, plat.y, 6, `rgb(${plat.lightColor})`, 25, 95, 0.42);
          }
          player.vy = 0;
          player.grounded = true;
          player.standingPlat = plat;
          plat.glow = Math.max(plat.glow, 0.85);
          break;
        }
      }
    }

    // Solid seabed floor collision
    const floorY = H - 56;
    if (player.y + halfH >= floorY) {
      player.y = floorY - halfH;
      if (!wasGrounded && player.vy > 140) {
        player.squashX = 1.22;
        player.squashY = 0.8;
        spawnPlayerBubble(5, false);
      }
      player.vy = 0;
      player.grounded = true;
    }

    // Smoothly recover squash & stretch and animate walk/swim cycle
    player.squashX += (1 - player.squashX) * Math.min(1, dt * 12);
    player.squashY += (1 - player.squashY) * Math.min(1, dt * 12);
    const speed = Math.hypot(player.vx, player.vy);
    if (player.grounded && Math.abs(player.vx) > 16) {
      player.walkPhase += Math.abs(player.vx) * dt * 0.048;
    } else if (!player.grounded) {
      player.walkPhase += dt * 7.5;
    }
    player.angle = clamp(player.vx * 0.00055, -0.14, 0.14);
    player.propPhase += dt * (8 + speed * 0.04);
    player.glow = Math.max(0, player.glow - dt * 2.2);
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.pulseCooldown > 0) player.pulseCooldown = Math.max(0, player.pulseCooldown - dt);

    player.bubbleTimer += dt;
    const bubbleRate = speed > 140 ? 0.08 : 0.24;
    if (player.bubbleTimer >= bubbleRate) {
      player.bubbleTimer = 0;
      spawnPlayerBubble(1, speed > 260);
    }

    coinSpawnTimer -= dt;
    if (coinSpawnTimer <= 0) {
      spawnCoin();
      coinSpawnTimer = runType === 'level1'
        ? rand(2.2, 3.2)
        : runType === 'level2' ? rand(1.7, 2.4)
          : runType === 'level3' ? rand(1.1, 1.7) : rand(5, 7.5);
    }

    // Stages keep collectibles focused on their coin objective.
    if (runType === 'endless') {
      pearlSpawnTimer -= dt;
      if (pearlSpawnTimer <= 0) {
        spawnPearl(Math.random() < 0.35 ? 'arc' : 'single');
        pearlSpawnTimer = rand(1.45, 2.45) * lvl.pearlIntervalMult;
      }
    }

    hazardSpawnTimer -= dt;
    if (hazardSpawnTimer <= 0) {
      spawnHazard();
      const diffScale = Math.max(0.58, 1 - depth / 1100);
      hazardSpawnTimer = runType === 'level1'
        ? rand(3.2, 4.5)
        : runType === 'level2'
          ? rand(1.25, 1.8) * lvl.hazardIntervalMult
          : runType === 'level3'
            ? rand(0.95, 1.4) * lvl.hazardIntervalMult
          : rand(1.1, 1.9) * diffScale * lvl.hazardIntervalMult;
    }

    if (runType === 'endless') {
      gateSpawnTimer -= dt;
      if (gateSpawnTimer <= 0) {
        spawnGate();
        gateSpawnTimer = rand(9, 13.5);
      }
    }

    // Ambient beat rings
    for (let i = ambientRings.length - 1; i >= 0; i--) {
      const r = ambientRings[i];
      r.r += 240 * dt;
      r.alpha -= 0.72 * dt;
      if (r.alpha <= 0 || r.r >= r.maxR) ambientRings.splice(i, 1);
    }

    // Active shockwaves
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      const progress = 1 - sw.life / sw.maxLife;
      const eased = 1 - Math.pow(1 - progress, 2.4);
      sw.r = 18 + (sw.maxR - 18) * eased;

      for (let j = hazards.length - 1; j >= 0; j--) {
        const h = hazards[j];
        const dist = Math.hypot(h.x - sw.x, h.y - sw.y);
        if (dist <= sw.r + h.r * 0.75) {
          spawnParticles(h.x, h.y, 14, h.kind === 'mine' ? '#ff7c8a' : '#d68cff', 60, 220, 0.75);
          const pts = Math.round((sw.quality === 'perfect' ? 90 : sw.quality === 'good' ? 60 : 35) * combo * lvl.scoreMult);
          score += pts;
          addPopup(h.x, h.y - 10, `+${pts}`, sw.quality === 'perfect' ? '#ffd98a' : '#5cf2e2', 1.05);
          audio.playShatter();
          shakeMag = Math.max(shakeMag, 3.8);
          hazards.splice(j, 1);
        }
      }

      for (const p of pearls) {
        const dx = player.x - p.x;
        const dy = player.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist <= sw.r + 36) {
          const pull = sw.quality === 'perfect' ? 320 : 180;
          p.x += (dx / dist) * pull * dt;
          p.baseY += (dy / dist) * pull * dt;
        }
      }

      for (const g of gates) {
        if (!g.passed && Math.hypot(g.x - sw.x, g.y - sw.y) <= sw.r + g.radius * 0.7) {
          g.glow = 1;
        }
      }

      if (sw.life <= 0) shockwaves.splice(i, 1);
    }

    // Echo Gates
    for (let i = gates.length - 1; i >= 0; i--) {
      const g = gates[i];
      g.x += g.vx * dt;
      g.glow = Math.max(0, g.glow - dt * 1.4);
      if (!g.passed && Math.abs(g.x - player.x) < 22 && Math.abs(g.y - player.y) < g.radius - 6) {
        g.passed = true;
        combo = Math.min(8, combo + 1);
        maxCombo = Math.max(maxCombo, combo);
        const pts = Math.round(150 * combo * lvl.scoreMult);
        score += pts;
        audio.playCoin(combo);
        spawnParticles(g.x, g.y, 18, '#ffd98a', 70, 210, 0.7);
        addPopup(g.x, g.y - 24, `GATE +${pts}`, '#ffd98a', 1.2);
      }
      if (g.x < -90) gates.splice(i, 1);
    }

    // Echo Pearls
    for (let i = pearls.length - 1; i >= 0; i--) {
      const p = pearls[i];
      p.x += p.vx * dt;
      p.y = p.baseY + Math.sin(time * 2.8 + p.phase) * p.bobAmp;

      if (Math.hypot(p.x - player.x, p.y - player.y) < p.r + player.radius + 4) {
        const pts = Math.round((p.golden ? 120 : 50) * combo * lvl.scoreMult);
        score += pts;
        if (p.golden) {
          combo = Math.min(8, combo + 1);
          maxCombo = Math.max(maxCombo, combo);
        }
        audio.playCollect(combo);
        spawnParticles(p.x, p.y, p.golden ? 14 : 9, p.golden ? '#ffd98a' : '#5cf2e2', 45, 165, 0.55);
        addPopup(p.x, p.y - 12, `+${pts}`, p.golden ? '#ffd98a' : '#8bfcf0', p.golden ? 1.12 : 0.95);
        pearls.splice(i, 1);
        continue;
      }

      if (p.x < -40) pearls.splice(i, 1);
    }

    // Collectible coins award bonus score, with a milestone bonus every five coins.
    for (let i = coins.length - 1; i >= 0; i--) {
      const coin = coins[i];
      coin.x += coin.vx * dt;
      coin.y = coin.baseY + Math.sin(time * 3 + coin.phase) * coin.bobAmp;

      if (Math.hypot(coin.x - player.x, coin.y - player.y) < coin.r + player.radius + 4) {
        coinCount += 1;
        const points = Math.round(100 * combo * lvl.scoreMult);
        score += points;
        spawnParticles(coin.x, coin.y, 12, '#ffd98a', 50, 180, 0.6);
        addPopup(coin.x, coin.y - 14, `COIN +${points}`, '#ffd98a', 1.05);

        if (coinCount % 5 === 0) {
          const bonus = Math.round(500 * combo * lvl.scoreMult);
          score += bonus;
          addPopup(player.x, player.y - 42, `5 COIN BONUS +${bonus}`, '#fff0b8', 1.25);
        }

        audio.playCollect(combo);
        coins.splice(i, 1);
        const objectiveTarget = stageCoinTarget();
        if (objectiveTarget > 0 && coinCount >= objectiveTarget) {
          updateHud();
          triggerStageComplete();
          return;
        }
        continue;
      }

      if (coin.x < -40) coins.splice(i, 1);
    }

    // Hazards with accurate diver AABB-vs-circle collision detection
    const pHalfW = player.width * 0.42;
    const pHalfH = player.height * 0.44;
    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      h.x += h.vx * dt;
      if (h.kind === 'urchin') {
        h.y = H - 56 - h.r * 0.72;
      } else if (h.kind === 'angler' || h.kind === 'seeker') {
        const distToPlayer = Math.hypot(player.x - h.x, player.y - h.y);
        const chaseRange = h.kind === 'seeker'
          ? 560
          : runType === 'level1' ? 170 : runType === 'level2' ? 360 : runType === 'level3' ? 460 : 260;
        h.chasing = distToPlayer < chaseRange && player.x < h.x + 20;
        if (h.chasing) {
          const chaseStrength = h.kind === 'seeker'
            ? 3.8
            : runType === 'level1' ? 1.1 : runType === 'level2' ? 2.5 : runType === 'level3' ? 3.2 : 1.9;
          const chaseLimit = h.kind === 'seeker'
            ? 230
            : runType === 'level1' ? 70 : runType === 'level2' ? 160 : runType === 'level3' ? 200 : 110;
          const targetVy = clamp((player.y - h.y) * chaseStrength, -chaseLimit, chaseLimit);
          h.vy += (targetVy - h.vy) * Math.min(1, dt * 4);
          h.y += h.vy * dt;
          h.x += h.vx * (h.kind === 'seeker' ? 0.45 : 0.25) * dt;
        } else {
          h.y += Math.sin(time * 2.2 + h.phase) * h.swayAmp * dt;
        }
        h.y = clamp(h.y, 96, H - 110);
      } else {
        const swaySpeed = h.kind === 'jelly' ? 2.4 : h.kind === 'electric' ? 3.2 : h.kind === 'crystal' ? 1.8 : 1.3;
        h.y = h.baseY + Math.sin(time * swaySpeed + h.phase) * h.swayAmp;
      }
      if (h.kind === 'vortex' && runType === 'level3') {
        const pullX = h.x - player.x;
        const pullY = h.y - player.y;
        const pullDistance = Math.hypot(pullX, pullY);
        const pullRadius = 190;
        if (pullDistance > h.r && pullDistance < pullRadius) {
          const pullStrength = 560 * (1 - pullDistance / pullRadius);
          player.vx += (pullX / pullDistance) * pullStrength * dt;
          player.vy += (pullY / pullDistance) * pullStrength * dt;
        }
      }
      h.rot += h.rotSpeed * dt;
      h.pulseBoost = Math.max(0, h.pulseBoost - dt * 3.5);

      // Closest point on player body box to hazard center
      const closestX = clamp(h.x, player.x - pHalfW, player.x + pHalfW);
      const closestY = clamp(h.y, player.y - pHalfH, player.y + pHalfH);
      const dx = h.x - closestX;
      const dy = h.y - closestY;
      const hitRadius = h.r * 0.76;

      if (dx * dx + dy * dy < hitRadius * hitRadius) {
        // Stomp / bounce interaction on top of enemy fish.
        if ((h.kind === 'angler' || h.kind === 'seeker') && player.vy > 0 && player.y < h.y - h.r * 0.2) {
          const pts = Math.round(100 * combo * lvl.scoreMult);
          score += pts;
          player.vy = -420;
          player.jumpsLeft = 1;
          player.squashX = 1.24;
          player.squashY = 0.76;
          shakeMag = Math.max(shakeMag, 5);
          audio.playEnemyStomp();
          spawnParticles(h.x, h.y, 16, '#ffd98a', 60, 220, 0.7);
          addPopup(h.x, h.y - 22, `STOMP +${pts}`, '#ffd98a', 1.15);
          hazards.splice(i, 1);
          updateHud();
          continue;
        }

        if (player.invuln <= 0) {
          const dmg = h.kind === 'seeker' || h.kind === 'vortex' ? 35 : h.kind === 'angler' ? 30 : 25;
          health = Math.max(0, health - dmg);
          combo = 1;
          player.invuln = 1.4;
          shakeMag = 10;
          hitFlash = 0.85;
          audio.playEnemyHit();
          spawnParticles(player.x, player.y, 18, '#ff6b7a', 70, 240, 0.7);
          addPopup(player.x, player.y - 28, `-${dmg} HP`, '#ff8592', 1.15);
          const ang = Math.atan2(player.y - h.y, player.x - h.x);
          player.vx += Math.cos(ang) * 240;
          player.vy = Math.min(player.vy - 180, -240);
          player.grounded = false;
          player.standingPlat = null;
          hazards.splice(i, 1);
          updateHud();
          if (health <= 0) {
            triggerGameOver();
            return;
          }
          continue;
        }
      }

      if (h.x < -64) hazards.splice(i, 1);
    }

    updateParticles(dt);
    updateHud();
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.18, dt);
      pt.vy *= Math.pow(0.18, dt);
      pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y += pop.vy * dt;
      pop.vy *= Math.pow(0.3, dt);
      pop.life -= dt;
      if (pop.life <= 0) popups.splice(i, 1);
    }
  }

  // Rendering
  function drawWaterSurface(pal) {
    // Upper refraction sheen
    const sheen = ctx.createLinearGradient(0, 0, 0, 56);
    sheen.addColorStop(0, `rgba(${pal.surface}, 0.42)`);
    sheen.addColorStop(0.5, `rgba(${pal.surface}, 0.14)`);
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, 56);

    // Back wave band
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= W; x += 28) {
      const y = 18 + Math.sin(x * 0.011 + time * 1.45) * 6 + Math.cos(x * 0.023 - time * 0.9) * 3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, 0);
    ctx.closePath();
    ctx.fillStyle = pal.waveMid;
    ctx.globalAlpha = 0.28;
    ctx.fill();

    // Crisp shimmering surface wave crest line
    ctx.beginPath();
    for (let x = 0; x <= W; x += 20) {
      const y = 12 + Math.sin(x * 0.014 - time * 1.85) * 5 + Math.sin(x * 0.03 + time * 1.1) * 2.5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = pal.waveTop;
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = 0.55;
    ctx.stroke();

    // Soft caustic sparkles riding the wave
    ctx.fillStyle = '#effffe';
    for (let i = 0; i < 8; i++) {
      const sx = ((i * W) / 7.5 + time * 26) % (W + 40) - 20;
      const sy = 12 + Math.sin(sx * 0.014 - time * 1.85) * 5;
      const alpha = 0.2 + 0.5 * Math.pow(Math.max(0, Math.sin(time * 2.8 + i * 1.9)), 2);
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 14, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCaustics(pal) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const bands = 5;
    for (let b = 0; b < bands; b++) {
      const baseY = 58 + b * 48;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 36) {
        const y =
          baseY +
          Math.sin(x * 0.012 + time * (0.9 + b * 0.14) + b * 1.6) * 14 +
          Math.cos(x * 0.021 - time * 0.7 + b) * 7;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${pal.caustic}, ${0.068 - b * 0.01 + metro.pulseGlow * 0.015})`;
      ctx.lineWidth = 10 - b * 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCurrentStreams(pal) {
    ctx.save();
    for (const cs of currentStreams) {
      const grad = ctx.createLinearGradient(cs.x, cs.y, cs.x + cs.len, cs.y);
      grad.addColorStop(0, `rgba(${pal.caustic}, 0)`);
      grad.addColorStop(0.5, `rgba(${pal.caustic}, ${cs.alpha})`);
      grad.addColorStop(1, `rgba(${pal.caustic}, 0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const steps = 12;
      for (let i = 0; i <= steps; i++) {
        const px = cs.x + (i / steps) * cs.len;
        const py = cs.y + Math.sin(px * cs.freq + time * 1.5 + cs.phase) * cs.amp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFishSchool(pal) {
    ctx.save();
    ctx.fillStyle = pal.fishColor;
    for (const f of fishSchool) {
      ctx.save();
      ctx.translate(f.x, f.y);
      const wag = Math.sin(time * f.wiggleSpeed + f.phase) * 0.25;
      ctx.rotate(wag * 0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, f.size, f.size * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-f.size * 0.82, 0);
      ctx.lineTo(-f.size * 1.48, -f.size * 0.46 + wag * 4);
      ctx.lineTo(-f.size * 1.48, f.size * 0.46 + wag * 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawSunkenArch(pal) {
    const ax = W * 0.5;
    const ay = H * 0.88;
    const aw = Math.min(260, W * 0.28);
    const ah = Math.min(185, H * 0.28);
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = pal.farRidge;
    ctx.lineWidth = 28;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ax, ay, aw * 0.5, Math.PI, 0, false);
    ctx.stroke();

    // Subtle rim glow on top of sunken arch
    ctx.strokeStyle = pal.rockRim;
    ctx.globalAlpha = 0.16 + metro.pulseGlow * 0.08;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(ax, ay - 12, aw * 0.5 + 1, Math.PI * 1.15, Math.PI * 1.85, false);
    ctx.stroke();
    ctx.restore();

    // Faint central underwater ruin beacon
    const beaconGrad = ctx.createRadialGradient(ax, ay - ah * 0.72, 2, ax, ay - ah * 0.72, 74);
    beaconGrad.addColorStop(0, `rgba(${pal.runeColor}, ${0.14 + metro.pulseGlow * 0.14})`);
    beaconGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = beaconGrad;
    ctx.beginPath();
    ctx.arc(ax, ay - ah * 0.72, 74, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawOceanRock(r, pal) {
    ctx.save();
    ctx.translate(r.x, r.y);
    if (r.isBack) ctx.globalAlpha = 0.78;

    // Main faceted rock polygon
    const rockGrad = ctx.createLinearGradient(0, -r.h, 0, 0);
    rockGrad.addColorStop(0, pal.rockMid);
    rockGrad.addColorStop(0.55, pal.rockDark);
    rockGrad.addColorStop(1, pal.nearRidge);

    ctx.fillStyle = rockGrad;
    ctx.beginPath();
    ctx.moveTo(-r.w * 0.56, 8);
    for (const pt of r.pts) {
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.lineTo(r.w * 0.56, 8);
    ctx.closePath();
    ctx.fill();

    // Inner crevice shadow facet
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    ctx.beginPath();
    ctx.moveTo(r.crackOffset, -r.h * 0.85);
    ctx.lineTo(r.w * 0.56, 8);
    ctx.lineTo(r.crackOffset - 6, 8);
    ctx.closePath();
    ctx.fill();

    // Caustic rim-light highlight along top edge
    ctx.strokeStyle = pal.rockRim;
    ctx.globalAlpha = r.isBack ? 0.2 : 0.36 + metro.pulseGlow * 0.14;
    ctx.lineWidth = 2;
    ctx.beginPath();
    r.pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y + 1);
      else ctx.lineTo(pt.x, pt.y + 1);
    });
    ctx.stroke();

    // Glowing mineral crystal cluster growing on select rocks
    if (r.hasCrystal) {
      ctx.globalAlpha = 1;
      const topPt = r.pts[Math.floor(r.pts.length / 2)];
      const cx = topPt.x + 6;
      const cy = topPt.y + 8;
      const pulse = 0.55 + 0.3 * Math.sin(time * 2.2 + r.crystalPhase) + metro.pulseGlow * 0.22;

      const glow = ctx.createRadialGradient(cx, cy - 8, 1, cx, cy - 8, 34);
      glow.addColorStop(0, `rgba(${r.crystalColor}, ${0.5 * pulse})`);
      glow.addColorStop(1, `rgba(${r.crystalColor}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${r.crystalColor}, ${0.88})`;
      const shards = [
        { ox: -5, w: 4, h: 13, tilt: -0.32 },
        { ox: 0, w: 5, h: 19, tilt: 0.04 },
        { ox: 5, w: 3.5, h: 11, tilt: 0.36 },
      ];
      for (const sh of shards) {
        ctx.save();
        ctx.translate(cx + sh.ox, cy);
        ctx.rotate(sh.tilt);
        ctx.beginPath();
        ctx.moveTo(-sh.w, 0);
        ctx.lineTo(0, -sh.h);
        ctx.lineTo(sh.w, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function drawCoralCluster(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    const sway = Math.sin(time * c.speed + c.phase) * 0.14;
    ctx.rotate(sway);
    ctx.strokeStyle = c.color;
    ctx.fillStyle = c.color;
    ctx.lineCap = 'round';

    if (c.type === 'fan') {
      ctx.globalAlpha = 0.72;
      for (let b = 0; b < c.branches; b++) {
        const t = c.branches === 1 ? 0 : b / (c.branches - 1) - 0.5;
        const angle = t * 1.35;
        const len = c.size * (0.78 + (1 - Math.abs(t)) * 0.35);
        const ex = Math.sin(angle) * len;
        const ey = -Math.cos(angle) * len;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ex * 0.45, ey * 0.65, ex, ey);
        ctx.stroke();

        // Glowing tip bud
        ctx.globalAlpha = 0.85 + metro.pulseGlow * 0.15;
        ctx.beginPath();
        ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.72;
      }
    } else {
      // Soft glowing sea anemone tentacles
      ctx.globalAlpha = 0.78;
      for (let b = 0; b < c.branches + 1; b++) {
        const t = b / c.branches - 0.5;
        const wave = Math.sin(time * 2.8 + c.phase + b * 0.9) * 5;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(t * 14, 0);
        ctx.quadraticCurveTo(t * 20 + wave, -c.size * 0.45, t * 24 - wave * 0.4, -c.size * 0.82);
        ctx.stroke();

        ctx.fillStyle = '#fff5e4';
        ctx.beginPath();
        ctx.arc(t * 24 - wave * 0.4, -c.size * 0.82, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = c.color;
      }
    }
    ctx.restore();
  }

  function drawPlatform(plat, pal) {
    ctx.save();
    const halfW = plat.w * 0.5;
    const pulse = 0.45 + metro.pulseGlow * 0.35 + plat.glow * 0.55;

    // Support stone pillar down to seabed
    if (plat.pillar) {
      const pGrad = ctx.createLinearGradient(plat.x - 24, plat.y, plat.x + 24, plat.y);
      pGrad.addColorStop(0, pal.rockDark);
      pGrad.addColorStop(0.5, pal.platformFace);
      pGrad.addColorStop(1, pal.rockDark);
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.moveTo(plat.x - halfW * 0.28, plat.y + plat.h - 2);
      ctx.lineTo(plat.x + halfW * 0.28, plat.y + plat.h - 2);
      ctx.lineTo(plat.x + halfW * 0.42, H + 8);
      ctx.lineTo(plat.x - halfW * 0.42, H + 8);
      ctx.closePath();
      ctx.fill();

      // Vertical carved glow strip on pillar
      ctx.strokeStyle = `rgba(${plat.lightColor}, ${0.22 + metro.pulseGlow * 0.22})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(plat.x, plat.y + plat.h + 10);
      ctx.lineTo(plat.x, H);
      ctx.stroke();
    }

    // Hanging mossy vines beneath platform
    ctx.strokeStyle = `hsla(${pal.kelpHue}, 44%, 28%, 0.65)`;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (const v of plat.vines) {
      const sway = Math.sin(time * 1.4 + v.phase) * 7;
      ctx.beginPath();
      ctx.moveTo(plat.x + v.ox, plat.y + plat.h - 2);
      ctx.quadraticCurveTo(
        plat.x + v.ox + sway,
        plat.y + plat.h + v.len * 0.55,
        plat.x + v.ox + sway * 1.35,
        plat.y + plat.h + v.len
      );
      ctx.stroke();
    }

    // Soft under-platform bioluminescent halo
    const underGlow = ctx.createRadialGradient(plat.x, plat.y + plat.h * 0.5, 8, plat.x, plat.y + plat.h * 0.5, halfW * 1.15);
    underGlow.addColorStop(0, `rgba(${plat.lightColor}, ${0.18 * pulse})`);
    underGlow.addColorStop(1, `rgba(${plat.lightColor}, 0)`);
    ctx.fillStyle = underGlow;
    ctx.beginPath();
    ctx.ellipse(plat.x, plat.y + plat.h * 0.5, halfW * 1.15, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chamfered carved-stone slab face
    const faceGrad = ctx.createLinearGradient(0, plat.y, 0, plat.y + plat.h);
    faceGrad.addColorStop(0, pal.platformTop);
    faceGrad.addColorStop(0.45, pal.platformFace);
    faceGrad.addColorStop(1, pal.rockDark);
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.moveTo(plat.x - halfW, plat.y + 6);
    ctx.lineTo(plat.x - halfW + 10, plat.y);
    ctx.lineTo(plat.x + halfW - 10, plat.y);
    ctx.lineTo(plat.x + halfW, plat.y + 6);
    ctx.lineTo(plat.x + halfW - 14, plat.y + plat.h);
    ctx.lineTo(plat.x - halfW + 14, plat.y + plat.h);
    ctx.closePath();
    ctx.fill();

    // Brass-and-light rim along top surface
    ctx.strokeStyle = pal.platformEdge;
    ctx.globalAlpha = 0.62 + plat.glow * 0.38;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(plat.x - halfW + 8, plat.y + 1);
    ctx.lineTo(plat.x + halfW - 8, plat.y + 1);
    ctx.stroke();

    // Pulsing carved rune pips along the slab front
    ctx.globalAlpha = 1;
    const glintProgress = (time * 0.18 + plat.bobPhase / (Math.PI * 2)) % 1;
    const glintX = plat.x - halfW + 14 + glintProgress * (plat.w - 28);
    const glint = ctx.createLinearGradient(glintX - 20, 0, glintX + 20, 0);
    glint.addColorStop(0, 'rgba(255, 255, 255, 0)');
    glint.addColorStop(0.5, 'rgba(239, 255, 254, 0.82)');
    glint.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.strokeStyle = glint;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(glintX - 20, plat.y + 1);
    ctx.lineTo(glintX + 20, plat.y + 1);
    ctx.stroke();

    const runeCount = 5;
    for (let i = 0; i < runeCount; i++) {
      const rx = plat.x - halfW * 0.56 + (i / (runeCount - 1)) * (halfW * 1.12);
      const ry = plat.y + plat.h * 0.56;
      const runePulse = 0.34 + pulse * 0.34 + Math.max(0, Math.sin(time * 2.4 + i * 0.85 + plat.bobPhase)) * 0.24;
      ctx.fillStyle = `rgba(${pal.runeColor}, ${runePulse})`;
      ctx.beginPath();
      ctx.arc(rx, ry, 2.1 + plat.glow * 1.2 + runePulse * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Twin corner brass lantern pods
    for (const dir of [-1, 1]) {
      const lx = plat.x + dir * (halfW - 10);
      const ly = plat.y - 4;
      const lGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 22 + plat.glow * 14);
      lGlow.addColorStop(0, `rgba(${plat.lightColor}, ${0.7 + plat.glow * 0.3})`);
      lGlow.addColorStop(1, `rgba(${plat.lightColor}, 0)`);
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(lx, ly, 22 + plat.glow * 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e4b45c';
      ctx.fillRect(lx - 4, ly + 1, 8, 4);
      ctx.fillStyle = '#f8ffff';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawGlowLights() {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const gl of glowLights) {
      const breath = 0.72 + 0.28 * Math.sin(time * 1.8 + gl.phase) + metro.pulseGlow * 0.16;
      const haloR = gl.halo * (0.9 + 0.1 * breath);
      const grad = ctx.createRadialGradient(gl.x, gl.y, 1, gl.x, gl.y, haloR);
      grad.addColorStop(0, `rgba(${gl.color}, ${0.42 * breath})`);
      grad.addColorStop(0.35, `rgba(${gl.color}, ${0.15 * breath})`);
      grad.addColorStop(1, `rgba(${gl.color}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gl.x, gl.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f5ffff';
      ctx.globalAlpha = 0.75 * breath;
      ctx.beginPath();
      ctx.arc(gl.x, gl.y, gl.r * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawBiolumSpores() {
    ctx.save();
    for (const sp of biolumSpores) {
      const tw = 0.45 + 0.55 * Math.sin(time * 3.1 + sp.phase);
      const r = sp.r * (0.85 + tw * 0.35);
      const g = ctx.createRadialGradient(sp.x, sp.y, 0.5, sp.x, sp.y, r * 3.8);
      g.addColorStop(0, `rgba(${sp.color}, ${sp.alpha * tw})`);
      g.addColorStop(1, `rgba(${sp.color}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, r * 3.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBackground() {
    const pal = currentLevel().palette;

    // Deep ocean gradient matched to active level
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, pal.top);
    bgGrad.addColorStop(0.28, pal.mid1);
    bgGrad.addColorStop(0.68, pal.mid2);
    bgGrad.addColorStop(1, pal.bottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle sunlit / bioluminescent surface glow
    const surfaceGrad = ctx.createRadialGradient(W * 0.5, -H * 0.08, 20, W * 0.5, 0, W * 0.68);
    surfaceGrad.addColorStop(0, `rgba(${pal.surface}, ${0.28 + metro.pulseGlow * 0.06})`);
    surfaceGrad.addColorStop(0.55, `rgba(${pal.surface}, 0.08)`);
    surfaceGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = surfaceGrad;
    ctx.fillRect(0, 0, W, H * 0.72);

    // Slow drifting light pools add depth beneath the water surface.
    const glowX = W * (0.5 + Math.sin(time * 0.12) * 0.22);
    const glowY = H * (0.34 + Math.cos(time * 0.16) * 0.08);
    const waterGlow = ctx.createRadialGradient(glowX, glowY, 8, glowX, glowY, Math.max(W, H) * 0.62);
    waterGlow.addColorStop(0, `rgba(${pal.caustic}, 0.075)`);
    waterGlow.addColorStop(0.42, `rgba(${pal.ray}, 0.025)`);
    waterGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = waterGlow;
    ctx.fillRect(0, 0, W, H);

    // Animated water surface waves & shimmering caustics
    drawWaterSurface(pal);
    drawCaustics(pal);

    // Swaying volumetric god-rays
    ctx.save();
    for (const ray of godRays) {
      const sway = Math.sin(time * ray.speed + ray.swayOffset) * 34;
      const shimmer = 0.84 + Math.sin(time * 0.72 + ray.swayOffset) * 0.16;
      const topX = ray.x + sway;
      const botX = topX + 95 + sway * 0.5;
      const grad = ctx.createLinearGradient(topX, 0, botX, H * 0.85);
      grad.addColorStop(0, `rgba(${pal.ray}, ${ray.alpha * 1.45 * shimmer})`);
      grad.addColorStop(0.6, `rgba(${pal.ray}, ${ray.alpha * 0.42 * shimmer})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(topX - ray.width * 0.35, 0);
      ctx.lineTo(topX + ray.width * 0.35, 0);
      ctx.lineTo(botX + ray.width * 1.1, H * 0.88);
      ctx.lineTo(botX - ray.width * 0.6, H * 0.88);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Ambient current ribbons & distant fish silhouettes
    drawCurrentStreams(pal);
    drawFishSchool(pal);

    // Distant ridge silhouette & sunken stone arch
    drawRidge(farRidge, pal.farRidge, 0.88, mode === 'playing' ? 12 : 4);
    drawSunkenArch(pal);

    // Back-layer ocean rocks
    for (const r of oceanRocks) {
      if (r.isBack) drawOceanRock(r, pal);
    }

    // Background swaying kelp
    for (const k of kelpFronds) {
      const swayBase = Math.sin(time * k.speed + k.phase);
      ctx.save();
      ctx.strokeStyle = `hsla(${k.hue}, 42%, 20%, 0.75)`;
      ctx.lineWidth = k.thickness;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(k.x, H + 8);
      const segH = k.height / k.segments;
      let cx = k.x;
      let cy = H + 8;
      for (let s = 1; s <= k.segments; s++) {
        const frac = s / k.segments;
        cx = k.x + swayBase * frac * frac * 30 + Math.sin(time * k.speed * 1.3 + k.phase + s * 0.7) * 6 * frac;
        cy = H + 8 - s * segH;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();

      if (k.thickness > 7.4) {
        ctx.fillStyle =
          selectedLevelId === 'hadal'
            ? `rgba(198, 126, 255, ${0.38 + metro.pulseGlow * 0.28})`
            : `rgba(92, 242, 226, ${0.3 + metro.pulseGlow * 0.22})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Underwater stone & glowing brass platforms
    for (const plat of platforms) {
      drawPlatform(plat, pal);
    }

    // Ambient floating glowing lights
    drawGlowLights();

    // Foreground seabed ridge & sculpted ocean rocks
    drawRidge(nearRidge, pal.nearRidge, 0.96, mode === 'playing' ? 26 : 8);
    for (const r of oceanRocks) {
      if (!r.isBack) drawOceanRock(r, pal);
    }

    // Glowing coral fans & anemones
    for (const c of corals) {
      drawCoralCluster(c);
    }

    // Marine snow & bioluminescent firefly spores
    for (const s of marineSnow) {
      const alpha = s.alpha * (0.6 + 0.4 * Math.sin(time * 2.1 + s.twinkle));
      ctx.fillStyle = `rgba(182, 244, 242, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    drawBiolumSpores();

    // Multi-layered shimmering rising bubbles
    for (const b of bubbles) {
      ctx.save();
      const shimmer = Math.sin(time * 3.2 + b.wobble);
      const squash = b.tier === 'hero' ? 1 + shimmer * 0.075 : 1 + shimmer * 0.025;
      const bob = Math.sin(time * 2.1 + b.wobble) * Math.min(1.6, b.r * 0.12);
      ctx.translate(b.x + bob, b.y);
      ctx.rotate(Math.sin(time * 0.85 + b.wobble) * 0.025);
      ctx.scale(squash, 1 / squash);

      ctx.strokeStyle = `rgba(185, 250, 255, ${b.alpha})`;
      ctx.fillStyle = `rgba(140, 236, 246, ${b.alpha * 0.24})`;
      ctx.lineWidth = b.tier === 'hero' ? 1.5 : 1;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Subtle iridescent bottom rim crescent on larger bubbles
      if (b.r >= 3.2) {
        ctx.strokeStyle = `rgba(255, 224, 178, ${b.alpha * 0.55})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, b.r * 0.78, Math.PI * 0.15, Math.PI * 0.65);
        ctx.stroke();
      }

      // Crisp specular reflection dot
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, b.alpha * 1.3)})`;
      ctx.beginPath();
      const glintDrift = Math.sin(time * 1.4 + b.wobble) * b.r * 0.12;
      ctx.arc(-b.r * 0.32 + glintDrift, -b.r * 0.32, b.r * 0.27, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawRidge(points, color, alpha, scrollSpeed) {
    if (!points || points.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, H);
    const shift = (time * scrollSpeed) % W;
    for (let i = 0; i < points.length; i++) {
      const px = points[i].t * W;
      const waveOffset = Math.sin((points[i].t * W + shift) * 0.008) * 14;
      ctx.lineTo(px, points[i].y + waveOffset);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGate(g) {
    ctx.save();
    ctx.translate(g.x, g.y);
    const pulse = 1 + metro.pulseGlow * 0.08;
    ctx.scale(pulse, pulse);

    const grad = ctx.createRadialGradient(0, 0, g.radius * 0.5, 0, 0, g.radius * 1.45);
    grad.addColorStop(0, `rgba(255, 217, 138, ${g.passed ? 0.06 : 0.2 + g.glow * 0.22})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, g.radius * 1.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = g.passed ? 'rgba(92, 242, 226, 0.38)' : '#e4b45c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, g.radius, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = g.passed ? 'rgba(200, 255, 248, 0.4)' : '#ffe7ab';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, g.radius, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function drawPearl(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const glowR = p.r * (2.2 + metro.pulseGlow * 0.45);
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, glowR);
    if (p.golden) {
      glow.addColorStop(0, 'rgba(255, 244, 198, 0.9)');
      glow.addColorStop(0.45, 'rgba(240, 188, 76, 0.48)');
      glow.addColorStop(1, 'rgba(240, 188, 76, 0)');
    } else {
      glow.addColorStop(0, 'rgba(218, 255, 252, 0.85)');
      glow.addColorStop(0.45, 'rgba(92, 242, 226, 0.42)');
      glow.addColorStop(1, 'rgba(92, 242, 226, 0)');
    }
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, glowR, 0, Math.PI * 2);
    ctx.fill();

    const core = ctx.createRadialGradient(-p.r * 0.3, -p.r * 0.35, 1, 0, 0, p.r);
    if (p.golden) {
      core.addColorStop(0, '#fff9e1');
      core.addColorStop(0.55, '#f2c15a');
      core.addColorStop(1, '#9e6c1d');
    } else {
      core.addColorStop(0, '#effffe');
      core.addColorStop(0.55, '#5cf2e2');
      core.addColorStop(1, '#12858c');
    }
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, p.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(-p.r * 0.33, -p.r * 0.33, p.r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCoin(coin) {
    ctx.save();
    ctx.translate(coin.x, coin.y);
    const glowR = coin.r * (2.1 + metro.pulseGlow * 0.35);
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, glowR);
    glow.addColorStop(0, 'rgba(255, 232, 160, 0.68)');
    glow.addColorStop(1, 'rgba(240, 188, 76, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, glowR, 0, Math.PI * 2);
    ctx.fill();

    const coinGradient = ctx.createRadialGradient(-4, -5, 1, 0, 0, coin.r);
    coinGradient.addColorStop(0, '#fff9df');
    coinGradient.addColorStop(0.5, '#ffd35c');
    coinGradient.addColorStop(1, '#a86d1c');
    ctx.fillStyle = coinGradient;
    ctx.beginPath();
    ctx.arc(0, 0, coin.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff0b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, coin.r * 0.66, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.beginPath();
    ctx.arc(-coin.r * 0.3, -coin.r * 0.34, coin.r * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHazard(h) {
    ctx.save();
    const isLivingHazard =
      h.kind === 'angler' || h.kind === 'seeker' || h.kind === 'jelly' ||
      h.kind === 'electric' || h.kind === 'crystal' || h.kind === 'vortex';
    const enemyBob = isLivingHazard ? Math.sin(time * 2.5 + h.phase) * 1.8 : 0;
    const breath = isLivingHazard ? 1 + Math.sin(time * 2.8 + h.phase) * 0.025 : 1;
    ctx.translate(h.x, h.y + enemyBob);
    const beatScale = 1 + h.pulseBoost * 0.14;
    ctx.scale(beatScale * breath, beatScale / breath);

    if (h.kind === 'mine') {
      ctx.rotate(h.rot);
      const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, h.r * 1.9);
      glow.addColorStop(0, `rgba(255, 86, 106, ${0.32 + h.pulseBoost * 0.25})`);
      glow.addColorStop(1, 'rgba(255, 86, 106, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#33222b';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const spikes = 8;
      for (let s = 0; s < spikes; s++) {
        const a = (s / spikes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (h.r * 0.7), Math.sin(a) * (h.r * 0.7));
        ctx.lineTo(Math.cos(a) * (h.r * 1.28), Math.sin(a) * (h.r * 1.28));
        ctx.stroke();

        ctx.fillStyle = '#ff6b7a';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (h.r * 1.28), Math.sin(a) * (h.r * 1.28), 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const body = ctx.createRadialGradient(-h.r * 0.28, -h.r * 0.28, 2, 0, 0, h.r);
      body.addColorStop(0, '#5a3d49');
      body.addColorStop(0.65, '#2b1b24');
      body.addColorStop(1, '#140c12');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.92, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = h.pulseBoost > 0.35 ? '#ffb3bc' : '#ff4d63';
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.kind === 'urchin') {
      // Rolling seabed sea-urchin spike hazard (jump over!)
      ctx.rotate(h.rot);
      const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, h.r * 1.75);
      glow.addColorStop(0, `rgba(255, 118, 92, ${0.34 + h.pulseBoost * 0.25})`);
      glow.addColorStop(1, 'rgba(255, 118, 92, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 1.75, 0, Math.PI * 2);
      ctx.fill();

      const spikes = 10;
      ctx.strokeStyle = '#ff7b61';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      for (let s = 0; s < spikes; s++) {
        const a = (s / spikes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (h.r * 0.45), Math.sin(a) * (h.r * 0.45));
        ctx.lineTo(Math.cos(a) * (h.r * 1.24), Math.sin(a) * (h.r * 1.24));
        ctx.stroke();
      }

      ctx.fillStyle = '#361926';
      ctx.strokeStyle = '#ff8b73';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (h.kind === 'angler') {
      // Animated Deep-Sea Anglerfish enemy (chases when close, stompable from above!)
      const tailWag = Math.sin(time * (h.chasing ? 14 : 7) + h.phase) * 7;
      const lureGlow = h.chasing ? '#ff8e9b' : '#ffe39c';

      // Tail fin
      ctx.fillStyle = '#3a224a';
      ctx.strokeStyle = '#8d5ea8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(h.r * 0.85, 0);
      ctx.lineTo(h.r * 1.55, -11 + tailWag);
      ctx.lineTo(h.r * 1.4, 0);
      ctx.lineTo(h.r * 1.55, 11 + tailWag);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Body
      const body = ctx.createRadialGradient(-4, -5, 3, 0, 0, h.r);
      body.addColorStop(0, h.chasing ? '#80345c' : '#5f3a75');
      body.addColorStop(0.65, '#2b1938');
      body.addColorStop(1, '#140b1c');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.ellipse(0, 0, h.r * 1.05, h.r * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = h.chasing ? '#ff7b8a' : '#8a5ca8';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Animated jaw / teeth
      const jawOpen = Math.abs(Math.sin(time * (h.chasing ? 10 : 4) + h.phase)) * 4;
      ctx.fillStyle = '#f5f2ea';
      ctx.beginPath();
      ctx.moveTo(-h.r * 0.85, 2 + jawOpen * 0.3);
      ctx.lineTo(-h.r * 0.65, 8 + jawOpen * 0.5);
      ctx.lineTo(-h.r * 0.48, 2 + jawOpen * 0.3);
      ctx.closePath();
      ctx.fill();

      // Eye
      ctx.fillStyle = h.chasing ? '#ff5c72' : '#ffd98a';
      ctx.beginPath();
      ctx.arc(-h.r * 0.38, -h.r * 0.24, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#140b1c';
      ctx.beginPath();
      ctx.arc(-h.r * 0.44, -h.r * 0.24, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Hanging bioluminescent lure stalk & bulb
      const lureX = -h.r * 1.18;
      const lureY = -h.r * 0.55 + Math.sin(time * 5 + h.phase) * 3;
      ctx.strokeStyle = '#9c78b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-h.r * 0.2, -h.r * 0.72);
      ctx.quadraticCurveTo(-h.r * 0.85, -h.r * 1.28, lureX, lureY);
      ctx.stroke();

      const lGlow = ctx.createRadialGradient(lureX, lureY, 1, lureX, lureY, h.chasing ? 24 : 18);
      lGlow.addColorStop(0, lureGlow);
      lGlow.addColorStop(1, 'rgba(255, 217, 138, 0)');
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(lureX, lureY, h.chasing ? 24 : 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(lureX, lureY, 3.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.kind === 'seeker') {
      const tailWag = Math.sin(time * 16 + h.phase) * 5;
      ctx.fillStyle = '#9b1e54';
      ctx.beginPath();
      ctx.moveTo(h.r * 0.6, 0);
      ctx.lineTo(h.r * 1.6, -8 + tailWag);
      ctx.lineTo(h.r * 1.45, 0);
      ctx.lineTo(h.r * 1.6, 8 + tailWag);
      ctx.closePath();
      ctx.fill();

      const body = ctx.createLinearGradient(-h.r, -h.r * 0.6, h.r, h.r * 0.6);
      body.addColorStop(0, '#ffb17a');
      body.addColorStop(0.45, '#ec5369');
      body.addColorStop(1, '#68234e');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.ellipse(0, 0, h.r * 1.12, h.r * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffc7a0';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#fff6dc';
      ctx.beginPath();
      ctx.moveTo(-h.r * 0.9, 2);
      ctx.lineTo(-h.r * 0.55, 8);
      ctx.lineTo(-h.r * 0.35, 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff3d4';
      ctx.beginPath();
      ctx.arc(-h.r * 0.48, -h.r * 0.2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5c1535';
      ctx.beginPath();
      ctx.arc(-h.r * 0.52, -h.r * 0.2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.kind === 'crystal') {
      ctx.rotate(h.rot);
      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, h.r * 2);
      glow.addColorStop(0, 'rgba(92, 242, 226, 0.62)');
      glow.addColorStop(1, 'rgba(92, 242, 226, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 2, 0, Math.PI * 2);
      ctx.fill();

      const crystal = ctx.createLinearGradient(-h.r, -h.r, h.r, h.r);
      crystal.addColorStop(0, '#e6fffb');
      crystal.addColorStop(0.42, '#5cf2e2');
      crystal.addColorStop(1, '#176a89');
      ctx.fillStyle = crystal;
      ctx.strokeStyle = '#c4fff7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -h.r * 1.4);
      ctx.lineTo(h.r * 0.72, -h.r * 0.25);
      ctx.lineTo(h.r * 0.48, h.r * 0.95);
      ctx.lineTo(-h.r * 0.38, h.r * 1.1);
      ctx.lineTo(-h.r * 0.78, -h.r * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.72)';
      ctx.beginPath();
      ctx.moveTo(0, -h.r * 1.2);
      ctx.lineTo(-h.r * 0.12, h.r * 0.72);
      ctx.stroke();
    } else if (h.kind === 'electric') {
      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, h.r * 2.2);
      glow.addColorStop(0, 'rgba(198, 126, 255, 0.72)');
      glow.addColorStop(1, 'rgba(92, 242, 226, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#9cf8ff';
      ctx.lineWidth = 2;
      for (let arc = 0; arc < 4; arc++) {
        const start = time * 2 + arc * Math.PI * 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, h.r * 1.25, start, start + 0.72);
        ctx.stroke();
      }

      const orb = ctx.createRadialGradient(-h.r * 0.3, -h.r * 0.35, 1, 0, 0, h.r);
      orb.addColorStop(0, '#ffffff');
      orb.addColorStop(0.42, '#8af7ff');
      orb.addColorStop(1, '#6140bd');
      ctx.fillStyle = orb;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.82, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.kind === 'vortex') {
      ctx.rotate(time * 1.8 + h.phase);
      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, h.r * 2.4);
      glow.addColorStop(0, 'rgba(27, 8, 52, 0.94)');
      glow.addColorStop(0.5, 'rgba(117, 49, 184, 0.68)');
      glow.addColorStop(1, 'rgba(117, 49, 184, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(198, 126, 255, 0.9)';
      ctx.lineWidth = 3;
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        ctx.arc(0, 0, h.r * (0.55 + ring * 0.28), ring * 1.6, ring * 1.6 + Math.PI * 1.35);
        ctx.stroke();
      }

      ctx.fillStyle = '#170d2a';
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.48, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const glow = ctx.createRadialGradient(0, -2, 2, 0, 0, h.r * 2.1);
      glow.addColorStop(0, `rgba(216, 124, 255, ${0.42 + h.pulseBoost * 0.2})`);
      glow.addColorStop(1, 'rgba(180, 90, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(216, 146, 255, 0.72)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      for (let t = -2; t <= 2; t++) {
        ctx.beginPath();
        const tx = t * (h.r * 0.28);
        ctx.moveTo(tx, h.r * 0.2);
        const wave = Math.sin(time * 5 + h.phase + t) * 7;
        ctx.quadraticCurveTo(tx + wave, h.r * 0.95, tx - wave * 0.7, h.r * 1.6);
        ctx.stroke();
      }

      const bell = ctx.createRadialGradient(0, -h.r * 0.25, 2, 0, 0, h.r);
      bell.addColorStop(0, '#f4d9ff');
      bell.addColorStop(0.55, '#b86bff');
      bell.addColorStop(1, '#581f8e');
      ctx.fillStyle = bell;
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.92, Math.PI, 0, false);
      ctx.quadraticCurveTo(h.r * 0.45, h.r * 0.35, 0, h.r * 0.24);
      ctx.quadraticCurveTo(-h.r * 0.45, h.r * 0.35, -h.r * 0.92, 0);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  function drawPlayer() {
    ctx.save();
    const movingHoriz = Math.abs(player.vx) > 16;
    const bobAmount = player.grounded ? (movingHoriz ? 0.7 : 1.2) : 1.6;
    const visualBob = Math.sin(time * (movingHoriz ? 6.5 : 2.6) + player.walkPhase) * bobAmount;
    const breathing = 1 + Math.sin(time * 2.7 + player.propPhase * 0.12) * (movingHoriz ? 0.008 : 0.018);
    ctx.translate(player.x, player.y + visualBob);

    if (player.invuln > 0 && mode === 'playing') {
      if (Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.58;
    }

    const swimTilt = player.grounded ? Math.sin(time * 1.8) * 0.012 : clamp(player.vy * 0.00004, -0.035, 0.035);
    ctx.rotate(player.angle + swimTilt);
    ctx.scale(player.facing * (player.squashX || 1), (player.squashY || 1) * breathing);

    const legSwing = player.grounded
      ? movingHoriz
        ? Math.sin(player.walkPhase) * 8.5
        : 0
      : Math.sin(player.walkPhase) * 6;
    const armSwing = player.grounded
      ? movingHoriz
        ? -Math.sin(player.walkPhase) * 7
        : Math.sin(time * 2.4) * 2
      : -6;

    // Headlamp volumetric beam
    const beam = ctx.createLinearGradient(12, -8, 195, -8);
    beam.addColorStop(0, `rgba(255, 236, 178, ${0.24 + player.glow * 0.14})`);
    beam.addColorStop(0.55, 'rgba(92, 242, 226, 0.08)');
    beam.addColorStop(1, 'rgba(92, 242, 226, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(10, -14);
    ctx.lineTo(195, -52);
    ctx.lineTo(195, 42);
    ctx.lineTo(10, -2);
    ctx.closePath();
    ctx.fill();

    // Soft bioluminescent aura
    const auraRadius = (48 + player.glow * 18) * (1 + Math.sin(time * 2.4 + player.propPhase * 0.12) * 0.035);
    const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, auraRadius);
    aura.addColorStop(0, `rgba(92, 242, 226, ${0.22 + player.glow * 0.28})`);
    aura.addColorStop(1, 'rgba(92, 242, 226, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // Back oxygen tank
    ctx.fillStyle = '#c8953b';
    ctx.strokeStyle = '#3f280e';
    ctx.lineWidth = 1.6;
    roundRect(ctx, -16, -2, 8, 16, 4);
    ctx.fill();
    ctx.stroke();

    // Animated legs & brass diving boots
    ctx.lineCap = 'round';
    // Back leg
    ctx.strokeStyle = '#1b5061';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-4, 10);
    ctx.lineTo(-4 - legSwing, 21);
    ctx.stroke();
    ctx.fillStyle = '#b9832f';
    ctx.beginPath();
    ctx.ellipse(-2 - legSwing, 21.5, 6, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front leg
    ctx.strokeStyle = '#246b80';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(4, 10);
    ctx.lineTo(4 + legSwing, 21);
    ctx.stroke();
    ctx.fillStyle = '#e4b45c';
    ctx.beginPath();
    ctx.ellipse(6 + legSwing, 21.5, 6, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Diving suit torso
    const suitGrad = ctx.createLinearGradient(-10, -2, 10, 14);
    suitGrad.addColorStop(0, '#2c7e94');
    suitGrad.addColorStop(1, '#123e4f');
    ctx.fillStyle = suitGrad;
    ctx.strokeStyle = '#0c2836';
    ctx.lineWidth = 1.8;
    roundRect(ctx, -10, -3, 20, 18, 7);
    ctx.fill();
    ctx.stroke();

    // Brass belt buckle
    ctx.fillStyle = '#e4b45c';
    ctx.fillRect(-10, 9, 20, 3.5);
    ctx.fillStyle = '#5cf2e2';
    ctx.fillRect(-2.5, 8.8, 5, 4);

    // Front arm
    ctx.strokeStyle = '#2d8299';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(2, 2);
    ctx.lineTo(9 + armSwing * 0.5, 9 + armSwing * 0.6);
    ctx.stroke();
    ctx.fillStyle = '#e4b45c';
    ctx.beginPath();
    ctx.arc(9 + armSwing * 0.5, 9 + armSwing * 0.6, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Brass diving helmet
    const helmGrad = ctx.createRadialGradient(-4, -17, 2, 0, -10, 16);
    helmGrad.addColorStop(0, '#ffe8a8');
    helmGrad.addColorStop(0.55, '#c9933c');
    helmGrad.addColorStop(1, '#613f14');
    ctx.fillStyle = helmGrad;
    ctx.beginPath();
    ctx.arc(0, -10, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#40290d';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Glowing cyan glass visor dome
    const visorGrad = ctx.createRadialGradient(8, -14, 1.5, 5, -10, 10.5);
    visorGrad.addColorStop(0, '#effffe');
    visorGrad.addColorStop(0.45, '#5cf2e2');
    visorGrad.addColorStop(1, '#0c5b6e');
    ctx.fillStyle = visorGrad;
    ctx.beginPath();
    ctx.arc(5, -10, 9.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f1ca78';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Visor specular glint
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    const visorGlint = 7.5 + Math.sin(time * 1.6 + player.propPhase * 0.08) * 1.1;
    ctx.ellipse(visorGlint, -13.5, 3, 1.6, -0.45, 0, Math.PI * 2);
    ctx.fill();

    // Top metronome antenna beacon
    ctx.strokeStyle = '#e4b45c';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-2, -24);
    ctx.lineTo(-2, -31);
    ctx.lineTo(4, -31);
    ctx.stroke();
    ctx.fillStyle = metro.pulseGlow > 0.45 ? '#ffe7a1' : '#5cf2e2';
    ctx.beginPath();
    ctx.arc(4, -31, 3 + metro.pulseGlow * 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawShockwaves() {
    for (const r of ambientRings) {
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = Math.max(0, r.alpha);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const sw of shockwaves) {
      const alpha = Math.max(0, sw.life / sw.maxLife);
      ctx.save();
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = alpha * 0.92;
      ctx.lineWidth = sw.quality === 'perfect' ? 5.5 : 3.5;
      ctx.shadowColor = sw.color;
      ctx.shadowBlur = sw.quality === 'perfect' ? 18 : 10;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = alpha * 0.16;
      ctx.fillStyle = sw.color;
      ctx.fill();
      ctx.restore();
    }
  }

  function drawParticlesAndPopups() {
    for (const pt of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const pop of popups) {
      const alpha = Math.max(0, pop.life / pop.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${Math.round(16 * pop.scale)}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#02101a';
      ctx.fillText(pop.text, pop.x, pop.y + 2);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }
  }

  function drawVignette() {
    const vig = ctx.createRadialGradient(
      W * 0.5,
      H * 0.45,
      Math.min(W, H) * 0.25,
      W * 0.5,
      H * 0.5,
      Math.max(W, H) * 0.72
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(1, 8, 16, 0.58)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    if (hitFlash > 0) {
      ctx.fillStyle = `rgba(255, 76, 98, ${hitFlash * 0.28})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function drawMetronome() {
    if (mode !== 'playing' && mode !== 'paused') return;
    const mw = 280;
    const mh = 84;
    metroCtx.clearRect(0, 0, mw, mh);

    const cx = mw / 2;
    const cy = mh - 14;

    metroCtx.fillStyle = 'rgba(4, 22, 34, 0.7)';
    metroCtx.strokeStyle = 'rgba(124, 225, 220, 0.3)';
    metroCtx.lineWidth = 1.4;
    roundRect(metroCtx, 16, 18, mw - 32, 46, 23);
    metroCtx.fill();
    metroCtx.stroke();

    const sweetW = 46;
    const offsetRatio = metro.offsetSeconds() / metro.period;
    const inSweet = offsetRatio <= 0.16;
    metroCtx.fillStyle = inSweet ? 'rgba(255, 217, 138, 0.34)' : 'rgba(92, 242, 226, 0.14)';
    roundRect(metroCtx, cx - sweetW / 2, 22, sweetW, 38, 18);
    metroCtx.fill();

    const travel = 96;
    const distFromCenter = (1 - metro.phase) * travel;
    const pipAlpha = 0.25 + metro.phase * 0.75;
    for (const dir of [-1, 1]) {
      const px = cx + dir * distFromCenter;
      metroCtx.fillStyle = metro.phase > 0.84 ? `rgba(255, 217, 138, ${pipAlpha})` : `rgba(92, 242, 226, ${pipAlpha})`;
      metroCtx.beginPath();
      metroCtx.arc(px, 41, 6 + metro.phase * 2, 0, Math.PI * 2);
      metroCtx.fill();
    }

    metroCtx.save();
    metroCtx.translate(cx, 41);
    const scale = 1 + metro.pulseGlow * 0.42;
    metroCtx.scale(scale, scale);
    metroCtx.rotate(Math.PI / 4);
    metroCtx.fillStyle = metro.pulseGlow > 0.3 ? '#ffe7a6' : '#5cf2e2';
    metroCtx.shadowColor = metro.pulseGlow > 0.3 ? '#ffd98a' : '#5cf2e2';
    metroCtx.shadowBlur = 10 + metro.pulseGlow * 14;
    metroCtx.fillRect(-7, -7, 14, 14);
    metroCtx.restore();

    const swing = Math.sin((metro.beatIndex + metro.phase) * Math.PI) * 0.56;
    metroCtx.save();
    metroCtx.translate(cx, cy + 4);
    metroCtx.rotate(swing);
    metroCtx.strokeStyle = 'rgba(228, 180, 92, 0.75)';
    metroCtx.lineWidth = 2.4;
    metroCtx.beginPath();
    metroCtx.moveTo(0, 0);
    metroCtx.lineTo(0, -64);
    metroCtx.stroke();
    metroCtx.fillStyle = '#ffe5a3';
    metroCtx.beginPath();
    metroCtx.arc(0, -48, 4.5, 0, Math.PI * 2);
    metroCtx.fill();
    metroCtx.restore();
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function render() {
    ctx.save();
    if (shakeMag > 0.2) {
      ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
    }

    drawBackground();

    for (const g of gates) drawGate(g);
    drawShockwaves();
    for (const p of pearls) drawPearl(p);
    for (const coin of coins) drawCoin(coin);
    for (const h of hazards) drawHazard(h);
    drawPlayer();
    drawParticlesAndPopups();
    drawVignette();

    ctx.restore();
    drawMetronome();
  }

  // Main Animation Loop
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // Event Listeners
  window.addEventListener('resize', resize);

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    const isInteractiveFocus =
      e.target && ['BUTTON', 'A', 'INPUT', 'SELECT'].includes(e.target.tagName);

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      if (!(isInteractiveFocus && code === 'Space' && mode !== 'playing')) {
        e.preventDefault();
      }
    }
    keys.add(code);

    if (code === 'KeyM') {
      audio.toggleMute();
      return;
    }

    if (code === 'Escape') {
      if (isMenuModalOpen()) {
        audio.ensure();
        audio.playUiClick(400);
        closeMenuModals();
        return;
      }
      if (mode === 'playing') pauseGame();
      else if (mode === 'paused') resumeGame();
      return;
    }

    if (code === 'KeyP') {
      if (mode === 'playing') pauseGame();
      else if (mode === 'paused') resumeGame();
      return;
    }

    if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
      if (mode === 'playing' && !e.repeat) {
        player.jumpBuffer = 0.12;
      } else if (code === 'Space' && mode === 'title' && !isMenuModalOpen() && !isInteractiveFocus) {
        startGame('endless');
      } else if (code === 'Space' && mode === 'gameover' && gameOverLock <= 0 && !isInteractiveFocus) {
        restartCurrentGame();
      }
    }

    if (code === 'KeyE' || code === 'ShiftLeft' || code === 'ShiftRight') {
      if (mode === 'playing' && !e.repeat) {
        triggerPulse();
      }
    }

    if (code === 'Enter') {
      if (mode === 'title' && !isMenuModalOpen() && !isInteractiveFocus) startGame('endless');
      else if (mode === 'paused' && !isInteractiveFocus) resumeGame();
      else if (mode === 'gameover' && gameOverLock <= 0 && !isInteractiveFocus) restartCurrentGame();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
    // Variable jump height when releasing jump early
    if (
      mode === 'playing' &&
      (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') &&
      player.vy < -160
    ) {
      player.vy *= 0.56;
    }
  });

  window.addEventListener('blur', () => {
    keys.clear();
    pointer.active = false;
  });

  // Canvas pointer: click pulses; hold/drag steers
  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'playing') return;
    pointer.active = true;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    triggerPulse();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointer.active) return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  window.addEventListener('pointerup', () => {
    pointer.active = false;
  });

  // Close modals when clicking the dark backdrop outside the card
  stageSelectOverlay.addEventListener('click', (e) => {
    if (e.target === stageSelectOverlay) {
      audio.ensure();
      audio.playUiClick(400);
      closeMenuModals();
    }
  });

  levelsOverlay.addEventListener('click', (e) => {
    if (e.target === levelsOverlay) {
      audio.ensure();
      audio.playUiClick(400);
      closeMenuModals();
    }
  });

  instructionsOverlay.addEventListener('click', (e) => {
    if (e.target === instructionsOverlay) {
      audio.ensure();
      audio.playUiClick(400);
      closeMenuModals();
    }
  });

  // Main Menu & Modal Buttons
  btnStart.addEventListener('click', () => startGame('endless'));
  btnLevel1.addEventListener('click', () => startGame('level1'));
  btnLevel2.addEventListener('click', () => {
    if (level2Unlocked) startGame('level2');
  });
  btnLevel3.addEventListener('click', () => {
    if (level3Unlocked) startGame('level3');
  });
  btnLevels.addEventListener('click', openStageSelect);
  btnZones.addEventListener('click', openLevelsModal);
  btnInstructions.addEventListener('click', openInstructionsModal);

  btnStageSelectBack.addEventListener('click', () => {
    audio.ensure();
    audio.playUiClick(400);
    closeMenuModals();
  });
  btnStageSelectEndless.addEventListener('click', () => startGame('endless'));

  btnLevelsBack.addEventListener('click', () => {
    audio.ensure();
    audio.playUiClick(400);
    closeMenuModals();
  });
  btnLevelsPlay.addEventListener('click', () => startGame('endless'));

  btnInstructionsBack.addEventListener('click', () => {
    audio.ensure();
    audio.playUiClick(400);
    closeMenuModals();
  });
  btnInstructionsPlay.addEventListener('click', () => startGame('endless'));

  levelCards.forEach((card) => {
    card.addEventListener('click', () => {
      applyLevelSelection(card.dataset.level, true);
    });
  });

  // In-game & Pause & Game Over Buttons
  btnPause.addEventListener('click', pauseGame);
  btnResume.addEventListener('click', resumeGame);
  btnRestartPause.addEventListener('click', () => {
    restartCurrentGame();
    btnPause.focus();
  });
  btnMenuPause.addEventListener('click', () => {
    audio.ensure();
    audio.playUiClick(430);
    showTitle();
  });
  btnRetry.addEventListener('click', restartCurrentGame);
  btnTitle.addEventListener('click', () => {
    audio.ensure();
    audio.playUiClick(430);
    showTitle();
  });
  btnStageRetry.addEventListener('click', restartCurrentGame);
  btnLevelCompleteNext.addEventListener('click', startNextStage);
  btnLevelCompleteEndless.addEventListener('click', () => startGame('endless'));
  btnLevelCompleteTitle.addEventListener('click', () => {
    audio.ensure();
    audio.playUiClick(430);
    showTitle();
  });

  // Synced Mute / Sound Buttons
  for (const btn of muteButtons) {
    if (!btn) continue;
    btn.addEventListener('click', () => {
      audio.toggleMute();
    });
  }

  // Initialize
  updateMuteIcons();
  updateLevel2UnlockUi();
  updateLevel3UnlockUi();
  applyLevelSelection(selectedLevelId, false);
  resize();
  showTitle();
  requestAnimationFrame(loop);
})();

