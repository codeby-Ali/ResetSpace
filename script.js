'use strict';

// Default data & static prompts

/**
 * Energy Battery advice content tailored to user energy levels
 */
const BATTERY_DATA = {
  10: {
    title: '10% — Survival Mode',
    statusClass: 'level-10',
    indicatorColor: '#e06c55',
    motto: '"Today is for gentle preservation, not conquering mountains."',
    focus: [
      "Keep a flask of warm water or light herbal chai nearby and sip through the hour.",
      "Turn off the bright tubelights and dim ur screen.",
      "Get cozy under a light blanket or wrap a soft stole around yourslf.",
      "Don't stress over any decisions right now everything else can wait."
    ],
    skip: [
      'Guilt over unopened emails or missed gym sessions',
      'Explaining your fatigue to anyone who drains you',
      'Trying to conquer complex problem-solving tasks'
    ],
    permission: 'You do not have to be productive to justify your existence. Simply resting is a complete day.'
  },
  50: {
    title: '50% — The Measured Rhythm',
    statusClass: 'level-50',
    indicatorColor: '#d69842',
    motto: '"Progress through steady pacing, not burning through reserves."',
    focus: [
      'Go through your priority list and choose ONE thing u can do best',
      'Take a mandatory 5-minute pause every 25 minutes of work',
      'Eat a nutritious, healthy lunch',
      'Stand up and stretch your spine between tasks'
    ],
    skip: [
      'Multitasking with twenty open browser tabs',
      'Saying yes to new favors or spontaneous meetings',
      'Racing the clock to prove your efficiency'
    ],
    permission: 'You don’t need to finish the whole to do list today. Moving one single piece into place is more than enough.'
  },
  100: {
    title: '100% — Flow & Expansion',
    statusClass: 'level-100',
    indicatorColor: '#3e986b',
    motto: 'Channel your clarity with intention, but leave fuel in the tank.',
    focus: [
      'Tackle a pending assignment or creative idea while ur mind is sharp',
      'Give a hand to ur parents, by helping in kitchen(Arranging groceries, clearing mess around home)',
      'Go for a walk around your society, clear your mind and refresh your body',
      'Organize ur phone gallery, laptop downloads or study table',
    ],
    skip: [
      'Draining ur battery 100% just because u are in good mood today',
      'Skipping water breaks simply because u dont feel of drinking',
      'Absorbing and consoling others just because you have capacity'
    ],
    permission: 'Ride good today, keep what is left for next day, as u dont know what u might experience next day'
  }
};

/**
 * Curated zero-effort micro-actions for somatic nervous system reset
 */
const MICRO_ACTIONS = [
  {
    id: 'act-1',
    category: 'Physical Somatic',
    duration: '20 seconds',
    icon: '💧',
    title: 'Mindful Hydration Sip',
    description: 'Fill a glass with cool water. Take three deliberate, slow swallows, paying attention to the water droplet traveling down your throat.',
    sensoryTip: 'Why it works: Deliberate swallowing activates the vagus nerve, initiating your parasympathetic "rest and digest" calming response.'
  },
  {
    id: 'act-2',
    category: 'Muscular Release',
    duration: '15 seconds',
    icon: '🧘',
    title: 'Jaw & Tongue Release',
    description: 'Unclench your jaw. Let your bottom teeth part from your top teeth, and drop your tongue gently from the roof of your mouth.',
    sensoryTip: 'Why it works: The temporomandibular joint is the primary reservoir for unconscious stress tension in the body.'
  },
  {
    id: 'act-3',
    category: 'Posture & Alignment',
    duration: '30 seconds',
    icon: '🌿',
    title: 'Shoulder Drop & Roll',
    description: 'Inhale and bring your shoulders all the way up to your ears. Hold for two seconds, then exhale forcefully and drop them completely down.',
    sensoryTip: 'Why it works: Contracting then deliberately releasing tight trapezius muscles signals immediate safety to the nervous system.'
  },
  {
    id: 'act-4',
    category: 'Visual Decompression',
    duration: '20 seconds',
    icon: '👁️',
    title: 'The 20-20 Horizon Soften',
    description: 'Look away from your screen. Find an object at least 20 feet away (or look out the nearest window) and soften your gaze for 20 seconds.',
    sensoryTip: 'Why it works: Dilating focal distance relaxes the ciliary muscles in your eyes and signals the brain to dial down hypervigilance.'
  },
  {
    id: 'act-5',
    category: 'Breath Regulation',
    duration: '45 seconds',
    icon: '🌬️',
    title: 'Physiological Sigh',
    description: 'Take two quick inhales through your nose (one deep, followed immediately by another short top-up inhale), then let out a long, slow sigh through your mouth.',
    sensoryTip: 'Why it works: Stanford neurobiology studies show the two-step physiological sigh is the fastest natural way to lower autonomic arousal.'
  },
  {
    id: 'act-6',
    category: 'Grounding Senses',
    duration: '30 seconds',
    icon: '🖐️',
    title: 'Texture & Temperature Touch',
    description: 'Touch two contrasting textures right around you (e.g. the cool smooth glass of a phone and the knit weave of your shirt). Notice the tactile shift.',
    sensoryTip: 'Why it works: Diverting sensory focus to tangible surfaces interrupts ruminative thought loops in the prefrontal cortex.'
  },
  {
    id: 'act-7',
    category: 'Somatic Touch',
    duration: '30 seconds',
    icon: '🤍',
    title: 'Hand Over Heart Calm',
    description: 'Place your warm palm flat against the center of your chest. Feel the rise and fall of your ribs for three continuous breaths.',
    sensoryTip: 'Why it works: Gentle, warm touch releases oxytocin, reducing cortisol levels and creating an innate sensation of safety.'
  },
  {
    id: 'act-8',
    category: 'Audio Reset',
    duration: '20 seconds',
    icon: '🔔',
    title: 'The Farthest Sound',
    description: 'Close your eyes. Strain gently to detect the single farthest ambient sound you can hear right now — distant traffic, birds, wind, or hum.',
    sensoryTip: 'Why it works: Active auditory scanning shifts the brain from inward-focused anxiety to benign external observation.'
  }
];

