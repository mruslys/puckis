/* =========================================================
   Mano Vokiečių Aviganis — Core Game Engine
   Rooms, Needs, Interactive Petting, Bath, Fetch, Treat Catch,
   Obedience Training, Shop, Badges, Facts, and Auto-Save.
   ========================================================= */

(() => {
  const SAVE_KEY = 'mano_vokieciu_aviganis_v1';

  /* ==================== STATIC DATA ==================== */
  const FOODS = [
    { id: 'kibble', name: 'Sausas maistas', emoji: '🥣', hunger: 24, fun: 4, price: 0, desc: 'Kasdienis sveikas maistas šuniukui (nemokamas!)' },
    { id: 'bone', name: 'Skanus kaulas', emoji: '🦴', hunger: 36, fun: 12, price: 10, desc: 'Traškus kauliukas stipriems dantukams' },
    { id: 'meat', name: 'Mėsos konservai', emoji: '🥩', hunger: 52, fun: 15, price: 18, desc: 'Labai sotūs ir gardūs pietūs' },
    { id: 'cake', name: 'Šventinis tortas', emoji: '🎂', hunger: 45, fun: 32, price: 30, desc: 'Ypatingas šuniukų tortukas šventei!' },
  ];

  const ACCESSORIES = [
    { id: 'bandana', name: 'Raudona skarelė', emoji: '🧣', price: 25, desc: 'Stilinga keliautojo skarelė ant kaklo' },
    { id: 'collar_star', name: 'Žvaigždės antkaklis', emoji: '⭐', price: 35, desc: 'Mėlynas antkaklis su auksiniu medaliu' },
    { id: 'party_hat', name: 'Gimtadienio kepurė', emoji: '🥳', price: 40, desc: 'Linksmų švenčių kepuraitė' },
    { id: 'sunglasses', name: 'Akiniai nuo saulės', emoji: '🕶️', price: 45, desc: 'Patys kiečiausi akiniai kieme!' },
    { id: 'police_badge', name: 'K-9 policijos liemenė', emoji: '🚓', price: 55, desc: 'Tikro policijos aviganio liemenė su ženkleliu!' },
    { id: 'cape', name: 'Herojaus apsiaustas', emoji: '🦸', price: 70, desc: 'Raudonas superherojaus apsiaustas!' },
  ];

  const TOYS = [
    { id: 'ball', name: 'Teniso kamuoliukas', emoji: '🎾', color: '#c8ff2e', price: 0, desc: 'Klasikinis šoklus kamuoliukas aportui' },
    { id: 'frisbee', name: 'Skraidanti lėkštė', emoji: '🥏', color: '#ff595e', price: 30, desc: 'Skrenda dar toliau per visą kiemą!' },
    { id: 'duck', name: 'Cypiantis ančiukas', emoji: '🐥', color: '#ffd147', price: 25, desc: 'Linksmai cypia kai žaidžiate!' },
  ];

  const TRICKS = [
    { id: 'sit', name: 'Sėdėt!', emoji: '🪑', pose: 'sit', speech: 'Aš gražiai atsisėdau! 🐾' },
    { id: 'paw', name: 'Duok labas!', emoji: '🐾', pose: 'paw', speech: 'Labas, drauge! Duodu letenėlę! 💛' },
    { id: 'bark', name: 'Balsas!', emoji: '🗣️', pose: 'bark', speech: 'AU! AU! Girdi mane?! 🔊' },
    { id: 'lie', name: 'Gulėt!', emoji: '🛋️', pose: 'lie', speech: 'Atsiguliau! Aš labai paklusnus! ✨' },
    { id: 'spin', name: 'Apsisuk!', emoji: '🌀', pose: 'spin', speech: 'Viuuu! Apsisukau ratuku! 🌪️' },
    { id: 'guard', name: 'Saugok!', emoji: '🛡️', pose: 'guard', speech: 'Aš drąsus sargas! Saugau namus! 🦸' },
  ];

  const BADGES = [
    { id: 'first_pet', name: 'Geriausias draugas', emoji: '❤️', desc: 'Paglostei savo šuniuką' },
    { id: 'clean_pup', name: 'Švaruolis', emoji: '🛁', desc: 'Išmaudei ir iššukavai aviganį' },
    { id: 'fetch_pro', name: 'Aporto čempionas', emoji: '🎾', desc: 'Sugavai kamuoliuką 5 kartus' },
    { id: 'trainer', name: 'Dresūros meistras', emoji: '🎓', desc: 'Išmokei bent 3 komandas' },
    { id: 'catcher', name: 'Skanėstų medžiotojas', emoji: '🦴', desc: 'Sužaidei Skanėstų gaudynes' },
    { id: 'stylish', name: 'Stilingas šuniukas', emoji: '🕶️', desc: 'Uždėjai priedą iš parduotuvės' },
    { id: 'responsible', name: 'Atsakingas šeimininkas', emoji: '🌿', desc: 'Sutvarkei kiemą po pasivaikščiojimo' },
    { id: 'grown_up', name: 'Didysis aviganis', emoji: '👑', desc: 'Užauginai šuniuką iki 7 lygio!' },
  ];

  const SHEPHERD_FACTS = [
    '🧠 Vokiečių aviganiai yra vieni protingiausių šunų pasaulyje — naują komandą jie dažnai supranta vos po kelių bandymų!',
    '👂 Mažų vokiečių aviganių šuniukų ausytės pradžioje būna šiek tiek nulėpusios, o augant jos atsistoja stačios!',
    '🚓 Dėl drąsos ir puikios uoslės vokiečių aviganiai dažnai dirba policijoje, gelbėtojų komandose ir padeda žmonėms.',
    '💧 Šuniukui visada reikia šviežio, švaraus vandens — ypač po linksmo lakstymo kieme!',
    '🪮 Vokiečių aviganiai turi dvigubą kailį, todėl reguliarus šukavimas padeda jam būti minkštam ir gražiam.',
    '🎾 Šios veislės šunys labai mėgsta judėti, bėgioti ir žaisti aportą su savo šeimininku.',
    '❤️ Vokiečių aviganis yra nepaprastai ištikimas draugas — jis visada nori būti šalia savo šeimos ir ją saugoti.',
  ];

  /* ==================== DEFAULT STATE ==================== */
  function createDefaultState() {
    return {
      initialized: false,
      name: 'Pučkis',
      level: 1,
      xp: 0,
      coins: 60,
      needs: {
        hunger: 82,
        thirst: 80,
        hygiene: 88,
        fun: 84,
        energy: 92,
      },
      inventory: {
        food: { kibble: 99, bone: 2, meat: 1, cake: 0 },
        accessories: [],
        equippedAccessories: [],
        toys: ['ball'],
        activeToy: 'ball',
      },
      tricks: {
        sit: 0,
        paw: 0,
        bark: 0,
        lie: 0,
        spin: 0,
        guard: 0,
      },
      stats: {
        pets: 0,
        fetches: 0,
        baths: 0,
        cleanups: 0,
        catchBest: 0,
      },
      badges: [],
      isSleeping: false,
      hasPoop: false,
      lastSaved: Date.now(),
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      const merged = {
        ...def,
        ...parsed,
        needs: { ...def.needs, ...(parsed.needs || {}) },
        inventory: {
          ...def.inventory,
          ...(parsed.inventory || {}),
          food: { ...def.inventory.food, ...((parsed.inventory && parsed.inventory.food) || {}) },
        },
        tricks: { ...def.tricks, ...(parsed.tricks || {}) },
        stats: { ...def.stats, ...(parsed.stats || {}) },
      };
      // Gentle capped offline decay so returning feels alive, never punishing
      if (merged.lastSaved) {
        const minsAway = Math.min(180, (Date.now() - merged.lastSaved) / 60000);
        if (minsAway > 5) {
          merged.needs.hunger = Math.max(35, merged.needs.hunger - minsAway * 0.15);
          merged.needs.thirst = Math.max(35, merged.needs.thirst - minsAway * 0.18);
          merged.needs.fun = Math.max(40, merged.needs.fun - minsAway * 0.12);
          if (merged.isSleeping) {
            merged.needs.energy = Math.min(100, merged.needs.energy + minsAway * 0.6);
          }
        }
      }
      return merged;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    state.lastSaved = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  /* ==================== RUNTIME SCENE STATE ==================== */
  let currentRoom = 'home'; // home, yard, bath, train
  let currentShopTab = 'food';
  let bathTool = 'sponge'; // sponge, shower, brush

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  let W = 900;
  let H = 560;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Dog actor animation state
  const dog = {
    x: 450,
    y: 410,
    targetX: 450,
    facing: 1,
    pose: 'idle',
    poseTimer: 0,
    spinProgress: 0,
    jumpHeight: 0,
    foamLevel: 0,
    holdingBall: false,
    pettingTimer: 0,
  };

  // Particles (hearts, stars, bubbles, water drops, crumbs, confetti, floating text)
  const particles = [];

  // Yard: Fetch Ball state
  const ball = {
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    flightTime: 0,
    phase: 'idle', // idle, flying, waiting_pickup, returning
    color: '#c8ff2e',
    isFrisbee: false,
  };

  // Yard: Treat Catch mini-game
  const catchGame = {
    active: false,
    timeLeft: 30,
    score: 0,
    items: [],
    spawnTimer: 0,
    keys: { left: false, right: false },
  };

  // Yard: Poop position
  const poopPos = { x: 0.78, y: 0.8 };

  // Training challenge targets (glowing paws to click!)
  const trainChallenge = {
    active: false,
    trickId: null,
    targets: [],
    hits: 0,
    needed: 3,
    timer: 0,
  };

  // Pointer tracking (mouse & touch)
  const pointer = {
    down: false,
    x: 0,
    y: 0,
    lastX: 0,
    lastY: 0,
    scrubAccum: 0,
  };

  // Speech bubble timer
  let speechTimeout = null;

  // Ambient clouds & butterfly
  const clouds = [
    { x: 0.12, y: 0.14, s: 1.0, v: 0.008 },
    { x: 0.48, y: 0.1, s: 1.25, v: 0.006 },
    { x: 0.82, y: 0.17, s: 0.9, v: 0.01 },
  ];
  const butterfly = { x: 0.25, y: 0.42, phase: 0 };

  /* ==================== HELPERS ==================== */
  function getStage() {
    if (state.level >= 7) return 3;
    if (state.level >= 4) return 2;
    return 1;
  }

  function getStageName(stage) {
    if (stage === 1) return 'Mažas šuniukas';
    if (stage === 2) return 'Jaunuolis aviganis';
    return 'Didysis sargas';
  }

  function getXpNeeded(level) {
    return 50 + (level - 1) * 35;
  }

  function clamp(val, min = 0, max = 100) {
    return Math.max(min, Math.min(max, val));
  }

  function addXp(amount) {
    state.xp += amount;
    let leveled = false;
    while (state.xp >= getXpNeeded(state.level)) {
      state.xp -= getXpNeeded(state.level);
      state.level += 1;
      leveled = true;
    }
    if (leveled) {
      window.soundEngine.playFanfare();
      state.coins += 15;
      showToast(`🎉 Naujas lygis: ${state.level}! (+15 🦴)`);
      const stage = getStage();
      if (state.level === 4) {
        say(`Jėga! Aš užaugau ir tapau Jaunuoliu aviganiu! Mano ausytės jau stačios! 🐕✨`, 5000);
      } else if (state.level === 7) {
        say(`Oho! Aš jau Didysis vokiečių aviganis! Ačiū, kad mane prižiūri! 👑🐾`, 5500);
        unlockBadge('grown_up');
      } else {
        say(`Valio! Pasiekiau ${state.level} lygį! Au! 🎉`, 3500);
      }
      spawnConfetti(dog.x, dog.y - 80, 32);
    }
    updateHUD();
    saveState();
  }

  function addCoins(amount, fromX = null, fromY = null) {
    state.coins += amount;
    window.soundEngine.playCoin();
    if (fromX !== null && fromY !== null) {
      spawnFloatingText(fromX, fromY, `+${amount} 🦴`, '#e08e00');
    }
    updateHUD();
    saveState();
  }

  function unlockBadge(badgeId) {
    if (state.badges.includes(badgeId)) return;
    state.badges.push(badgeId);
    const badge = BADGES.find((b) => b.id === badgeId);
    if (badge) {
      window.soundEngine.playFanfare();
      showToast(`🏆 Naujas ženkliukas: ${badge.emoji} ${badge.name}!`);
      state.coins += 10;
      updateHUD();
      saveState();
    }
  }

  function say(text, duration = 3000) {
    const bubble = document.getElementById('speech-bubble');
    const txt = document.getElementById('speech-text');
    txt.textContent = text;
    bubble.classList.remove('hidden');
    clearTimeout(speechTimeout);
    speechTimeout = setTimeout(() => {
      bubble.classList.add('hidden');
    }, duration);
  }

  function showToast(text) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3300);
  }

  function setDogPose(pose, duration = 2.0) {
    dog.pose = pose;
    dog.poseTimer = duration;
    if (pose === 'spin') dog.spinProgress = 0;
  }

  /* ==================== PARTICLES ==================== */
  function spawnParticle(p) {
    particles.push({
      life: 1,
      maxLife: 1,
      vx: 0,
      vy: -40,
      size: 16,
      ...p,
    });
  }

  function spawnHearts(x, y, count = 4) {
    for (let i = 0; i < count; i++) {
      spawnParticle({
        kind: 'emoji',
        text: i % 2 === 0 ? '❤️' : '💛',
        x: x + (Math.random() - 0.5) * 65,
        y: y + (Math.random() - 0.5) * 35,
        vx: (Math.random() - 0.5) * 30,
        vy: -55 - Math.random() * 45,
        size: 18 + Math.random() * 8,
        life: 1.1,
        maxLife: 1.1,
      });
    }
  }

  function spawnSparkles(x, y, count = 8) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 75;
      spawnParticle({
        kind: 'emoji',
        text: '✨',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        size: 15 + Math.random() * 8,
        life: 0.9,
        maxLife: 0.9,
      });
    }
  }

  function spawnConfetti(x, y, count = 24) {
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#9b6dff', '#ff8c42'];
    for (let i = 0; i < count; i++) {
      const a = -Math.PI * Math.random();
      const spd = 90 + Math.random() * 190;
      spawnParticle({
        kind: 'confetti',
        color: colors[i % colors.length],
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 60,
        gravity: 340,
        size: 7 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 10,
        life: 1.6,
        maxLife: 1.6,
      });
    }
  }

  function spawnFloatingText(x, y, text, color = '#3d2c1e') {
    spawnParticle({
      kind: 'text',
      text,
      color,
      x,
      y,
      vx: 0,
      vy: -55,
      size: 20,
      life: 1.25,
      maxLife: 1.25,
    });
  }

  function spawnBubbles(x, y, count = 3) {
    for (let i = 0; i < count; i++) {
      spawnParticle({
        kind: 'bubble',
        x: x + (Math.random() - 0.5) * 35,
        y: y + (Math.random() - 0.5) * 25,
        vx: (Math.random() - 0.5) * 28,
        vy: -40 - Math.random() * 45,
        size: 6 + Math.random() * 9,
        life: 1.1,
        maxLife: 1.1,
      });
    }
  }

  function spawnWaterDrops(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      spawnParticle({
        kind: 'drop',
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 30,
        vy: 140 + Math.random() * 120,
        size: 5 + Math.random() * 3,
        life: 0.55,
        maxLife: 0.55,
      });
    }
  }

  /* ==================== HUD & UI UPDATES ==================== */
  function updateHUD() {
    const stage = getStage();
    document.getElementById('dog-name-display').textContent = state.name;
    document.getElementById('dog-stage-display').textContent = getStageName(stage);
    document.getElementById('dog-level').textContent = state.level;
    document.getElementById('stage-badge').textContent = stage === 1 ? '🐶' : stage === 2 ? '🐕' : '🦁';

    const xpPct = Math.min(100, (state.xp / getXpNeeded(state.level)) * 100);
    document.getElementById('xp-bar-fill').style.width = `${xpPct}%`;

    document.getElementById('coins-display').textContent = state.coins;
    document.getElementById('shop-coins-display').textContent = state.coins;

    const needKeys = ['hunger', 'thirst', 'hygiene', 'fun', 'energy'];
    needKeys.forEach((key) => {
      const val = Math.round(state.needs[key]);
      const bar = document.getElementById(`bar-${key}`);
      const item = bar.closest('.need-item');
      bar.style.width = `${val}%`;
      if (val > 60) {
        bar.style.backgroundColor = '#4ec270';
        item.classList.remove('low');
      } else if (val > 30) {
        bar.style.backgroundColor = '#ffb703';
        item.classList.remove('low');
      } else {
        bar.style.backgroundColor = '#ef476f';
        item.classList.add('low');
      }
    });
  }

  function renderRoomUI() {
    const toolsEl = document.getElementById('room-tools');
    const topEl = document.getElementById('room-overlay-top');
    toolsEl.innerHTML = '';
    topEl.innerHTML = '';

    if (currentRoom === 'home') {
      // Top hint
      if (state.isSleeping) {
        topEl.innerHTML = `<div class="overlay-card">🌙 ${escapeHtml(state.name)} saldžiai miega ir kaupia energiją...</div>`;
      } else {
        topEl.innerHTML = `<div class="overlay-card">✋ Paglostyk šuniuką arba pavaišink skaniu maistu!</div>`;
      }

      // Food buttons (show available foods)
      FOODS.forEach((food) => {
        const qty = state.inventory.food[food.id] || 0;
        if (food.id !== 'kibble' && qty <= 0) return;
        const btn = createToolBtn(food.emoji, food.name.split(' ')[0], food.id === 'kibble' ? '∞' : qty);
        btn.addEventListener('click', () => feedDog(food));
        toolsEl.appendChild(btn);
      });

      // Water button
      const waterBtn = createToolBtn('💧', 'Vanduo');
      waterBtn.addEventListener('click', () => giveWater());
      toolsEl.appendChild(waterBtn);

      // Squeaky toy if owned or pet
      if (state.inventory.toys.includes('duck')) {
        const duckBtn = createToolBtn('🐥', 'Ančiukas');
        duckBtn.addEventListener('click', () => playSqueakyToy());
        toolsEl.appendChild(duckBtn);
      }

      // Sleep toggle
      const sleepBtn = createToolBtn(state.isSleeping ? '☀️' : '🌙', state.isSleeping ? 'Pabusti' : 'Miegas');
      if (state.isSleeping) sleepBtn.classList.add('active');
      sleepBtn.addEventListener('click', () => toggleSleep());
      toolsEl.appendChild(sleepBtn);
    } else if (currentRoom === 'yard') {
      if (catchGame.active) {
        topEl.innerHTML = `
          <div class="overlay-card">🦴 Skanėstų gaudynės! Taškai: <strong id="catch-score">${catchGame.score}</strong></div>
          <div class="overlay-card">⏱️ <strong id="catch-time">${Math.ceil(catchGame.timeLeft)}</strong> s</div>
          <button class="overlay-btn" id="btn-stop-catch">Baigti</button>
        `;
        document.getElementById('btn-stop-catch').addEventListener('click', () => endCatchGame());
      } else {
        const toy = TOYS.find((t) => t.id === state.inventory.activeToy) || TOYS[0];
        topEl.innerHTML = `
          <div class="overlay-card">🌳 Spausk bet kur kieme, kad mestum ${toy.emoji} aportui!</div>
          <button class="overlay-btn green" id="btn-start-catch">🦴 Skanėstų gaudynės!</button>
        `;
        document.getElementById('btn-start-catch').addEventListener('click', () => startCatchGame());

        const throwBtn = createToolBtn(toy.emoji, 'Mesti!');
        throwBtn.addEventListener('click', () => throwBall(W * (0.2 + Math.random() * 0.6), H * 0.25));
        toolsEl.appendChild(throwBtn);

        if (state.hasPoop) {
          const cleanBtn = createToolBtn('🧹', 'Sutvarkyti');
          cleanBtn.classList.add('active');
          cleanBtn.addEventListener('click', () => cleanUpPoop());
          toolsEl.appendChild(cleanBtn);
        }

        const barkBtn = createToolBtn('🗣️', 'Pašaukti');
        barkBtn.addEventListener('click', () => {
          window.soundEngine.playBark(getStage(), true);
          setDogPose('happy', 1.6);
          dog.targetX = W * 0.5;
          spawnHearts(dog.x, dog.y - 100, 3);
          say(`Au! Au! Žaiskime dar! 🎾`);
        });
        toolsEl.appendChild(barkBtn);
      }
    } else if (currentRoom === 'bath') {
      const hint =
        bathTool === 'sponge'
          ? '1️⃣ Patrink šuniuką kempinėle, kad suputotų!'
          : bathTool === 'shower'
          ? '2️⃣ Nuplauk putas šiltu dušu!'
          : '3️⃣ Iššukuok švarų kailį šepetėliu, kad spindėtų!';
      topEl.innerHTML = `<div class="overlay-card">🛁 ${hint}</div>`;

      const tools = [
        { id: 'sponge', emoji: '🧽', label: 'Muilas' },
        { id: 'shower', emoji: '🚿', label: 'Dušas' },
        { id: 'brush', emoji: '🪮', label: 'Šepetys' },
      ];
      tools.forEach((t) => {
        const btn = createToolBtn(t.emoji, t.label);
        if (bathTool === t.id) btn.classList.add('active');
        btn.addEventListener('click', () => {
          window.soundEngine.playClick();
          bathTool = t.id;
          renderRoomUI();
        });
        toolsEl.appendChild(btn);
      });
    } else if (currentRoom === 'train') {
      if (trainChallenge.active) {
        const trick = TRICKS.find((t) => t.id === trainChallenge.trickId);
        topEl.innerHTML = `<div class="overlay-card">🎓 Komanda „${trick.name}“ — spausk šviečiančias letenėles! (${trainChallenge.hits}/${trainChallenge.needed})</div>`;
      } else {
        topEl.innerHTML = `<div class="overlay-card">🎓 Išmokyk ${escapeHtml(state.name)} komandų! Spausk komandą apačioje:</div>`;
      }

      TRICKS.forEach((trick) => {
        const stars = state.tricks[trick.id] || 0;
        const badgeText = stars >= 3 ? '★★★' : stars > 0 ? '★'.repeat(stars) : null;
        const btn = createToolBtn(trick.emoji, trick.name, badgeText, stars >= 3);
        if (stars >= 3) btn.classList.add('learned');
        btn.addEventListener('click', () => triggerTrick(trick));
        toolsEl.appendChild(btn);
      });
    }
  }

  function createToolBtn(emoji, label, badge = null, isStar = false) {
    const btn = document.createElement('button');
    btn.className = 'tool-btn';
    btn.innerHTML = `
      <span class="tool-emoji">${emoji}</span>
      <span>${escapeHtml(label)}</span>
      ${badge !== null ? `<span class="tool-badge ${isStar ? 'star' : ''}">${badge}</span>` : ''}
    `;
    return btn;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[m]));
  }

  /* ==================== ROOM SWITCHING ==================== */
  function switchRoom(room) {
    if (room === 'shop') {
      openShop();
      return;
    }
    window.soundEngine.playClick();
    if (catchGame.active) endCatchGame(true);
    trainChallenge.active = false;
    ball.active = false;
    dog.holdingBall = false;

    if (room !== 'home' && state.isSleeping) {
      state.isSleeping = false;
      say('Labas rytas! Aš jau pabudau! ☀️');
    }

    currentRoom = room;
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.room === room);
    });

    // Position dog nicely per room
    dog.x = W * 0.5;
    dog.targetX = W * 0.5;
    dog.facing = 1;
    dog.jumpHeight = 0;

    if (room === 'home') {
      dog.y = state.isSleeping ? H * 0.77 : H * 0.76;
      if (state.isSleeping) dog.x = dog.targetX = W * 0.24;
      dog.pose = state.isSleeping ? 'sleep' : 'idle';
    } else if (room === 'yard') {
      dog.y = H * 0.8;
      dog.pose = 'idle';
    } else if (room === 'bath') {
      dog.y = H * 0.75;
      dog.pose = 'sit';
    } else if (room === 'train') {
      dog.y = H * 0.78;
      dog.pose = 'idle';
    }

    renderRoomUI();
  }

  /* ==================== CARE ACTIONS ==================== */
  function feedDog(food) {
    if (state.isSleeping) {
      state.isSleeping = false;
      renderRoomUI();
    }
    if (food.id !== 'kibble') {
      if ((state.inventory.food[food.id] || 0) <= 0) return;
      state.inventory.food[food.id] -= 1;
    }

    // Trot to food bowl on the right
    dog.targetX = W * 0.68;
    dog.facing = 1;
    setTimeout(() => {
      if (currentRoom !== 'home') return;
      setDogPose('eat', 1.8);
      window.soundEngine.playCrunch();
      state.needs.hunger = clamp(state.needs.hunger + food.hunger);
      state.needs.fun = clamp(state.needs.fun + food.fun);
      spawnFloatingText(dog.x + 35, dog.y - 105, `${food.emoji} Niam niam!`, '#d96b14');
      addXp(10);
      if (Math.random() < 0.35) {
        state.hasPoop = true;
      }
      say(`Mmm, ${food.name.toLowerCase()} labai skanu! Ačiū! 🐾`);
      renderRoomUI();
      updateHUD();
      saveState();
    }, 320);
  }

  function giveWater() {
    if (state.isSleeping) {
      state.isSleeping = false;
      renderRoomUI();
    }
    dog.targetX = W * 0.76;
    dog.facing = 1;
    setTimeout(() => {
      if (currentRoom !== 'home') return;
      setDogPose('drink', 1.6);
      window.soundEngine.playDrink();
      state.needs.thirst = clamp(state.needs.thirst + 34);
      state.needs.energy = clamp(state.needs.energy + 4);
      spawnWaterDrops(dog.x + 48, dog.y - 30, 6);
      spawnFloatingText(dog.x + 30, dog.y - 105, '💧 Gaivu!', '#2589e8');
      addXp(7);
      say('Šviežias vandenėlis pats skaniausias! 💧');
      updateHUD();
      saveState();
    }, 320);
  }

  function playSqueakyToy() {
    if (state.isSleeping) state.isSleeping = false;
    window.soundEngine.playSqueak();
    setDogPose('happy', 1.8);
    state.needs.fun = clamp(state.needs.fun + 16);
    state.needs.energy = clamp(state.needs.energy - 4);
    spawnHearts(dog.x, dog.y - 110, 4);
    say('Cyp cyp! Koks smagus ančiukas! 🐥');
    addXp(6);
    updateHUD();
    renderRoomUI();
  }

  function toggleSleep() {
    window.soundEngine.playClick();
    state.isSleeping = !state.isSleeping;
    if (state.isSleeping) {
      dog.targetX = W * 0.24;
      dog.pose = 'sleep';
      say('Labanakt... Saldžių sapnų apie kauliukus! 🌙💤');
    } else {
      dog.pose = 'happy';
      dog.poseTimer = 1.2;
      dog.targetX = W * 0.5;
      window.soundEngine.playHappyYip();
      say('Labas rytas! Aš pilnas jėgų! ☀️🐾');
    }
    renderRoomUI();
    saveState();
  }

  function petDog(px, py) {
    if (state.isSleeping) {
      say('Zzz... švelniai glostyk, aš miegu... 💤', 1800);
      spawnHearts(px, py - 10, 1);
      return;
    }
    dog.pettingTimer = 0.55;
    state.needs.fun = clamp(state.needs.fun + 2.2);
    state.stats.pets += 1;
    if (state.stats.pets === 1) unlockBadge('first_pet');
    if (state.stats.pets % 6 === 0) {
      window.soundEngine.playHappyYip();
      addXp(4);
    }
    spawnHearts(px, py - 15, 2);
    if (Math.random() < 0.08) {
      const phrases = [
        'Mmm, kaip gera kai glostai! ❤️',
        'Aš tave labai myliu! 🐾',
        'Dar paglostyk už ausytės! 😊',
        'Tu pats geriausias šeimininkas! 💛',
      ];
      say(phrases[Math.floor(Math.random() * phrases.length)], 2400);
    }
    updateHUD();
  }

  /* ==================== YARD: FETCH & POOP ==================== */
  function throwBall(targetX, targetY) {
    if (state.needs.energy < 8) {
      say('Aš jau pavargau... Pailsėkime namuose guolyje! 🌙', 3000);
      return;
    }
    if (ball.active) return;

    const toy = TOYS.find((t) => t.id === state.inventory.activeToy) || TOYS[0];
    ball.active = true;
    ball.phase = 'flying';
    ball.flightTime = 0;
    ball.color = toy.color;
    ball.isFrisbee = toy.id === 'frisbee';
    ball.x = W * 0.18;
    ball.y = H * 0.52;

    const destX = clamp(targetX, W * 0.25, W * 0.9);
    const dx = destX - ball.x;
    ball.vx = dx * (ball.isFrisbee ? 1.45 : 1.25);
    ball.vy = ball.isFrisbee ? -260 : -440;

    window.soundEngine.playThrow();
    dog.holdingBall = false;
    setDogPose('run', 4);
  }

  function cleanUpPoop() {
    if (!state.hasPoop) return;
    state.hasPoop = false;
    state.stats.cleanups += 1;
    window.soundEngine.playCoin();
    spawnSparkles(W * poopPos.x, H * poopPos.y - 10, 10);
    addCoins(8, W * poopPos.x, H * poopPos.y - 30);
    addXp(10);
    unlockBadge('responsible');
    say('Šaunuolis! Kiemas vėl švarutėlis! 🌿✨');
    renderRoomUI();
    saveState();
  }

  /* ==================== YARD: TREAT CATCH MINI-GAME ==================== */
  function startCatchGame() {
    if (state.needs.energy < 10) {
      say('Pirmiau truputį pamiegokime namuose, kad turėčiau jėgų! 🌙');
      return;
    }
    window.soundEngine.playFanfare();
    ball.active = false;
    dog.holdingBall = false;
    catchGame.active = true;
    catchGame.timeLeft = 30;
    catchGame.score = 0;
    catchGame.items = [];
    catchGame.spawnTimer = 0.3;
    dog.y = H * 0.82;
    dog.pose = 'idle';
    say('Gaudyk skanėstus ir žvaigždes! Saugokis purvinų batų! 🦴⭐', 3200);
    renderRoomUI();
  }

  function endCatchGame(silent = false) {
    if (!catchGame.active) return;
    catchGame.active = false;
    catchGame.items = [];

    if (!silent) {
      const earnedCoins = Math.max(5, Math.floor(catchGame.score * 1.4));
      const earnedXp = Math.max(10, catchGame.score * 2);
      state.needs.fun = clamp(state.needs.fun + 24);
      state.needs.energy = clamp(state.needs.energy - 14);
      state.needs.hunger = clamp(state.needs.hunger - 6);
      if (catchGame.score > state.stats.catchBest) {
        state.stats.catchBest = catchGame.score;
      }
      addCoins(earnedCoins, dog.x, dog.y - 120);
      addXp(earnedXp);
      unlockBadge('catcher');
      window.soundEngine.playFanfare();
      spawnConfetti(dog.x, dog.y - 80, 26);
      say(`Puikiai sužaidėme! Surinkai ${catchGame.score} taškų ir +${earnedCoins} 🦴! 🎉`, 4200);
    }
    renderRoomUI();
    updateHUD();
    saveState();
  }

  /* ==================== TRAINING (DRESŪRA) ==================== */
  function triggerTrick(trick) {
    if (state.needs.energy < 8) {
      say('Aš pavargęs mokytis... Pailsėkime namuose! 🌙');
      return;
    }

    const stars = state.tricks[trick.id] || 0;
    if (stars >= 3) {
      // Mastered! Perform immediately on command!
      performTrickSuccess(trick, false);
      return;
    }

    // Launch interactive 3-paw tap challenge!
    window.soundEngine.playClick();
    trainChallenge.active = true;
    trainChallenge.trickId = trick.id;
    trainChallenge.hits = 0;
    trainChallenge.needed = 3;
    trainChallenge.timer = 10;
    trainChallenge.targets = [];
    spawnTrainingTarget();
    say(`Parodyk man ženklą — paspausk šviečiančią letenėlę! 🐾`, 2500);
    renderRoomUI();
  }

  function spawnTrainingTarget() {
    const angle = -Math.PI * (0.2 + Math.random() * 0.6);
    const dist = 120 + Math.random() * 90;
    const tx = clamp(dog.x + Math.cos(angle) * dist * 1.4, 90, W - 90);
    const ty = clamp(dog.y - 95 + Math.sin(angle) * dist * 0.85, 95, H - 150);
    trainChallenge.targets = [{ x: tx, y: ty, r: 34, pulse: 0 }];
  }

  function performTrickSuccess(trick, isLearning) {
    trainChallenge.active = false;
    trainChallenge.targets = [];

    setDogPose(trick.pose, 2.4);
    if (trick.id === 'bark') {
      window.soundEngine.playBark(getStage(), true);
    } else {
      window.soundEngine.playFanfare();
    }

    spawnSparkles(dog.x, dog.y - 90, 12);
    say(trick.speech, 3200);

    state.needs.fun = clamp(state.needs.fun + 10);
    state.needs.energy = clamp(state.needs.energy - 5);

    if (isLearning) {
      state.tricks[trick.id] = Math.min(3, (state.tricks[trick.id] || 0) + 1);
      addCoins(12, dog.x, dog.y - 125);
      addXp(22);
      spawnConfetti(dog.x, dog.y - 100, 18);

      const learnedCount = Object.values(state.tricks).filter((s) => s >= 1).length;
      if (learnedCount >= 3) unlockBadge('trainer');
    } else {
      addCoins(3, dog.x, dog.y - 125);
      addXp(6);
    }

    renderRoomUI();
    updateHUD();
    saveState();
  }

  /* ==================== BATH SCRUB / RINSE / BRUSH ==================== */
  function handleBathDrag(px, py, dist) {
    // Check if near dog body
    const dx = px - dog.x;
    const dy = py - (dog.y - 68);
    if (Math.hypot(dx, dy) > 135) return;

    pointer.scrubAccum += dist;
    if (pointer.scrubAccum < 26) return;
    pointer.scrubAccum = 0;

    if (bathTool === 'sponge') {
      dog.foamLevel = Math.min(1, dog.foamLevel + 0.14);
      state.needs.hygiene = clamp(state.needs.hygiene + 4);
      spawnBubbles(px, py, 3);
      window.soundEngine.playBubblePop();
      if (dog.foamLevel >= 0.95) {
        say('Oho, kiek daug putų! Dabar nuplauk mane dušu! 🚿');
        bathTool = 'shower';
        renderRoomUI();
      }
    } else if (bathTool === 'shower') {
      spawnWaterDrops(px, py - 15, 5);
      window.soundEngine.playWaterSplash();
      if (dog.foamLevel > 0) {
        dog.foamLevel = Math.max(0, dog.foamLevel - 0.18);
        state.needs.hygiene = clamp(state.needs.hygiene + 7);
        if (dog.foamLevel <= 0.02) {
          dog.foamLevel = 0;
          state.needs.hygiene = 100;
          state.stats.baths += 1;
          addCoins(10, dog.x, dog.y - 120);
          addXp(16);
          unlockBadge('clean_pup');
          spawnSparkles(dog.x, dog.y - 80, 14);
          say('Koks aš švarutėlis! Dabar gali iššukuoti mano kailį! 🪮✨');
          bathTool = 'brush';
          renderRoomUI();
        }
      } else {
        state.needs.hygiene = clamp(state.needs.hygiene + 3);
      }
    } else if (bathTool === 'brush') {
      spawnSparkles(px, py, 2);
      state.needs.hygiene = clamp(state.needs.hygiene + 3);
      state.needs.fun = clamp(state.needs.fun + 2.5);
      dog.pettingTimer = 0.45;
      if (Math.random() < 0.25) {
        window.soundEngine.playHappyYip();
        addXp(3);
      }
    }
    updateHUD();
  }

  /* ==================== SHOP & FACTS MODALS ==================== */
  function openShop() {
    window.soundEngine.playClick();
    document.getElementById('modal-shop').classList.remove('hidden');
    renderShop();
  }

  function renderShop() {
    document.getElementById('shop-coins-display').textContent = state.coins;
    const grid = document.getElementById('shop-grid');
    grid.innerHTML = '';

    if (currentShopTab === 'food') {
      FOODS.forEach((item) => {
        const qty = state.inventory.food[item.id] || 0;
        const card = document.createElement('div');
        card.className = 'shop-item';
        const isFree = item.price === 0;
        card.innerHTML = `
          <div class="shop-item-emoji">${item.emoji}</div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
          <div style="font-size:12px;font-weight:800;color:#8a6a4b;">Turi: ${isFree ? '∞' : qty}</div>
        `;
        const btn = document.createElement('button');
        btn.className = 'shop-buy-btn';
        if (isFree) {
          btn.textContent = 'Visada turi ✓';
          btn.disabled = true;
        } else {
          btn.textContent = `Pirkti (${item.price} 🦴)`;
          btn.disabled = state.coins < item.price;
          btn.addEventListener('click', () => {
            if (state.coins < item.price) return;
            state.coins -= item.price;
            state.inventory.food[item.id] = (state.inventory.food[item.id] || 0) + 1;
            window.soundEngine.playCoin();
            showToast(`Nupirkai: ${item.emoji} ${item.name}!`);
            updateHUD();
            renderShop();
            renderRoomUI();
            saveState();
          });
        }
        card.appendChild(btn);
        grid.appendChild(card);
      });
    } else if (currentShopTab === 'accessories') {
      ACCESSORIES.forEach((item) => {
        const owned = state.inventory.accessories.includes(item.id);
        const equipped = state.inventory.equippedAccessories.includes(item.id);
        const card = document.createElement('div');
        card.className = `shop-item ${equipped ? 'equipped' : ''}`;
        card.innerHTML = `
          <div class="shop-item-emoji">${item.emoji}</div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
        `;
        const btn = document.createElement('button');
        btn.className = 'shop-buy-btn';
        if (owned) {
          btn.textContent = equipped ? 'Nuimti' : 'Uždėti ✓';
          btn.classList.add(equipped ? 'unequip' : 'equip');
          btn.addEventListener('click', () => {
            window.soundEngine.playClick();
            if (equipped) {
              state.inventory.equippedAccessories = state.inventory.equippedAccessories.filter((a) => a !== item.id);
            } else {
              state.inventory.equippedAccessories.push(item.id);
              unlockBadge('stylish');
              say(`Pažiūrėk! Man labai tinka ${item.name.toLowerCase()}! ✨`);
            }
            renderShop();
            saveState();
          });
        } else {
          btn.textContent = `Pirkti (${item.price} 🦴)`;
          btn.disabled = state.coins < item.price;
          btn.addEventListener('click', () => {
            if (state.coins < item.price) return;
            state.coins -= item.price;
            state.inventory.accessories.push(item.id);
            state.inventory.equippedAccessories.push(item.id);
            window.soundEngine.playFanfare();
            unlockBadge('stylish');
            showToast(`Uždėjai: ${item.emoji} ${item.name}!`);
            say(`Jėga! Ačiū už ${item.name.toLowerCase()}! ❤️`);
            updateHUD();
            renderShop();
            saveState();
          });
        }
        card.appendChild(btn);
        grid.appendChild(card);
      });
    } else if (currentShopTab === 'toys') {
      TOYS.forEach((item) => {
        const owned = state.inventory.toys.includes(item.id);
        const active = state.inventory.activeToy === item.id;
        const card = document.createElement('div');
        card.className = `shop-item ${active ? 'equipped' : ''}`;
        card.innerHTML = `
          <div class="shop-item-emoji">${item.emoji}</div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
        `;
        const btn = document.createElement('button');
        btn.className = 'shop-buy-btn';
        if (owned) {
          if (item.id === 'duck') {
            btn.textContent = 'Turima namuose ✓';
            btn.disabled = true;
          } else {
            btn.textContent = active ? 'Parinktas ★' : 'Rinktis aportui';
            btn.classList.add('equip');
            btn.disabled = active;
            btn.addEventListener('click', () => {
              window.soundEngine.playClick();
              state.inventory.activeToy = item.id;
              renderShop();
              renderRoomUI();
              saveState();
            });
          }
        } else {
          btn.textContent = `Pirkti (${item.price} 🦴)`;
          btn.disabled = state.coins < item.price;
          btn.addEventListener('click', () => {
            if (state.coins < item.price) return;
            state.coins -= item.price;
            state.inventory.toys.push(item.id);
            if (item.id !== 'duck') state.inventory.activeToy = item.id;
            window.soundEngine.playFanfare();
            showToast(`Nupirkai žaislą: ${item.emoji} ${item.name}!`);
            updateHUD();
            renderShop();
            renderRoomUI();
            saveState();
          });
        }
        card.appendChild(btn);
        grid.appendChild(card);
      });
    }
  }

  function openFactsModal() {
    window.soundEngine.playClick();
    const badgesEl = document.getElementById('badges-grid');
    badgesEl.innerHTML = '';
    BADGES.forEach((b) => {
      const unlocked = state.badges.includes(b.id);
      const card = document.createElement('div');
      card.className = `badge-card ${unlocked ? 'unlocked' : ''}`;
      card.title = b.desc;
      card.innerHTML = `
        <div class="badge-emoji">${unlocked ? b.emoji : '🔒'}</div>
        <div class="badge-name">${b.name}</div>
      `;
      badgesEl.appendChild(card);
    });

    const factsEl = document.getElementById('facts-list');
    factsEl.innerHTML = '';
    SHEPHERD_FACTS.forEach((fact) => {
      const div = document.createElement('div');
      div.className = 'fact-card';
      div.textContent = fact;
      factsEl.appendChild(div);
    });

    document.getElementById('modal-facts').classList.remove('hidden');
  }

  /* ==================== CANVAS POINTER & KEYBOARD INPUT ==================== */
  function getCanvasPos(evt) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    const pos = getCanvasPos(e);
    pointer.down = true;
    pointer.x = pointer.lastX = pos.x;
    pointer.y = pointer.lastY = pos.y;
    pointer.scrubAccum = 0;

    // 1. Training challenge target tap?
    if (currentRoom === 'train' && trainChallenge.active) {
      for (const t of trainChallenge.targets) {
        if (Math.hypot(pos.x - t.x, pos.y - t.y) <= t.r + 16) {
          trainChallenge.hits += 1;
          window.soundEngine.playCoin();
          spawnSparkles(t.x, t.y, 10);
          const trick = TRICKS.find((tr) => tr.id === trainChallenge.trickId);
          if (trainChallenge.hits >= trainChallenge.needed) {
            performTrickSuccess(trick, true);
          } else {
            spawnTrainingTarget();
            renderRoomUI();
          }
          return;
        }
      }
    }

    // 2. Yard: Catch Game direct move
    if (currentRoom === 'yard' && catchGame.active) {
      dog.targetX = clamp(pos.x, 70, W - 70);
      return;
    }

    // 3. Yard: Poop click?
    if (currentRoom === 'yard' && state.hasPoop) {
      if (Math.hypot(pos.x - W * poopPos.x, pos.y - H * poopPos.y) < 42) {
        cleanUpPoop();
        return;
      }
    }

    // 4. Home: Click on food bowl or water bowl directly!
    if (currentRoom === 'home') {
      if (Math.hypot(pos.x - W * 0.72, pos.y - H * 0.8) < 38) {
        feedDog(FOODS[0]);
        return;
      }
      if (Math.hypot(pos.x - W * 0.84, pos.y - H * 0.8) < 38) {
        giveWater();
        return;
      }
      if (Math.hypot(pos.x - W * 0.22, pos.y - H * 0.78) < 62) {
        toggleSleep();
        return;
      }
    }

    // 5. Clicking on the dog directly -> pet!
    const hitDog = Math.hypot(pos.x - dog.x, pos.y - (dog.y - 68)) < 105;
    if (hitDog) {
      if (currentRoom === 'bath') {
        handleBathDrag(pos.x, pos.y, 30);
      } else {
        petDog(pos.x, pos.y);
      }
      return;
    }

    // 6. Yard: Click sky/grass -> Throw ball for Fetch!
    if (currentRoom === 'yard' && !catchGame.active) {
      throwBall(pos.x, pos.y);
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    const pos = getCanvasPos(e);
    const dist = Math.hypot(pos.x - pointer.lastX, pos.y - pointer.lastY);
    pointer.x = pos.x;
    pointer.y = pos.y;

    if (currentRoom === 'yard' && catchGame.active) {
      if (pointer.down || e.pointerType === 'mouse') {
        dog.targetX = clamp(pos.x, 70, W - 70);
      }
    } else if (pointer.down) {
      if (currentRoom === 'bath') {
        handleBathDrag(pos.x, pos.y, dist);
      } else {
        // Petting stroke over dog
        const hitDog = Math.hypot(pos.x - dog.x, pos.y - (dog.y - 68)) < 105;
        if (hitDog && dist > 6) {
          pointer.scrubAccum += dist;
          if (pointer.scrubAccum > 42) {
            pointer.scrubAccum = 0;
            petDog(pos.x, pos.y);
          }
        }
      }
    }

    pointer.lastX = pos.x;
    pointer.lastY = pos.y;
  });

  window.addEventListener('pointerup', () => {
    pointer.down = false;
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') catchGame.keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') catchGame.keys.right = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') catchGame.keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') catchGame.keys.right = false;
  });

  /* ==================== GAME LOOP: UPDATE ==================== */
  let lastTime = performance.now();
  let totalTime = 0;
  let hudTick = 0;
  let saveTick = 0;
  let reminderTick = 12;

  function update(dt) {
    totalTime += dt;

    // Gentle real-time needs simulation
    if (state.isSleeping) {
      state.needs.energy = clamp(state.needs.energy + dt * 3.8);
      state.needs.hunger = clamp(state.needs.hunger - dt * 0.14);
      state.needs.thirst = clamp(state.needs.thirst - dt * 0.16);
      if (state.needs.energy >= 99.5) {
        state.isSleeping = false;
        dog.pose = 'happy';
        dog.poseTimer = 1.5;
        dog.targetX = W * 0.5;
        window.soundEngine.playHappyYip();
        say('Puikiai išsimiegojau! Laikas žaisti! ☀️🐾');
        renderRoomUI();
      }
    } else {
      state.needs.hunger = clamp(state.needs.hunger - dt * 0.28);
      state.needs.thirst = clamp(state.needs.thirst - dt * 0.34);
      state.needs.hygiene = clamp(state.needs.hygiene - dt * 0.16);
      state.needs.fun = clamp(state.needs.fun - dt * 0.22);
      state.needs.energy = clamp(state.needs.energy - dt * 0.2);
    }

    hudTick += dt;
    if (hudTick > 0.5) {
      hudTick = 0;
      updateHUD();
    }

    saveTick += dt;
    if (saveTick > 8) {
      saveTick = 0;
      saveState();
    }

    // Gentle low-need speech reminders so kids know what their puppy wants
    if (!state.isSleeping && !catchGame.active && !trainChallenge.active && state.initialized) {
      reminderTick -= dt;
      if (reminderTick <= 0) {
        reminderTick = 22;
        if (state.needs.hunger < 35) {
          say('Au! Mano pilvukas gurgia — gal duosi skanaus maisto? 🍖', 3400);
        } else if (state.needs.thirst < 35) {
          say('Noriu atsigerti šviežio vandenėlio! 💧', 3400);
        } else if (state.needs.hygiene < 38) {
          say('Aš truputį išsipurvinau — eime į vonią pasimaudyti! 🛁', 3400);
        } else if (state.needs.energy < 28) {
          say('Aš jau noriu miego... Pailsėkime namuose guolyje! 🌙', 3400);
        } else if (state.needs.fun < 35) {
          say('Pažaiskime kieme aportą arba paglostyk mane! 🎾', 3400);
        }
      }
    }

    // Clouds & butterfly
    clouds.forEach((c) => {
      c.x += c.v * dt;
      if (c.x > 1.15) c.x = -0.15;
    });
    butterfly.phase += dt * 3.5;

    // Petting timer
    if (dog.pettingTimer > 0) {
      dog.pettingTimer = Math.max(0, dog.pettingTimer - dt);
    }

    // Pose timer
    if (dog.poseTimer > 0) {
      dog.poseTimer -= dt;
      if (dog.pose === 'spin') {
        dog.spinProgress += dt * 1.45;
      }
      if (dog.poseTimer <= 0 && !state.isSleeping && !ball.active && !catchGame.active) {
        dog.pose = currentRoom === 'bath' ? 'sit' : 'idle';
      }
    }

    // Catch mini-game update
    if (currentRoom === 'yard' && catchGame.active) {
      updateCatchGame(dt);
    }

    // Fetch ball physics & dog chase
    if (currentRoom === 'yard' && ball.active) {
      updateFetch(dt);
    }

    // Smooth dog horizontal movement
    const moveSpeed = catchGame.active ? 540 : ball.active ? 380 : 210;
    const dx = dog.targetX - dog.x;
    if (Math.abs(dx) > 4) {
      dog.facing = dx > 0 ? 1 : -1;
      dog.x += Math.sign(dx) * Math.min(Math.abs(dx), moveSpeed * dt);
      if (!state.isSleeping && dog.pose !== 'eat' && dog.pose !== 'drink') {
        dog.pose = 'run';
      }
    } else {
      if (dog.pose === 'run' && !ball.active && !catchGame.active) {
        dog.pose = state.isSleeping ? 'sleep' : currentRoom === 'bath' ? 'sit' : 'idle';
      }
      if (catchGame.active && dog.pose === 'run') {
        dog.pose = 'idle';
      }
    }

    // Training targets animation
    if (trainChallenge.active) {
      trainChallenge.targets.forEach((t) => {
        t.pulse += dt * 5;
      });
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.gravity) p.vy += p.gravity * dt;
      if (p.vrot) p.rot += p.vrot * dt;
    }
  }

  function updateFetch(dt) {
    const groundY = H * 0.81;

    if (ball.phase === 'flying') {
      ball.flightTime += dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.vy += (ball.isFrisbee ? 420 : 940) * dt;

      dog.targetX = clamp(ball.x, 70, W - 70);

      if (ball.y >= groundY) {
        ball.y = groundY;
        if (Math.abs(ball.vy) > 130) {
          ball.vy = -ball.vy * 0.52;
          ball.vx *= 0.72;
          window.soundEngine.playBounce();
        } else {
          ball.vy = 0;
          ball.vx *= 0.85;
          if (Math.abs(ball.vx) < 15) {
            ball.phase = 'waiting_pickup';
          }
        }
      }

      // Keep inside yard walls
      if (ball.x < 40 || ball.x > W - 40) {
        ball.vx = -ball.vx * 0.6;
        ball.x = clamp(ball.x, 40, W - 40);
      }
    }

    if (ball.phase === 'waiting_pickup' || (ball.phase === 'flying' && ball.flightTime > 0.35 && ball.y > groundY - 70)) {
      dog.targetX = clamp(ball.x, 70, W - 70);
      if (Math.abs(dog.x - ball.x) < 42) {
        // Caught it!
        ball.phase = 'returning';
        dog.holdingBall = true;
        dog.jumpHeight = 22;
        window.soundEngine.playBark(getStage(), false);
        spawnSparkles(dog.x, dog.y - 75, 6);
        dog.targetX = W * 0.36;
      }
    }

    if (ball.phase === 'returning') {
      dog.jumpHeight = Math.max(0, dog.jumpHeight - dt * 90);
      if (Math.abs(dog.x - dog.targetX) < 12) {
        // Returned proudly!
        ball.active = false;
        dog.holdingBall = false;
        dog.facing = 1;
        setDogPose('happy', 1.6);
        state.stats.fetches += 1;
        state.needs.fun = clamp(state.needs.fun + 16);
        state.needs.energy = clamp(state.needs.energy - 6);
        state.needs.hygiene = clamp(state.needs.hygiene - 4);
        state.needs.thirst = clamp(state.needs.thirst - 5);
        addCoins(5, dog.x, dog.y - 125);
        addXp(12);
        if (state.stats.fetches >= 5) unlockBadge('fetch_pro');
        say('Pagavau ir atnešiau! Mesk dar kartą! 🎾✨', 2600);
        updateHUD();
        saveState();
      }
    }
  }

  function updateCatchGame(dt) {
    catchGame.timeLeft -= dt;
    const timeEl = document.getElementById('catch-time');
    if (timeEl) timeEl.textContent = Math.max(0, Math.ceil(catchGame.timeLeft));

    if (catchGame.timeLeft <= 0) {
      endCatchGame();
      return;
    }

    // Keyboard movement support
    if (catchGame.keys.left) dog.targetX = clamp(dog.x - 160, 70, W - 70);
    if (catchGame.keys.right) dog.targetX = clamp(dog.x + 160, 70, W - 70);

    // Spawn falling items
    catchGame.spawnTimer -= dt;
    if (catchGame.spawnTimer <= 0) {
      catchGame.spawnTimer = 0.62 + Math.random() * 0.35;
      const roll = Math.random();
      let type = 'bone';
      let emoji = '🦴';
      let pts = 2;
      if (roll > 0.8) {
        type = 'boot';
        emoji = '🥾';
        pts = -2;
      } else if (roll > 0.62) {
        type = 'star';
        emoji = '⭐';
        pts = 4;
      } else if (roll > 0.35) {
        type = 'meat';
        emoji = '🍖';
        pts = 3;
      }
      catchGame.items.push({
        type,
        emoji,
        pts,
        x: 65 + Math.random() * (W - 130),
        y: -30,
        vy: 175 + Math.random() * 115,
      });
    }

    // Move & check collisions
    for (let i = catchGame.items.length - 1; i >= 0; i--) {
      const it = catchGame.items[i];
      it.y += it.vy * dt;

      // Catch box around dog head & body
      if (Math.abs(it.x - dog.x) < 68 && Math.abs(it.y - (dog.y - 68)) < 62) {
        if (it.pts > 0) {
          catchGame.score += it.pts;
          window.soundEngine.playCoin();
          spawnFloatingText(it.x, it.y, `+${it.pts}`, '#2b9348');
          spawnSparkles(it.x, it.y, 4);
        } else {
          catchGame.score = Math.max(0, catchGame.score + it.pts);
          state.needs.hygiene = clamp(state.needs.hygiene - 5);
          window.soundEngine.playBounce();
          spawnFloatingText(it.x, it.y, 'Purvinas batas!', '#d62828');
        }
        const scoreEl = document.getElementById('catch-score');
        if (scoreEl) scoreEl.textContent = catchGame.score;
        catchGame.items.splice(i, 1);
        continue;
      }

      if (it.y > H + 30) {
        catchGame.items.splice(i, 1);
      }
    }
  }

  /* ==================== RENDERING SCENES ==================== */
  function render() {
    ctx.clearRect(0, 0, W, H);

    if (currentRoom === 'home') {
      drawHomeScene();
    } else if (currentRoom === 'yard') {
      drawYardScene();
    } else if (currentRoom === 'bath') {
      drawBathScene();
    } else if (currentRoom === 'train') {
      drawTrainScene();
    }

    // Draw our star: the German Shepherd!
    const avgHappiness = (state.needs.fun + state.needs.hunger + state.needs.thirst) / 3;
    const baseScale = Math.min(1.18, Math.max(0.75, Math.min(W / 760, H / 480)));

    window.dogRenderer.draw(ctx, {
      x: dog.x,
      y: dog.y,
      scale: baseScale,
      facing: dog.facing,
      stage: getStage(),
      pose: state.isSleeping && currentRoom === 'home' ? 'sleep' : dog.pose,
      time: totalTime,
      happiness: avgHappiness,
      hygiene: state.needs.hygiene,
      foamLevel: dog.foamLevel,
      accessories: state.inventory.equippedAccessories,
      holdingBall: dog.holdingBall,
      ballColor: ball.color,
      spinProgress: dog.spinProgress,
      jumpHeight: dog.jumpHeight,
      petting: dog.pettingTimer > 0,
    });

    // Draw foreground interactive objects
    if (currentRoom === 'yard') {
      drawYardForeground();
    }
    if (currentRoom === 'train' && trainChallenge.active) {
      drawTrainingTargets();
    }
    if (currentRoom === 'bath' && pointer.down) {
      drawBathCursor();
    }

    // Night dim overlay when sleeping at home
    if (currentRoom === 'home' && state.isSleeping) {
      ctx.fillStyle = 'rgba(18, 26, 56, 0.34)';
      ctx.fillRect(0, 0, W, H);
    }

    // Particles on top
    drawParticles();
  }

  /* ---------- HOME SCENE ---------- */
  function drawHomeScene() {
    const floorY = H * 0.67;

    // Cozy warm cream wallpaper
    const wallGrad = ctx.createLinearGradient(0, 0, 0, floorY);
    wallGrad.addColorStop(0, state.isSleeping ? '#303b5c' : '#fff3db');
    wallGrad.addColorStop(1, state.isSleeping ? '#242c47' : '#fbe0b6');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, W, floorY);

    // Subtle vertical wallpaper stripes
    ctx.fillStyle = state.isSleeping ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.28)';
    for (let x = 0; x < W; x += 56) {
      ctx.fillRect(x, 0, 22, floorY);
    }

    // Baseboard trim
    ctx.fillStyle = state.isSleeping ? '#3a2d24' : '#e0b787';
    ctx.fillRect(0, floorY - 14, W, 14);

    // Wooden floor
    const floorGrad = ctx.createLinearGradient(0, floorY, 0, H);
    floorGrad.addColorStop(0, state.isSleeping ? '#543c29' : '#d69f68');
    floorGrad.addColorStop(1, state.isSleeping ? '#3c2a1d' : '#b77b43');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY, W, H - floorY);

    // Floor plank lines
    ctx.strokeStyle = 'rgba(92, 54, 24, 0.16)';
    ctx.lineWidth = 2;
    for (let y = floorY + 26; y < H; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Sunny or Starry Window
    const winW = Math.min(200, W * 0.24);
    const winH = Math.min(155, H * 0.3);
    const winX = W * 0.5 - winW / 2;
    const winY = H * 0.13;

    ctx.save();
    ctx.fillStyle = state.isSleeping ? '#152042' : '#96d9ff';
    ctx.beginPath();
    ctx.roundRect(winX, winY, winW, winH, 14);
    ctx.fill();

    if (state.isSleeping) {
      // Crescent moon & stars
      ctx.fillStyle = '#fff5b8';
      ctx.beginPath();
      ctx.arc(winX + winW * 0.72, winY + winH * 0.32, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#152042';
      ctx.beginPath();
      ctx.arc(winX + winW * 0.78, winY + winH * 0.28, 15, 0, Math.PI * 2);
      ctx.fill();
      // Twinkling stars
      ctx.fillStyle = '#ffffff';
      const stars = [[0.2, 0.25], [0.42, 0.2], [0.28, 0.55], [0.55, 0.62]];
      stars.forEach(([sx, sy], i) => {
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(totalTime * 3 + i);
        ctx.beginPath();
        ctx.arc(winX + winW * sx, winY + winH * sy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    } else {
      // Bright sun & little cloud
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(winX + winW * 0.75, winY + winH * 0.3, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.ellipse(winX + winW * 0.32, winY + winH * 0.35, 24, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Window frame & panes
    ctx.strokeStyle = '#fffaf0';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(winX, winY, winW, winH, 14);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(winX + winW / 2, winY);
    ctx.lineTo(winX + winW / 2, winY + winH);
    ctx.moveTo(winX, winY + winH / 2);
    ctx.lineTo(winX + winW, winY + winH / 2);
    ctx.stroke();
    ctx.restore();

    // Framed Paw Poster on left wall
    const frameX = W * 0.14;
    const frameY = H * 0.2;
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#b57b45';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, 64, 72, 8);
    ctx.fill();
    ctx.stroke();
    ctx.font = '32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🐾', frameX + 32, frameY + 47);

    // Cozy oval living room rug
    ctx.fillStyle = state.isSleeping ? '#694957' : '#ff9f68';
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.8, W * 0.28, H * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff3d9';
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cozy Dog Bed on the left
    const bedX = W * 0.22;
    const bedY = H * 0.78;
    ctx.fillStyle = '#4a7cc7';
    ctx.beginPath();
    ctx.ellipse(bedX, bedY, 84, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#79a7eb';
    ctx.beginPath();
    ctx.ellipse(bedX, bedY - 4, 66, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Food Bowl & Water Bowl on the right
    drawBowl(W * 0.72, H * 0.81, '#e65c4f', '#8c5227', '🍖');
    drawBowl(W * 0.84, H * 0.81, '#3b9be8', '#78d2ff', '💧');
  }

  function drawBowl(x, y, bowlColor, fillColor, icon) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = bowlColor;
    ctx.beginPath();
    ctx.moveTo(-30, 10);
    ctx.lineTo(-24, -10);
    ctx.lineTo(24, -10);
    ctx.lineTo(30, 10);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.ellipse(0, -10, 23, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(icon, 0, 6);
    ctx.restore();
  }

  /* ---------- YARD SCENE ---------- */
  function drawYardScene() {
    // Bright blue sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.65);
    skyGrad.addColorStop(0, '#6dc8ff');
    skyGrad.addColorStop(1, '#d8f3ff');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H * 0.65);

    // Smiling warm sun
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(W * 0.86, H * 0.15, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 224, 102, 0.3)';
    ctx.beginPath();
    ctx.arc(W * 0.86, H * 0.15, 58 + Math.sin(totalTime * 2) * 5, 0, Math.PI * 2);
    ctx.fill();

    // Drifting clouds
    clouds.forEach((c) => {
      drawCloud(c.x * W, c.y * H, c.s);
    });

    // Distant rolling hills
    ctx.fillStyle = '#7fd67a';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.64);
    ctx.quadraticCurveTo(W * 0.25, H * 0.48, W * 0.55, H * 0.6);
    ctx.quadraticCurveTo(W * 0.82, H * 0.5, W, H * 0.62);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Wooden backyard picket fence
    const fenceY = H * 0.54;
    ctx.fillStyle = '#f2dec2';
    ctx.strokeStyle = '#d1b189';
    ctx.lineWidth = 2;
    ctx.fillRect(0, fenceY + 18, W, 10);
    ctx.fillRect(0, fenceY + 48, W, 10);
    for (let x = 14; x < W; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, fenceY + 72);
      ctx.lineTo(x, fenceY + 10);
      ctx.lineTo(x + 12, fenceY);
      ctx.lineTo(x + 24, fenceY + 10);
      ctx.lineTo(x + 24, fenceY + 72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Lush foreground lawn
    const grassGrad = ctx.createLinearGradient(0, H * 0.63, 0, H);
    grassGrad.addColorStop(0, '#64c961');
    grassGrad.addColorStop(1, '#3fa34d');
    ctx.fillStyle = grassGrad;
    ctx.fillRect(0, H * 0.63, W, H * 0.37);

    // Big shady tree on left
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(W * 0.06, H * 0.36, 30, H * 0.32);
    ctx.fillStyle = '#3b9c47';
    ctx.beginPath();
    ctx.arc(W * 0.06 + 15, H * 0.32, 62, 0, Math.PI * 2);
    ctx.arc(W * 0.06 - 20, H * 0.36, 44, 0, Math.PI * 2);
    ctx.arc(W * 0.06 + 52, H * 0.37, 45, 0, Math.PI * 2);
    ctx.fill();

    // Little flowers in the grass
    const flowerSpots = [[0.14, 0.72], [0.28, 0.87], [0.7, 0.7], [0.9, 0.84], [0.52, 0.9]];
    flowerSpots.forEach(([fx, fy], i) => {
      ctx.fillStyle = i % 2 === 0 ? '#fff3b0' : '#ff99c8';
      ctx.beginPath();
      ctx.arc(W * fx, H * fy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffb703';
      ctx.beginPath();
      ctx.arc(W * fx, H * fy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cute fluttering butterfly
    const bx = W * (0.25 + Math.sin(totalTime * 0.45) * 0.14);
    const by = H * (0.36 + Math.cos(totalTime * 1.1) * 0.05);
    const wing = Math.abs(Math.sin(butterfly.phase)) * 8 + 2;
    ctx.fillStyle = '#ff99c8';
    ctx.beginPath();
    ctx.ellipse(bx - 5, by, wing, 6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(bx + 5, by, wing, 6, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Poop if present in yard
    if (state.hasPoop && !catchGame.active) {
      ctx.save();
      ctx.font = '34px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💩', W * poopPos.x, H * poopPos.y);
      ctx.font = 'bold 12px Nunito, sans-serif';
      ctx.fillStyle = '#fff';
      ctx.fillText('Sutvarkyk! +8🦴', W * poopPos.x, H * poopPos.y + 18);
      ctx.restore();
    }
  }

  function drawYardForeground() {
    // Active Fetch Ball / Frisbee
    if (ball.active && !dog.holdingBall) {
      ctx.save();
      ctx.translate(ball.x, ball.y);
      if (ball.isFrisbee) {
        ctx.fillStyle = ball.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = ball.color;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 9, -0.8, 0.8);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Falling treats in Catch mini-game
    if (catchGame.active) {
      ctx.save();
      ctx.font = '36px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      catchGame.items.forEach((it) => {
        ctx.fillText(it.emoji, it.x, it.y);
      });
      ctx.restore();
    }
  }

  function drawCloud(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.arc(22, -6, 26, 0, Math.PI * 2);
    ctx.arc(46, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- BATH SCENE ---------- */
  function drawBathScene() {
    const floorY = H * 0.72;

    // Bright pastel blue tiled wall
    ctx.fillStyle = '#daf2ff';
    ctx.fillRect(0, 0, W, floorY);

    ctx.strokeStyle = 'rgba(116, 190, 232, 0.35)';
    ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, floorY);
      ctx.stroke();
    }
    for (let y = 0; y < floorY; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Bathroom floor
    ctx.fillStyle = '#a9dcf7';
    ctx.fillRect(0, floorY, W, H - floorY);

    // Bathmat
    ctx.fillStyle = '#ffda79';
    ctx.beginPath();
    ctx.roundRect(W * 0.25, H * 0.74, W * 0.5, H * 0.14, 24);
    ctx.fill();
    ctx.strokeStyle = '#f3a63b';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Cute bathtub rim behind puppy
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#b4d8ed';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(W * 0.2, H * 0.62, W * 0.6, H * 0.2, 40);
    ctx.fill();
    ctx.stroke();

    // Rubber ducky on tub edge!
    ctx.font = '38px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🐤', W * 0.26, H * 0.64 + Math.sin(totalTime * 3) * 3);

    // Decorative ambient floating bubbles
    for (let i = 0; i < 6; i++) {
      const bx = W * (0.12 + i * 0.16) + Math.sin(totalTime + i) * 14;
      const by = ((H - ((totalTime * 24 + i * 95) % (H * 0.85))) );
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, 10 + (i % 3) * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  function drawBathCursor() {
    ctx.save();
    ctx.font = '38px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const icon = bathTool === 'sponge' ? '🧽' : bathTool === 'shower' ? '🚿' : '🪮';
    ctx.fillText(icon, pointer.x, pointer.y - 10);
    ctx.restore();
  }

  /* ---------- TRAINING SCENE ---------- */
  function drawTrainScene() {
    // Sunny training park / agility arena
    const grad = ctx.createLinearGradient(0, 0, 0, H * 0.62);
    grad.addColorStop(0, '#9be2ff');
    grad.addColorStop(1, '#e8f9ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H * 0.62);

    // Festival bunting flags at top
    const flagColors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#ff8c42'];
    ctx.strokeStyle = '#7a6352';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 68);
    ctx.quadraticCurveTo(W * 0.5, 108, W, 68);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const t = (i + 0.5) / 12;
      const fx = t * W;
      const fy = 68 + 4 * t * (1 - t) * 40;
      ctx.fillStyle = flagColors[i % flagColors.length];
      ctx.beginPath();
      ctx.moveTo(fx - 12, fy);
      ctx.lineTo(fx + 12, fy);
      ctx.lineTo(fx, fy + 24);
      ctx.closePath();
      ctx.fill();
    }

    // Green training turf
    ctx.fillStyle = '#5ec468';
    ctx.fillRect(0, H * 0.62, W, H * 0.38);

    // Training podium / carpet circle
    ctx.fillStyle = '#fff5db';
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.79, 130, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f5b841';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Agility cones on sides
    drawCone(W * 0.18, H * 0.78);
    drawCone(W * 0.82, H * 0.78);
  }

  function drawCone(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#ff7b00';
    ctx.beginPath();
    ctx.moveTo(-20, 12);
    ctx.lineTo(-4, -34);
    ctx.lineTo(4, -34);
    ctx.lineTo(20, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(-11, -14, 22, 8);
    ctx.restore();
  }

  function drawTrainingTargets() {
    trainChallenge.targets.forEach((t) => {
      const scale = 1 + Math.sin(t.pulse) * 0.12;
      ctx.save();
      ctx.translate(t.x, t.y);
      ctx.scale(scale, scale);

      ctx.fillStyle = 'rgba(255, 209, 71, 0.32)';
      ctx.beginPath();
      ctx.arc(0, 0, t.r + 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffd147';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, t.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '32px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🐾', 0, 2);
      ctx.restore();
    });
  }

  /* ---------- PARTICLES ---------- */
  function drawParticles() {
    particles.forEach((p) => {
      const alpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.kind === 'emoji') {
        ctx.font = `${p.size}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.text, p.x, p.y);
      } else if (p.kind === 'text') {
        ctx.font = `900 ${p.size}px Nunito, sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#ffffff';
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else if (p.kind === 'bubble') {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.strokeStyle = '#7ad4ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === 'drop') {
        ctx.fillStyle = '#48b5ff';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      ctx.restore();
    });
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  /* ==================== RESIZE & INIT ==================== */
  function resizeCanvas() {
    const stage = canvas.parentElement;
    W = stage.clientWidth;
    H = stage.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep dog nicely grounded on resize
    dog.x = clamp(dog.x, 70, W - 70);
    dog.targetX = clamp(dog.targetX, 70, W - 70);
    if (currentRoom === 'home') dog.y = state.isSleeping ? H * 0.77 : H * 0.76;
    else if (currentRoom === 'yard') dog.y = H * 0.8;
    else if (currentRoom === 'bath') dog.y = H * 0.75;
    else if (currentRoom === 'train') dog.y = H * 0.78;
  }

  function bindUI() {
    // Bottom navigation
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchRoom(btn.dataset.room));
    });

    // Sound toggle
    document.getElementById('btn-sound').addEventListener('click', (e) => {
      const enabled = window.soundEngine.toggle();
      e.currentTarget.textContent = enabled ? '🔊' : '🔇';
    });

    // Facts & Achievements button
    document.getElementById('btn-facts').addEventListener('click', openFactsModal);

    // Rename puppy
    document.getElementById('btn-rename').addEventListener('click', () => {
      window.soundEngine.playClick();
      document.getElementById('welcome-title').textContent = 'Pakeisk savo šuniuko vardą!';
      document.getElementById('btn-start-game').textContent = 'Išsaugoti vardą 🐾';
      document.getElementById('puppy-name-input').value = state.name;
      document.getElementById('modal-welcome').classList.remove('hidden');
    });

    // Preset name chips
    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        window.soundEngine.playClick();
        document.getElementById('puppy-name-input').value = chip.dataset.name;
      });
    });

    // Welcome / Rename save
    const confirmName = () => {
      const input = document.getElementById('puppy-name-input').value.trim();
      state.name = input || 'Pučkis';
      const firstTime = !state.initialized;
      state.initialized = true;
      document.getElementById('modal-welcome').classList.add('hidden');
      window.soundEngine.playBark(getStage(), true);
      spawnHearts(dog.x, dog.y - 100, 6);
      updateHUD();
      renderRoomUI();
      saveState();
      if (firstTime) {
        say(`Au! Labas! Mano vardas ${state.name}! Džiaugiuosi, kad tapsime geriausiais draugais! ❤️🐾`, 4500);
      } else {
        say(`Au! Man labai patinka mano vardas — ${state.name}! 🐾`, 3000);
      }
    };
    document.getElementById('btn-start-game').addEventListener('click', confirmName);
    document.getElementById('puppy-name-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmName();
    });

    // Shop tabs
    document.querySelectorAll('.shop-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        window.soundEngine.playClick();
        currentShopTab = tab.dataset.tab;
        document.querySelectorAll('.shop-tab').forEach((t) => t.classList.toggle('active', t === tab));
        renderShop();
      });
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('.close-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.soundEngine.playClick();
        document.getElementById(btn.dataset.close).classList.add('hidden');
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop && backdrop.id !== 'modal-welcome') {
          backdrop.classList.add('hidden');
        }
      });
    });

    // Reset save
    document.getElementById('btn-reset-save').addEventListener('click', () => {
      if (confirm('Ar tikrai nori pradėti žaidimą iš naujo su nauju šuniuku?')) {
        localStorage.removeItem(SAVE_KEY);
        state = createDefaultState();
        document.getElementById('modal-facts').classList.add('hidden');
        document.getElementById('welcome-title').textContent = 'Sveikas! Susipažink su savo Vokiečių Aviganiu!';
        document.getElementById('btn-start-game').textContent = 'Pradėti žaisti! 🐾';
        document.getElementById('puppy-name-input').value = 'Pučkis';
        document.getElementById('modal-welcome').classList.remove('hidden');
        switchRoom('home');
        updateHUD();
      }
    });

    window.addEventListener('resize', resizeCanvas);
  }

  // Boot up!
  bindUI();
  resizeCanvas();
  dog.x = dog.targetX = state.isSleeping ? W * 0.24 : W * 0.5;
  dog.y = H * 0.76;
  updateHUD();
  renderRoomUI();

  if (!state.initialized) {
    document.getElementById('modal-welcome').classList.remove('hidden');
  } else {
    say(`Au! Sugrįžai! ${state.name} labai tavęs pasiilgo! ❤️`, 3200);
  }

  requestAnimationFrame(loop);
})();