/**
 * Reassuring quotes displayed post-shred
 */
const REASSURANCE_QUOTES = [
  '"That thought has been reduced to dust. You are no longer required to carry it."',
  '"Thoughts are just weather patterns passing through the sky of your mind. The sky remains untouched."',
  '"You have permission to let go of what you cannot control in this exact second."',
  '"Released into the void. Breathe in clean clarity; exhale what is already in the past."',
  '"You are not the thoughts you experience; you are the serene observer behind them."'
];

/**
 * Starter diary reflections for first-time visitors
 */
const STARTER_VAULT_ITEMS = [
  {
    id: 'diary-entry-1',
    title: 'Late Night Realization',
    category: 'Daily Reflection',
    note: 'Sometimes you just have to log off and realize tomorrow is another fresh start. No need to overthink everything at 1 AM.',
    timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  },
  {
    id: 'diary-entry-2',
    title: 'Things I’m Grateful For Today',
    category: 'Gratitude',
    note: 'Finished my assignments on time, enjoyed a hot meal without rushing, and finally took a deep breath.',
    timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  },
  {
    id: 'diary-entry-3',
    title: 'Note to Future Me',
    category: 'Secret Note',
    note: 'Stop doubting your path. You have handled tough days before, and you will navigate this one too.',
    timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
];

// Offline Web Audio API sound generator

class AmbientSoundEngine {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.noiseNode = null;
    this.gainNode = null;
    this.filterNode = null;
  }

  /**
   * Initializes or resumes the AudioContext on user interaction
   */
  initContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  /**
   * Generates continuous gentle pink/brown noise mimicking distant soothing rainfall
   */
  startAmbientRain() {
    this.initContext();
    if (!this.audioCtx) return;

    // Buffer of pink-ish noise (2 seconds looped)
    const bufferSize = this.audioCtx.sampleRate * 2;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    this.noiseNode = this.audioCtx.createBufferSource();
    this.noiseNode.buffer = noiseBuffer;
    this.noiseNode.loop = true;

    // Low-pass filter for cozy warm acoustic dampening
    this.filterNode = this.audioCtx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(600, this.audioCtx.currentTime);

    // Master volume gain
    this.gainNode = this.audioCtx.createGain();
    this.gainNode.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
    this.gainNode.gain.exponentialRampToValueAtTime(0.2, this.audioCtx.currentTime + 1.5);

    // Audio routing
    this.noiseNode.connect(this.filterNode);
    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(this.audioCtx.destination);

    this.noiseNode.start();
    this.isPlaying = true;
  }

  /**
   * Smoothly fades out and stops ambient noise
   */
  stopAmbientRain() {
    if (!this.isPlaying || !this.gainNode) return;
    const now = this.audioCtx.currentTime;
    this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, now);
    this.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    setTimeout(() => {
      if (this.noiseNode) {
        try { this.noiseNode.stop(); } catch (e) { /* ignore */ }
        this.noiseNode.disconnect();
      }
      this.isPlaying = false;
    }, 850);
  }

  /**
   * Synthesizes mechanical paper shredding crinkle effect
   */
  playShredSound() {
    this.initContext();
    if (!this.audioCtx) return;

    const duration = 1.4;
    const bufferSize = this.audioCtx.sampleRate * duration;
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // Crackle + white noise burst
      const isBurst = Math.random() > 0.85;
      data[i] = (Math.random() * 2 - 1) * (isBurst ? 0.4 : 0.08);
    }

    const noise = this.audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, this.audioCtx.currentTime);
    filter.Q.setValueAtTime(2.5, this.audioCtx.currentTime);

    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    noise.start();
  }

  /**
   * Subtle positive chime when an action is completed
   */
  playChimeSound() {
    this.initContext();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, this.audioCtx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, this.audioCtx.currentTime + 0.2); // E5

    gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.85);
  }
}

const soundEngine = new AmbientSoundEngine();

// Battery drag slider & advice switcher

const EnergyBatteryModule = (() => {
  const batteryProgressBar = document.getElementById('batSlider');
  const batteryFill = document.getElementById('batFill');
  const batteryPercentageDisplay = document.getElementById('batPctTxt');
  const batteryCapacityLabel = document.getElementById('batCapLbl');

  const advicePercentBadge = document.getElementById('advPctBadge');
  const adviceLevelTitle = document.getElementById('advLvlTitle');
  const adviceStatusText = document.getElementById('advStatusTxt');
  const adviceStatusPill = document.getElementById('advStatusPill');
  const adviceMotto = document.getElementById('advMotto');
  const adviceFocusList = document.getElementById('advFocusUl');
  const adviceSkipList = document.getElementById('advSkipUl');
  const advicePermissionText = document.getElementById('advNoteTxt');
  const adviceBody = document.getElementById('advBody');
  const presetBtns = document.querySelectorAll('.preset-btn');

  let isDragging = false;
  let lastDataKey = null;

  function render(level) {
    const clampedLevel = Math.max(0, Math.min(100, Math.round(level)));
    let rangeClass = 'level-mid';
    let capacityText = 'Pacing Steady';
    let statusText = 'Pacing Steady';
    let indicatorColor = '#d6c242ff';
    let rangeLabel = 'The Measured Rhythm';
    let dataKey = 50;

    if (clampedLevel <= 33) {
      rangeClass = 'level-low';
      capacityText = 'Surviving & Conserving';
      statusText = 'Conserving Energy';
      indicatorColor = '#ff2a00ff';
      rangeLabel = 'Survival Mode';
      dataKey = 10;
    } else if (clampedLevel >= 70) {
      rangeClass = 'level-high';
      capacityText = 'Abundant Reservoir';
      statusText = 'Abundant Flow';
      indicatorColor = '#20c974ff';
      rangeLabel = 'Flow & Expansion';
      dataKey = 100;
    }

    const data = BATTERY_DATA[dataKey];
    if (!data) return;

    // 1. Update Battery Visuals
    if (batteryFill) {
      batteryFill.style.height = `${clampedLevel}%`;
      batteryFill.className = `bat-fill ${rangeClass}`;
    }

    if (batteryPercentageDisplay) {
      batteryPercentageDisplay.textContent = `${clampedLevel}%`;
    }

    if (batteryProgressBar) {
      batteryProgressBar.setAttribute('aria-valuenow', clampedLevel);
    }

    if (batteryCapacityLabel) {
      batteryCapacityLabel.textContent = `Capacity: ${capacityText}`;
    }

    // 2. Update Dynamic Advice Header
    if (advicePercentBadge) {
      advicePercentBadge.textContent = `${clampedLevel}%`;
      advicePercentBadge.style.color = indicatorColor;
      advicePercentBadge.style.borderColor = indicatorColor;
    }

    if (adviceLevelTitle) {
      adviceLevelTitle.textContent = rangeLabel;
    }

    if (adviceStatusText) {
      adviceStatusText.textContent = statusText;
    }

    if (adviceStatusPill) {
      const indicator = adviceStatusPill.querySelector('.adv-dot');
      if (indicator) {
        indicator.style.backgroundColor = indicatorColor;
        indicator.style.boxShadow = `0 0 10px ${indicatorColor}`;
      }
    }

    if (adviceMotto) {
      adviceMotto.textContent = data.motto;
    }

    // 3. Update Dynamic Body with smooth transition on state change
    if (dataKey !== lastDataKey) {
      if (adviceBody) {
        adviceBody.classList.add('fade-transition');
        setTimeout(() => {
          adviceBody.classList.remove('fade-transition');
        }, 180);
      }
      lastDataKey = dataKey;
    }

    if (adviceFocusList) {
      adviceFocusList.innerHTML = data.focus.map(item => `<li>${item}</li>`).join('');
    }

    if (adviceSkipList) {
      adviceSkipList.innerHTML = data.skip.map(item => `<li>${item}</li>`).join('');
    }

    if (advicePermissionText) {
      advicePermissionText.textContent = data.permission;
    }

    // 4. Update Quick Preset Button Highlights
    presetBtns.forEach(btn => {
      const presetVal = parseInt(btn.dataset.preset, 10);
      let isActive = false;
      if (presetVal === 10 && clampedLevel <= 25) isActive = true;
      else if (presetVal === 50 && clampedLevel > 25 && clampedLevel < 70) isActive = true;
      else if (presetVal === 100 && clampedLevel >= 70) isActive = true;

      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function updateLevelFromPointer(clientY) {
    if (!batteryProgressBar) return;

    const rect = batteryProgressBar.getBoundingClientRect();
    if (rect.height <= 0) return;

    // Bottom of battery = 0%, top of battery = 100%
    const distanceFromBottom = rect.bottom - clientY;
    const rawPercent = (distanceFromBottom / rect.height) * 100;
    render(rawPercent);
  }

  function init() {
    if (!batteryProgressBar) return;

    // Pointer Dragging for Battery
    batteryProgressBar.addEventListener('pointerdown', (e) => {
      isDragging = true;
      batteryProgressBar.classList.add('is-dragging');
      batteryProgressBar.setPointerCapture(e.pointerId);
      updateLevelFromPointer(e.clientY);
    });

    batteryProgressBar.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateLevelFromPointer(e.clientY);
    });

    function stopDragging(e) {
      if (!isDragging) return;
      isDragging = false;
      batteryProgressBar.classList.remove('is-dragging');
      if (batteryProgressBar.hasPointerCapture(e.pointerId)) {
        batteryProgressBar.releasePointerCapture(e.pointerId);
      }
    }

    batteryProgressBar.addEventListener('pointerup', stopDragging);
    batteryProgressBar.addEventListener('pointercancel', stopDragging);

    // Keyboard Accessibility for Battery (Arrow keys)
    batteryProgressBar.addEventListener('keydown', (e) => {
      const currentVal = parseInt(batteryProgressBar.getAttribute('aria-valuenow') || '50', 10);
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        render(Math.min(100, currentVal + 5));
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        render(Math.max(0, currentVal - 5));
      }
    });

    // Preset Button Click Handlers
    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.preset, 10);
        render(val);
      });
    });

    // Initial render at 50%
    render(50);
  }

  return { init, render };
})();
// Worry shredder (memory-only, no storage)

const WorryShredderModule = (() => {
  // DOM Elements
  const worryInput = document.getElementById('worryTxt');
  const charCountDisplay = document.getElementById('wsCharCnt');
  const shredBtn = document.getElementById('wsGoBtn');
  const clearWorryBtn = document.getElementById('wsClrBtn');
  const paperSheet = document.getElementById('wsPaper');
  const shredChamber = document.getElementById('wsChamber');
  const shredRibbonsContainer = document.getElementById('wsRibbons');
  const shredCompleteCard = document.getElementById('wsDoneCard');
  const shredAnotherBtn = document.getElementById('wsResetBtn');
  const shredderStatusLamp = document.getElementById('wsLamp');
  const shredderStatusText = document.getElementById('wsStatusTxt');
  const shredderActionButtons = document.getElementById('wsBtns');
  const completeReassuranceQuote = document.getElementById('wsDoneQuote');

  let isShredding = false;

  function updateCharCount() {
    const len = worryInput.value.length;
    charCountDisplay.textContent = `${len} / 600 characters`;
  }

  function triggerShred() {
    const text = worryInput.value.trim();

    if (!text) {
      // Gentle notification if empty
      worryInput.placeholder = '⚠️ Please write at least a few words here before shredding!';
      worryInput.focus();
      return;
    }

    if (isShredding) return;
    isShredding = true;

    // Disable controls
    shredBtn.disabled = true;
    clearWorryBtn.disabled = true;
    shredderStatusLamp.className = 'ws-led shredding';
    shredderStatusText.textContent = 'Shredding in Progress... Destroying Data';

    // Play synthesized mechanical crinkle
    soundEngine.playShredSound();

    // Prepare paper strip animation
    buildPaperStrips(text);

    // Animate paper sheet feeding downwards
    paperSheet.classList.add('pre-shred');

    setTimeout(() => {
      paperSheet.style.display = 'none';
      paperSheet.classList.remove('pre-shred');
      shredChamber.classList.add('active');
    }, 450);

    // After shred animation completes (~1.9s total)
    setTimeout(() => {
      // Wipe input memory permanently
      worryInput.value = '';
      updateCharCount();

      // Deactivate chamber
      shredChamber.classList.remove('active');
      shredRibbonsContainer.innerHTML = '';

      // Set reassurance quote
      const randomQuote = REASSURANCE_QUOTES[Math.floor(Math.random() * REASSURANCE_QUOTES.length)];
      completeReassuranceQuote.textContent = randomQuote;

      // Show confirmation screen
      shredCompleteCard.hidden = false;
      shredderActionButtons.style.display = 'none';

      // Update lamp
      shredderStatusLamp.className = 'ws-led done';
      shredderStatusText.textContent = 'Shred Complete • Zero Traces Stored';

      isShredding = false;
    }, 2100);
  }

  /**
   * Slices the worry text across vertical animated paper strips
   */
  function buildPaperStrips(text) {
    shredRibbonsContainer.innerHTML = '';
    const stripCount = 12; // 12 shredded vertical ribbons

    // Distribute characters roughly among strips
    const chunkSize = Math.max(1, Math.ceil(text.length / stripCount));

    for (let i = 0; i < stripCount; i++) {
      const strip = document.createElement('div');
      strip.className = 'ws-strip';

      // Random micro skew & rotation for realistic mechanical shredding
      const randRot = (Math.random() * 6 - 3).toFixed(1);
      const randSkew = (Math.random() * 8 - 4).toFixed(1);
      const delay = (i * 0.06).toFixed(2);

      strip.style.setProperty('--rand-rot', randRot);
      strip.style.setProperty('--rand-skew', randSkew);
      strip.style.animationDelay = `${delay}s`;

      const sliceStart = i * chunkSize;
      const sliceText = text.substring(sliceStart, sliceStart + chunkSize) || '···';

      strip.innerHTML = `<div class="ws-strip-in">${escapeHtml(sliceText)}</div>`;
      shredRibbonsContainer.appendChild(strip);
    }
  }

  function resetToFreshState() {
    shredCompleteCard.hidden = true;
    paperSheet.style.display = 'flex';
    shredderActionButtons.style.display = 'flex';
    shredBtn.disabled = false;
    clearWorryBtn.disabled = false;

    shredderStatusLamp.className = 'ws-led ready';
    shredderStatusText.textContent = 'Shredder Ready • Privacy Sealed';
    worryInput.placeholder = 'Type whatever is burdening you right now... Ex: "I\'m afraid I won\'t finish everything on time."';
    worryInput.focus();
  }

  function clearText() {
    worryInput.value = '';
    updateCharCount();
    worryInput.focus();
  }

  function init() {
    if (!worryInput) return;
    worryInput.addEventListener('input', updateCharCount);
    if (shredBtn) shredBtn.addEventListener('click', triggerShred);
    if (clearWorryBtn) clearWorryBtn.addEventListener('click', clearText);
    if (shredAnotherBtn) shredAnotherBtn.addEventListener('click', resetToFreshState);
    updateCharCount();
  }

  return { init };
})();

// Random 30-sec micro-action cards

const MicroActionModule = (() => {
  let currentIndex = 0;
  let completedCount = 0;

  // DOM Elements
  const actionCard = document.getElementById('maCard');
  const actionCategoryBadge = document.getElementById('maCat');
  const actionDuration = document.getElementById('maDur');
  const actionIconCircle = document.getElementById('maIco');
  const actionTitle = document.getElementById('maTitle');
  const actionDesc = document.getElementById('maDesc');
  const actionSensoryTip = document.getElementById('maTip');
  const generateActionBtn = document.getElementById('maNextBtn');
  const completeActionBtn = document.getElementById('maDoneBtn');
  const completedCounter = document.getElementById('maDoneCnt');

  function renderAction(action) {
    if (!action) return;
    if (actionCategoryBadge) actionCategoryBadge.textContent = action.category;
    if (actionDuration) actionDuration.textContent = action.duration;
    if (actionIconCircle) actionIconCircle.textContent = action.icon;
    if (actionTitle) actionTitle.textContent = action.title;
    if (actionDesc) actionDesc.textContent = action.description;
    if (actionSensoryTip && action.sensoryTip) {
      actionSensoryTip.innerHTML = `<strong>Why it works:</strong> ${action.sensoryTip.replace('Why it works:', '').trim()}`;
    }

    // Pop animation on icon
    if (actionIconCircle) {
      actionIconCircle.classList.remove('bounce');
      void actionIconCircle.offsetWidth; // Trigger reflow
      actionIconCircle.classList.add('bounce');
    }
  }

  function drawRandomAction() {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * MICRO_ACTIONS.length);
    } while (nextIndex === currentIndex && MICRO_ACTIONS.length > 1);

    currentIndex = nextIndex;
    renderAction(MICRO_ACTIONS[currentIndex]);
  }

  function markCompleted() {
    completedCount++;
    if (completedCounter) completedCounter.textContent = completedCount;

    // Visual feedback
    if (completeActionBtn) {
      completeActionBtn.style.color = '#16a34a';
      soundEngine.playChimeSound();

      setTimeout(() => {
        completeActionBtn.style.color = '';
      }, 1200);
    }
  }

  function init() {
    if (generateActionBtn) {
      generateActionBtn.addEventListener('click', drawRandomAction);
    }
    if (completeActionBtn) {
      completeActionBtn.addEventListener('click', markCompleted);
    }

    // Initial render
    renderAction(MICRO_ACTIONS[0]);
  }

  return { init };
})();

// Personal diary (localStorage + basic form checks)

const ComfortVaultModule = (() => {
  const STORAGE_KEY = 'resetspace_comfort_vault_v1';
  let vaultItems = [];

  // DOM Elements
  const vaultForm = document.getElementById('dvForm');
  const vaultTitle = document.getElementById('dvTitle');
  const vaultCategory = document.getElementById('dvCat');
  const vaultNote = document.getElementById('dvNote');
  const titleError = document.getElementById('dvTitleErr');
  const categoryError = document.getElementById('dvCatErr');
  const noteError = document.getElementById('dvNoteErr');
  const formAlert = document.getElementById('dvAlert');
  const seedVaultBtn = document.getElementById('dvSeedBtn');
  const clearVaultAllBtn = document.getElementById('dvClearAllBtn');
  const vaultItemsContainer = document.getElementById('dvItems');
  const vaultCounterBadge = document.getElementById('dvCntBadge');

  /**
   * Safely loads vault items from localStorage
   */
  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        vaultItems = JSON.parse(raw);
      } else {
        // If empty, auto-seed with peaceful defaults
        vaultItems = [...STARTER_VAULT_ITEMS];
        saveToStorage();
      }
    } catch (err) {
      console.warn('LocalStorage unavailable, using session memory:', err);
      vaultItems = [...STARTER_VAULT_ITEMS];
    }
  }

  /**
   * Persists vault items to localStorage
   */
  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(vaultItems));
    } catch (err) {
      console.warn('Unable to persist to LocalStorage:', err);
    }
    renderVaultList();
  }

  /**
   * Validates Title field
   */
  function validateTitle() {
    const val = vaultTitle.value.trim();
    if (!val) {
      showFieldError(vaultTitle, titleError, 'Please enter a title for your diary entry.');
      return false;
    }
    if (val.length < 3) {
      showFieldError(vaultTitle, titleError, 'Title must be at least 3 characters long.');
      return false;
    }
    clearFieldError(vaultTitle, titleError);
    return true;
  }

  /**
   * Validates Category field
   */
  function validateCategory() {
    const val = vaultCategory.value;
    if (!val) {
      showFieldError(vaultCategory, categoryError, 'Please select a category or mood for this entry.');
      return false;
    }
    clearFieldError(vaultCategory, categoryError);
    return true;
  }

  /**
   * Validates Note/URL field
   */
  function validateNote() {
    const val = vaultNote.value.trim();
    if (!val) {
      showFieldError(vaultNote, noteError, 'Please write your thoughts or notes before saving.');
      return false;
    }
    if (val.length < 5) {
      showFieldError(vaultNote, noteError, 'Entry must be at least 5 characters long.');
      return false;
    }
    clearFieldError(vaultNote, noteError);
    return true;
  }

  function showFieldError(input, errorSpan, message) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errorSpan.textContent = message;
  }

  function clearFieldError(input, errorSpan) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    errorSpan.textContent = '';
  }

  function resetFormValidation() {
    [vaultTitle, vaultCategory, vaultNote].forEach(el => {
      el.classList.remove('is-invalid', 'is-valid');
    });
    titleError.textContent = '';
    categoryError.textContent = '';
    noteError.textContent = '';
    formAlert.hidden = true;
  }

  /**
   * Handles Form Submission
   */
  function handleFormSubmit(e) {
    e.preventDefault();

    const isTitleValid = validateTitle();
    const isCategoryValid = validateCategory();
    const isNoteValid = validateNote();

    if (!isTitleValid || !isCategoryValid || !isNoteValid) {
      showAlert('Please fill in the required fields before saving.', 'error');
      return;
    }

    const newItem = {
      id: 'diary-' + Date.now(),
      title: vaultTitle.value.trim(),
      category: vaultCategory.value,
      note: vaultNote.value.trim(),
      timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    vaultItems.unshift(newItem);
    saveToStorage();

    vaultForm.reset();
    resetFormValidation();
    showAlert('Diary entry safely saved to your private browser storage!', 'success');
  }

  function showAlert(msg, type) {
    formAlert.textContent = msg;
    formAlert.className = `f-alert ${type}`;
    formAlert.hidden = false;
    setTimeout(() => {
      formAlert.hidden = true;
    }, 4000);
  }

  /**
   * Renders saved items list or empty placeholder
   */
  function renderVaultList() {
    vaultCounterBadge.textContent = `${vaultItems.length} Entr${vaultItems.length === 1 ? 'y' : 'ies'} Saved`;

    if (vaultItems.length === 0) {
      vaultItemsContainer.innerHTML = `
        <div class="dv-empty">
          <div class="dv-empty-ico">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="17 21 17 13 7 13 7 21"></polyline>
              <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
          </div>
          <h4 class="dv-empty-h">Your Diary is Clean &amp; Quiet</h4>
          <p class="dv-empty-p">
            No personal entries or notes saved yet. Jot down your first thought or feeling on the left!
          </p>
        </div>
      `;
      return;
    }

    vaultItemsContainer.innerHTML = vaultItems.map(item => {
      const isUrl = /^https?:\/\//i.test(item.note);
      const noteHtml = isUrl
        ? `<a href="${escapeHtml(item.note)}" target="_blank" rel="noopener noreferrer" class="dv-item-a">
             <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
               <polyline points="15 3 21 3 21 9"></polyline>
               <line x1="10" y1="14" x2="21" y2="3"></line>
             </svg>
             <span>Open Saved Link</span>
           </a>`
        : `<p class="dv-item-p">${escapeHtml(item.note)}</p>`;

      return `
        <article class="dv-item" data-id="${item.id}">
          <div class="dv-item-hd">
            <span class="dv-badge">${escapeHtml(item.category)}</span>
            <button type="button" class="dv-del-btn" aria-label="Delete ${escapeHtml(item.title)}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
          <h4 class="dv-item-h">${escapeHtml(item.title)}</h4>
          ${noteHtml}
          <div class="dv-item-ft">
            <span>Logged: ${escapeHtml(item.timestamp || 'Today')}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  function handleContainerClick(e) {
    const deleteBtn = e.target.closest('.dv-del-btn');
    if (!deleteBtn) return;

    const card = deleteBtn.closest('.dv-item');
    if (!card) return;

    const id = card.dataset.id;
    if (confirm('Delete this diary entry?')) {
      vaultItems = vaultItems.filter(item => item.id !== id);
      saveToStorage();
    }
  }

  function seedDefaults() {
    vaultItems = [...STARTER_VAULT_ITEMS];
    saveToStorage();
    showAlert('Loaded sample diary reflections.', 'success');
  }

  function clearAll() {
    if (vaultItems.length === 0) return;
    if (confirm('Clear all saved diary entries from your browser?')) {
      vaultItems = [];
      saveToStorage();
    }
  }

  function init() {
    if (!vaultForm) return;
    loadFromStorage();
    renderVaultList();

    // Form Event Listeners
    vaultForm.addEventListener('submit', handleFormSubmit);
    if (vaultTitle) vaultTitle.addEventListener('blur', validateTitle);
    if (vaultCategory) vaultCategory.addEventListener('change', validateCategory);
    if (vaultNote) vaultNote.addEventListener('blur', validateNote);

    // Dynamic List Events
    if (vaultItemsContainer) vaultItemsContainer.addEventListener('click', handleContainerClick);
    if (seedVaultBtn) seedVaultBtn.addEventListener('click', seedDefaults);
    if (clearVaultAllBtn) clearVaultAllBtn.addEventListener('click', clearAll);
  }

  return { init };
})();

// 4-4-4-4 box breathing modal

const BoxBreathingModule = (() => {
  const modal = document.getElementById('bxModal');
  const openBtn = document.getElementById('bxOpenBtn');
  const closeBtn = document.getElementById('bxCloseBtn');
  const dismissBtn = document.getElementById('bxDoneBtn');
  const circle = document.getElementById('bxRing');
  const phaseText = document.getElementById('bxPhase');
  const timerText = document.getElementById('bxTimer');
  const pills = [
    document.getElementById('bxStep1'),
    document.getElementById('bxStep2'),
    document.getElementById('bxStep3'),
    document.getElementById('bxStep4')
  ];

  let intervalId = null;
  let phase = 0; // 0: Inhale, 1: Hold, 2: Exhale, 3: Rest
  let secondsRemaining = 4;

  const PHASES = [
    { name: 'Inhale', scale: 1.45, label: 'Breathe In Deeply' },
    { name: 'Hold', scale: 1.45, label: 'Gently Hold' },
    { name: 'Exhale', scale: 1.0, label: 'Release and Sigh' },
    { name: 'Rest', scale: 1.0, label: 'Rest & Soften' }
  ];

  function tick() {
    secondsRemaining--;
    if (secondsRemaining <= 0) {
      phase = (phase + 1) % 4;
      secondsRemaining = 4;
      updatePhaseUI();
    }
    timerText.textContent = `${secondsRemaining}s`;
  }

  function updatePhaseUI() {
    const current = PHASES[phase];
    phaseText.textContent = current.name;
    circle.style.transform = `scale(${current.scale})`;

    pills.forEach((pill, idx) => {
      pill.classList.toggle('active', idx === phase);
    });
  }

  function startBreathing() {
    phase = 0;
    secondsRemaining = 4;
    updatePhaseUI();
    timerText.textContent = '4s';
    intervalId = setInterval(tick, 1000);
  }

  function stopBreathing() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function openModal() {
    if (modal.showModal) {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    startBreathing();
  }

  function closeModal() {
    stopBreathing();
    if (modal.close) {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  function init() {
    if (!openBtn || !modal) return;
    openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeModal);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  return { init };
})();

// Rating popup & about-page review carousel
const ReviewRatingModule = (() => {
  const STORAGE_KEY = 'resetspace_community_reviews_v1';
  const DISMISS_KEY = 'resetspace_rating_popup_dismissed_session';

  const DUMMY_REVIEWS = [
    {
      id: 'rev_dummy_1',
      name: 'Aarav Sharma',
      stars: 5,
      comment: 'The Worry Shredder paper animation and crinkle audio are therapeutic. Felt instantly lighter after a chaotic lab!',
      date: '26 Nov 2026',
      isDummy: true
    },
    {
      id: 'rev_dummy_2',
      name: 'Riya Gupta',
      stars: 5,
      comment: 'Zero pressure and no streaks to stress over. The 30-second somatic resets are so practical between classes.',
      date: '25 Nov 2026',
      isDummy: true
    },
    {
      id: 'rev_dummy_3',
      name: 'Kabir Verma',
      stars: 4,
      comment: 'The energy battery recommendations are spot on. Really aesthetic glassmorphism UI for a 1st sem project!',
      date: '24 Nov 2026',
      isDummy: true
    }
  ];

  const STAR_DESCRIPTIONS = {
    1: '1 Star — Needs Improvement',
    2: '2 Stars — Okay Reset',
    3: '3 Stars — Good Pause',
    4: '4 Stars — Very Calming & Helpful',
    5: '5 Stars — Pure Sanctuary! 🫶🏻'
  };

  let selectedRating = 5;

  function getStoredReviews() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read reviews from localStorage:', e);
    }
    // Pre-seed dummy reviews if none exist
    saveStoredReviews(DUMMY_REVIEWS);
    return DUMMY_REVIEWS;
  }

  function saveStoredReviews(reviews) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.warn('Could not save reviews to localStorage:', e);
    }
  }

  function openModal() {
    const modal = document.getElementById('rvModal');
    if (!modal) return;
    const nameError = document.getElementById('rvNameErr');
    const nameInput = document.getElementById('rvNameInp');
    if (nameError) nameError.style.display = 'none';
    if (nameInput) nameInput.classList.remove('is-invalid');

    if (typeof modal.showModal === 'function') {
      try {
        if (!modal.open) modal.showModal();
      } catch (err) {
        modal.setAttribute('open', '');
      }
    } else {
      modal.setAttribute('open', '');
    }
  }

  function closeModal() {
    const modal = document.getElementById('rvModal');
    if (!modal) return;
    if (typeof modal.close === 'function') {
      try {
        modal.close();
      } catch (err) {
        modal.removeAttribute('open');
      }
    } else {
      modal.removeAttribute('open');
    }
  }

  function updateStarPickerVisuals(rating) {
    const starBtns = document.querySelectorAll('.rv-star-btn');
    const label = document.getElementById('rvStarTxt');
    const hiddenInput = document.getElementById('rvStarVal');

    selectedRating = rating;
    if (hiddenInput) hiddenInput.value = rating;
    if (label) label.textContent = STAR_DESCRIPTIONS[rating] || `${rating} Stars`;

    starBtns.forEach(btn => {
      const btnRating = parseInt(btn.dataset.rating, 10);
      if (btnRating <= rating) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function setupStarPicker() {
    const starContainer = document.getElementById('rvStars');
    const starBtns = document.querySelectorAll('.rv-star-btn');
    const label = document.getElementById('rvStarTxt');

    starBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const rating = parseInt(btn.dataset.rating, 10);
        updateStarPickerVisuals(rating);
      });

      btn.addEventListener('mouseenter', () => {
        const hoverRating = parseInt(btn.dataset.rating, 10);
        if (starContainer) starContainer.classList.add('is-hovering');

        starBtns.forEach(b => {
          const bRating = parseInt(b.dataset.rating, 10);
          if (bRating <= hoverRating) {
            b.classList.add('hover-active');
          } else {
            b.classList.remove('hover-active');
          }
        });

        if (label && STAR_DESCRIPTIONS[hoverRating]) {
          label.textContent = STAR_DESCRIPTIONS[hoverRating];
        }
      });
    });

    if (starContainer) {
      starContainer.addEventListener('mouseleave', () => {
        starContainer.classList.remove('is-hovering');
        starBtns.forEach(b => b.classList.remove('hover-active'));
        if (label && STAR_DESCRIPTIONS[selectedRating]) {
          label.textContent = STAR_DESCRIPTIONS[selectedRating];
        }
      });
    }
  }

  function setupForm() {
    const form = document.getElementById('rvForm');
    const nameInput = document.getElementById('rvNameInp');
    const commentInput = document.getElementById('rvCommentInp');
    const nameError = document.getElementById('rvNameErr');
    const closeBtn = document.getElementById('rvCloseBtn');
    const dismissBtn = document.getElementById('rvLaterBtn');
    const manualOpenBtn = document.getElementById('rvOpenBtn');
    const modal = document.getElementById('rvModal');

    // Clear error dynamically as user enters their name
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (nameInput.value.trim().length > 0) {
          if (nameError) nameError.style.display = 'none';
          nameInput.classList.remove('is-invalid');
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', () => {
      sessionStorage.setItem(DISMISS_KEY, 'true');
      closeModal();
    });

    if (dismissBtn) dismissBtn.addEventListener('click', () => {
      sessionStorage.setItem(DISMISS_KEY, 'true');
      closeModal();
    });

    if (manualOpenBtn) manualOpenBtn.addEventListener('click', () => {
      openModal();
    });

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          sessionStorage.setItem(DISMISS_KEY, 'true');
          closeModal();
        }
      });
    }

    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = nameInput ? nameInput.value.trim() : '';

      if (!nameVal) {
        if (nameError) nameError.style.display = 'block';
        if (nameInput) {
          nameInput.classList.add('is-invalid');
          nameInput.focus();
        }
        return;
      }

      if (nameError) nameError.style.display = 'none';
      if (nameInput) nameInput.classList.remove('is-invalid');

      const commentVal = commentInput ? commentInput.value.trim() : '';
      const now = new Date();
      const dateString = now.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

      const newReview = {
        id: `rev_${Date.now()}`,
        name: nameVal,
        stars: selectedRating,
        comment: commentVal || 'Took a peaceful pause at ResetSpace.',
        date: dateString,
        isDummy: false
      };

      const existing = getStoredReviews();
      existing.unshift(newReview);
      saveStoredReviews(existing);

      sessionStorage.setItem(DISMISS_KEY, 'true');
      closeModal();

      // Show temporary confirmation toast
      const toast = document.createElement('div');
      toast.className = 'rs-toast';
      toast.textContent = '🌟 Thank you for your review! It is now saved and visible on the About Us page.';
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.classList.add('visible');
      }, 50);
      setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 400);
      }, 4000);

      // Reset form
      form.reset();
      updateStarPickerVisuals(5);
    });
  }

  function setupScrollTrigger() {
    const modal = document.getElementById('rvModal');
    if (!modal) return;

    // If user already dismissed or submitted in this browser session, don't auto-open
    if (sessionStorage.getItem(DISMISS_KEY)) return;

    let triggered = false;
    const footer = document.querySelector('.rs-ftr');

    if ('IntersectionObserver' in window && footer) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !triggered && !sessionStorage.getItem(DISMISS_KEY)) {
            triggered = true;
            observer.disconnect();
            setTimeout(() => {
              openModal();
            }, 600);
          }
        });
      }, { threshold: 0.15 });

      observer.observe(footer);
    } else {
      const onScroll = () => {
        if (triggered || sessionStorage.getItem(DISMISS_KEY)) return;
        const scrollBottom = window.innerHeight + window.scrollY;
        if (scrollBottom >= document.documentElement.scrollHeight - 300) {
          triggered = true;
          window.removeEventListener('scroll', onScroll);
          setTimeout(() => {
            openModal();
          }, 600);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  function renderReviewsOnAboutPage() {
    const track = document.getElementById('rvTrack');
    const avgScoreEl = document.getElementById('rvAvgScore');
    const countLabelEl = document.getElementById('rvCountLbl');
    const prevBtn = document.getElementById('rvPrevBtn');
    const nextBtn = document.getElementById('rvNextBtn');
    const dotsContainer = document.getElementById('rvDots');

    if (!track) return;

    const reviews = getStoredReviews();
    if (reviews.length === 0) {
      track.innerHTML = '<p class="fnd-p" style="width: 100%; text-align: center; padding: 1.5rem 0;">No reviews recorded yet. Rate ResetSpace from the sanctuary home!</p>';
      return;
    }

    // Compute average stars
    const totalStars = reviews.reduce((sum, r) => sum + (Number(r.stars) || 5), 0);
    const avg = (totalStars / reviews.length).toFixed(1);

    if (avgScoreEl) avgScoreEl.textContent = avg;
    if (countLabelEl) countLabelEl.textContent = `${reviews.length} ${reviews.length === 1 ? 'Reflection' : 'Reflections'}`;

    const AVATAR_EMOJIS = ['😇', '🧘', '🌿', '🌱', '✨', '🌻', '🕊️', '🍃'];

    // Render cards
    track.innerHTML = reviews.map((rev, index) => {
      const starString = '★'.repeat(rev.stars) + '☆'.repeat(5 - rev.stars);
      const dummyBadge = rev.isDummy ? '<span class="rv-demo-tag">[Sample]</span>' : '';
      const avatarIcon = AVATAR_EMOJIS[index % AVATAR_EMOJIS.length];

      return `
        <article class="rv-card" data-index="${index}">
          <div class="rv-card-top">
            <div class="rv-author-grp">
              <div class="rv-av">${avatarIcon}</div>
              <div class="rv-author-meta">
                <h4 class="rv-author-name">
                  ${escapeHtml(rev.name)}
                  ${dummyBadge}
                </h4>
                <span class="rv-date">${escapeHtml(rev.date)}</span>
              </div>
            </div>
            <div class="rv-card-stars" aria-label="${rev.stars} out of 5 stars">${starString}</div>
          </div>
          <blockquote class="rv-quote">"${escapeHtml(rev.comment)}"</blockquote>
        </article>
      `;
    }).join('');

    // Render dot indicators
    if (dotsContainer) {
      dotsContainer.innerHTML = reviews.map((_, index) => {
        return `<button type="button" class="rv-dot ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Go to review ${index + 1}"></button>`;
      }).join('');

      const dots = dotsContainer.querySelectorAll('.rv-dot');
      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          const targetIndex = parseInt(dot.dataset.index, 10);
          const cards = track.querySelectorAll('.rv-card');
          if (cards[targetIndex]) {
            cards[targetIndex].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        });
      });
    }

    // Scroll buttons
    if (prevBtn) {
      prevBtn.onclick = () => {
        const card = track.querySelector('.rv-card');
        const scrollAmount = card ? card.offsetWidth + 20 : 320;
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      };
    }

    if (nextBtn) {
      nextBtn.onclick = () => {
        const card = track.querySelector('.rv-card');
        const scrollAmount = card ? card.offsetWidth + 20 : 320;
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      };
    }

    // Update active dot on scroll
    let scrollTimeout;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (!dotsContainer) return;
        const cards = track.querySelectorAll('.rv-card');
        const dots = dotsContainer.querySelectorAll('.rv-dot');
        const trackCenter = track.scrollLeft + (track.offsetWidth / 2);

        let closestIndex = 0;
        let smallestDistance = Infinity;

        cards.forEach((card, i) => {
          const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
          const dist = Math.abs(trackCenter - cardCenter);
          if (dist < smallestDistance) {
            smallestDistance = dist;
            closestIndex = i;
          }
        });

        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === closestIndex);
        });
      }, 60);
    }, { passive: true });
  }

  function init() {
    setupStarPicker();
    setupForm();
    setupScrollTrigger();
    renderReviewsOnAboutPage();
  }

  return { init, openModal };
})();

// Top audio bar, greeting, smooth scroll

function setupHeaderAndAmbient() {
  // Ambient Sound Bar Toggle
  const ambientToggleBtn = document.getElementById('abToggleBtn');
  const ambientDot = document.getElementById('abDot');
  const ambientText = document.getElementById('abTxt');
  const ambientBtnLabel = document.getElementById('abBtnLbl');

  if (ambientToggleBtn && ambientDot && ambientText && ambientBtnLabel) {
    ambientToggleBtn.addEventListener('click', () => {
      if (!soundEngine.isPlaying) {
        soundEngine.startAmbientRain();
        ambientDot.classList.add('active');
        ambientText.textContent = 'Soundscape: Gentle Rain';
        ambientBtnLabel.textContent = 'Mute Soundscape';
        ambientToggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        soundEngine.stopAmbientRain();
        ambientDot.classList.remove('active');
        ambientText.textContent = 'Soundscape: Muted';
        ambientBtnLabel.textContent = 'Play Ambient Calm';
        ambientToggleBtn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  // Time-aware greeting
  const greetingEl = document.getElementById('rsGreet');
  if (greetingEl) {
    const hour = new Date().getHours();
    let timeGreeting = 'Welcome';
    if (hour >= 5 && hour < 12) timeGreeting = 'Good Morning ☀️';
    else if (hour >= 12 && hour < 17) timeGreeting = 'Good Afternoon 🌤️';
    else if (hour >= 17 && hour < 22) timeGreeting = 'Good Evening 🌙';
    else timeGreeting = 'Gentle Night 🌟';

    greetingEl.textContent = timeGreeting;
  }

  // Back to Top Smooth Scroll Handler
  const backToTopLinks = document.querySelectorAll('.rs-top-link, a[href="#top"]');
  backToTopLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#top') {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
      }
    });
  });

  // Active navigation highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.rs-nav-a');

  if (sections.length > 0) {
    window.addEventListener('scroll', () => {
      let currentId = '';
      const scrollPos = window.scrollY + 120;

      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentId = sec.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    }, { passive: true });
  }
}

// Helpers

/**
 * Escapes unsafe characters to prevent Cross-Site Scripting (XSS)
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Init

document.addEventListener('DOMContentLoaded', () => {
  EnergyBatteryModule.init();
  WorryShredderModule.init();
  MicroActionModule.init();
  ComfortVaultModule.init();
  BoxBreathingModule.init();
  ReviewRatingModule.init();
  setupHeaderAndAmbient();

  console.log('ResetSpace initialized successfully. Zero external frameworks active.');
});
