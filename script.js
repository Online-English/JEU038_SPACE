// =========================================================================
// --- BASE DE DONNÉES SPATIALE (140 Mots de l'Espace sur 7 Niveaux) ---
// =========================================================================
const spaceData = [
    // NIVEAU 1 : Notre Système Solaire (20 mots)
    { en: "Sun", fr: "Soleil", emoji: "☀️", level: 1 },
    { en: "Moon", fr: "Lune", emoji: "🌙", level: 1 },
    { en: "Earth", fr: "Terre", emoji: "🌍", level: 1 },
    { en: "Planet", fr: "Planète", emoji: "🪐", level: 1 },
    { en: "Star", fr: "Étoile", emoji: "⭐", level: 1 },
    { en: "Mars", fr: "Mars", emoji: "🔴", level: 1 },
    { en: "Jupiter", fr: "Jupiter", emoji: "🤎", level: 1 },
    { en: "Saturn", fr: "Saturne", emoji: "🪐", level: 1 },
    { en: "Mercury", fr: "Mercure", emoji: "🟤", level: 1 },
    { en: "Venus", fr: "Vénus", emoji: "🟠", level: 1 },
    { en: "Neptune", fr: "Neptune", emoji: "🔵", level: 1 },
    { en: "Uranus", fr: "Uranus", emoji: "💎", level: 1 },
    { en: "Pluto", fr: "Pluton", emoji: "🌑", level: 1 },
    { en: "Orbit", fr: "Orbite", emoji: "🔄", level: 1 },
    { en: "Axis", fr: "Axe de rotation", emoji: "📍", level: 1 },
    { en: "Gravity", fr: "Gravité", emoji: "🍏", level: 1 },
    { en: "Sky", fr: "Ciel", emoji: "🌌", level: 1 },
    { en: "Night", fr: "Nuit", emoji: "🌃", level: 1 },
    { en: "Day", fr: "Jour", emoji: "☀️", level: 1 },
    { en: "Eclipse", fr: "Éclipse", emoji: "🌑", level: 1 },

    // NIVEAU 2 : Objets Célestes & Phénomènes (20 mots)
    { en: "Asteroid", fr: "Astéroïde", emoji: "🪨", level: 2 },
    { en: "Comet", fr: "Comète", emoji: "☄️", level: 2 },
    { en: "Meteor", fr: "Météore / Étoile filante", emoji: "✨", level: 2 },
    { en: "Meteorite", fr: "Météorite", emoji: "🪨", level: 2 },
    { en: "Galaxy", fr: "Galaxie", emoji: "🌌", level: 2 },
    { en: "Milky Way", fr: "Voie Lactée", emoji: "🌌", level: 2 },
    { en: "Nebula", fr: "Nébuleuse", emoji: "☁️", level: 2 },
    { en: "Black hole", fr: "Trou noir", emoji: "🕳️", level: 2 },
    { en: "Supernova", fr: "Supernova", emoji: "💥", level: 2 },
    { en: "Constellation", fr: "Constellation", emoji: "✨", level: 2 },
    { en: "Universe", fr: "Univers", emoji: "🌍", level: 2 },
    { en: "Deep space", fr: "Espace profond", emoji: "🌌", level: 2 },
    { en: "Cosmic dust", fr: "Poussière cosmique", emoji: "🌫️", level: 2 },
    { en: "Gas", fr: "Gaz intersidérial", emoji: "💨", level: 2 },
    { en: "Light-year", fr: "Année-lumière", emoji: "⏱️", level: 2 },
    { en: "Wormhole", fr: "Trou de ver", emoji: "🔗", level: 2 },
    { en: "Satellite moon", fr: "Satellite naturel", emoji: "🌙", level: 2 },
    { en: "Moonscape", fr: "Paysage lunaire", emoji: "⛰️", level: 2 },
    { en: "Solar flare", fr: "Éruption solaire", emoji: "🔥", level: 2 },
    { en: "Radiation", fr: "Rayonnement / Radiation", emoji: "☢️", level: 2 },

    // NIVEAU 3 : Vaisseaux & Technologie Spatiale (20 mots)
    { en: "Rocket", fr: "Fusée", emoji: "🚀", level: 3 },
    { en: "Spaceship", fr: "Vaisseau spatial", emoji: "🛸", level: 3 },
    { en: "Shuttle", fr: "Navette spatiale", emoji: "✈️", level: 3 },
    { en: "Satellite tech", fr: "Satellite artificiel", emoji: "🛰️", level: 3 },
    { en: "Rover", fr: "Astro-mobile / Rover", emoji: "🚜", level: 3 },
    { en: "Probe", fr: "Sonde spatiale", emoji: "🚀", level: 3 },
    { en: "Telescope", fr: "Télescope", emoji: "🔭", level: 3 },
    { en: "Launchpad", fr: "Pas de tir / Rampe de lancement", emoji: "🏗️", level: 3 },
    { en: "Booster", fr: "Propulseur d'appoint / Booster", emoji: "💥", level: 3 },
    { en: "Fuel", fr: "Propergol / Carburant", emoji: "⛽", level: 3 },
    { en: "Capsule", fr: "Capsule spatiale", emoji: "📦", level: 3 },
    { en: "Cockpit", fr: "Cockpit / Cabine de pilotage", emoji: "🎛️", level: 3 },
    { en: "Radar", fr: "Radar de suivi", emoji: "📡", level: 3 },
    { en: "Antenna", fr: "Antenne de communication", emoji: "📡", level: 3 },
    { en: "Solar panel", fr: "Panneau solaire", emoji: "🔲", level: 3 },
    { en: "Module", fr: "Module spatial", emoji: "🧱", level: 3 },
    { en: "Engine", fr: "Moteur-fusée", emoji: "⚙️", level: 3 },
    { en: "Thruster", fr: "Moteur de manœuvre / Vernier", emoji: "🌀", level: 3 },
    { en: "Landing gear", fr: "Train d'atterrissage / Pieds", emoji: "🦿", level: 3 },
    { en: "Laser", fr: "Télémètre laser", emoji: "✨", level: 3 },

    // NIVEAU 4 : Équipement & Vie de l'Astronaute (20 mots)
    { en: "Astronaut", fr: "Astronaute", emoji: "👩‍🚀", level: 4 },
    { en: "Cosmonaut", fr: "Cosmonaute", emoji: "👨‍🚀", level: 4 },
    { en: "Spacesuit", fr: "Scaphandre / Combinaison", emoji: "🧑‍🚀", level: 4 },
    { en: "Helmet", fr: "Casque de scaphandre", emoji: "🪖", level: 4 },
    { en: "Oxygen", fr: "Oxygène", emoji: "💨", level: 4 },
    { en: "Visor", fr: "Visière de protection", emoji: "👓", level: 4 },
    { en: "Zero gravity", fr: "Apesanteur / Gravité zéro", emoji: "🧘", level: 4 },
    { en: "Airlock", fr: "Sas de décompression", emoji: "🚪", level: 4 },
    { en: "Cabin room", fr: "Habitacle / Cabine", emoji: "🛏️", level: 4 },
    { en: "Mission", fr: "Mission spatiale", emoji: "📋", level: 4 },
    { en: "Crew", fr: "Équipage", emoji: "👥", level: 4 },
    { en: "Commander", fr: "Commandant de bord", emoji: "👑", level: 4 },
    { en: "Training", fr: "Entraînement en centrifugeuse", emoji: "📋", level: 4 },
    { en: "Base camp", fr: "Base d'entraînement", emoji: "🏠", level: 4 },
    { en: "Space station", fr: "Station spatiale (ISS)", emoji: "🛰️", level: 4 },
    { en: "Food pouch", fr: "Ration lyophilisée", emoji: "🍱", level: 4 },
    { en: "Tether", fr: "Longe de sécurité", emoji: "🪢", level: 4 },
    { en: "Microgravity", fr: "Microgravité", emoji: "⚖️", level: 4 },
    { en: "Flight suit", fr: "Combinaison de vol", emoji: "👕", level: 4 },
    { en: "Spacewalk", fr: "Sortie extra-véhiculaire", emoji: "🧑‍🚀", level: 4 },

    // NIVEAU 5 : Exploration & Colonisation Spatiale (20 mots)
    { en: "Launch", fr: "Lancement / Décollage", emoji: "🎚️", level: 5 },
    { en: "Landing", fr: "Atterrissage / Alunissage", emoji: "🛬", level: 5 },
    { en: "Takeoff", fr: "Mise à feu / Décollage", emoji: "🛫", level: 5 },
    { en: "Landing site", fr: "Site d'atterrissage", emoji: "🎯", level: 5 },
    { en: "Base dome", fr: "Dôme géodésique / Base", emoji: "🏚️", level: 5 },
    { en: "Colony", fr: "Colonie martienne", emoji: "🧱", level: 5 },
    { en: "Pioneer", fr: "Pionnier de l'espace", emoji: "🧑‍🚀", level: 5 },
    { en: "Horizon", fr: "Horizon des événements", emoji: "🌅", level: 5 },
    { en: "Discovery", fr: "Découverte scientifique", emoji: "✨", level: 5 },
    { en: "Exploration", fr: "Exploration spatiale", emoji: "🚀", level: 5 },
    { en: "Alien", fr: "Extraterrestre", emoji: "👽", level: 5 },
    { en: "Extraterrestrial", fr: "Vie extraterrestre", emoji: "🛸", level: 5 },
    { en: "Atmosphere", fr: "Atmosphère planétaire", emoji: "🌾", level: 5 },
    { en: "Crater", fr: "Cratère d'impact", emoji: "🕳️", level: 5 },
    { en: "Surface", fr: "Surface arable / Sol", emoji: "🟫", level: 5 },
    { en: "Exploration gear", fr: "Matériel d'exogéologie", emoji: "🧰", level: 5 },
    { en: "Sample", fr: "Échantillon de roche / Carotte", emoji: "🧪", level: 5 },
    { en: "Orbit insertion", fr: "Insertion orbitale", emoji: "🔄", level: 5 },
    { en: "Flyby", fr: "Survol planétaire", emoji: "🛰️", level: 5 },
    { en: "Splashdown", fr: "Amerrissage (Capsule)", emoji: "🌊", level: 5 },

    // NIVEAU 6 : Astronomie & Physique Cosmique (20 mots)
    { en: "Velocity", fr: "Vitesse / Vélocité orbitale", emoji: "📊", level: 6 },
    { en: "Trajectory", fr: "Trajectoire de vol", emoji: "🛣️", level: 6 },
    { en: "Coordinate", fr: "Coordonnée céleste", emoji: "🔢", level: 6 },
    { en: "Spectrum", fr: "Spectre lumineux", emoji: "🌈", level: 6 },
    { en: "Ray", fr: "Rayon cosmique", emoji: "➖", level: 6 },
    { en: "Speed of light", fr: "Vitesse de la lumière", emoji: "⚡", level: 6 },
    { en: "Mass", fr: "Masse stellaire", emoji: "⚖️", level: 6 },
    { en: "Matter", fr: "Matière baryonique", emoji: "🧱", level: 6 },
    { en: "Dark matter", fr: "Matière noire", emoji: "🌑", level: 6 },
    { en: "Vacuum", fr: "Vide spatial", emoji: "🕳️", level: 6 },
    { en: "Pressure", fr: "Pression barométrique", emoji: "📊", level: 6 },
    { en: "Distance", fr: "Distance astronomique", emoji: "📏", level: 6 },
    { en: "Sensor", fr: "Capteur de télémétrie", emoji: "👁️", level: 6 },
    { en: "Alignment", fr: "Alignement planétaire", emoji: "🔗", level: 6 },
    { en: "Calculation", fr: "Calcul d'éphémérides", emoji: "🔢", level: 6 },
    { en: "Telescope lens", fr: "Miroir / Lentille", emoji: "🔍", level: 6 },
    { en: "Astrophysics", fr: "Astrophysique", emoji: "🔬", level: 6 },
    { en: "Light spectrum", fr: "Spectrométrie d'émission", emoji: "🌈", level: 6 },
    { en: "Parallax", fr: "Parallaxe", emoji: "📐", level: 6 },
    { en: "Redshift", fr: "Décalage vers le rouge", emoji: "🔴", level: 6 },

    // NIVEAU 7 : Deep Space & Technologies du Futur (20 mots)
    { en: "Space tourism", fr: "Tourisme spatial", emoji: "🎟️", level: 7 },
    { en: "Hyperspace", fr: "Hyper-espace", emoji: "🚀", level: 7 },
    { en: "Warp drive", fr: "Propulsion supraluminique", emoji: "⚡", level: 7 },
    { en: "Terraform", fr: "Terraformation / Terraformer", emoji: "🌱", level: 7 },
    { en: "Multiverse", fr: "Multivers", emoji: "🌐", level: 7 },
    { en: "Singularity", fr: "Singularité gravitationnelle", emoji: "🕳️", level: 7 },
    { en: "Star map", fr: "Carte stellaire / Constellations", emoji: "🗺️", level: 7 },
    { en: "Bridge", fr: "Passerelle de commandement", emoji: "🎛️", level: 7 },
    { en: "Exoplanet", fr: "Exoplanète", emoji: "🪐", level: 7 },
    { en: "Deep space net", fr: "Réseau de l'espace profond", emoji: "📡", level: 7 },
    { en: "Space agency", fr: "Agence spatiale (NASA/ESA)", emoji: "💼", level: 7 },
    { en: "Academy", fr: "Académie des astronautes", emoji: "🏫", level: 7 },
    { en: "Starship", fr: "Vaisseau amiral / Starship", emoji: "🚀", level: 7 },
    { en: "Mothership", fr: "Vaisseau mère", emoji: "🛸", level: 7 },
    { en: "Core fusion", fr: "Fusion du cœur de propulsion", emoji: "🔥", level: 7 },
    { en: "Warp speed", fr: "Facteur de distorsion", emoji: "📈", level: 7 },
    { en: "Light speed", fr: "Vitesse supraluminique", emoji: "💯", level: 7 },
    { en: "Cryosleep", fr: "Biostase / Cryogénisation", emoji: "🛌", level: 7 },
    { en: " Dyson sphere", fr: "Sphère de Dyson", emoji: "🪐", level: 7 },
    { en: "Exobiology", fr: "Exobiologie", emoji: "🔬", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE FLIGHT ---
const badgesDatabase = [
    { id: "first_perfect", title: "Plan de Vol Pur ! 🎯", desc: "Un perfect de 10/10 en contrôle des visas. Zéro turbulence.", icon: "🛂", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Globe-Trotteur Suprême ! 🔥", desc: "Série mythique de 15 escales décodées sans erreur d'aiguillage.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Transit Overclocké 🕒", desc: "20 vecteurs de soute sécurisés sous haute contrainte chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,229,255,0.4)]" },
    { id: "polyglotte", title: "Pilote Interstellaire 🦾", desc: "Tu as ouvert l'accès aux capsules de niveau 7 du Tech-Tree.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = spaceData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_space', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE INJECTÉ : GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-shuttle-space text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-shuttle-space text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF00AA', '#00E5FF', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES FAUTES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_space', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_space', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE GRADES CYBER ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Cadet de l'Espace 🗺️";
    if (pLevel >= 3) title = "Pilote de Navette Urbaine 🚌";
    if (pLevel >= 6) title = "Navigateur de la Flotte Spatiale 🛰️";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Commandant de Station Orbitale 🚀";
    if (pLevel >= 12) title = "Explorateur de Galaxie 🪐";
    if (pLevel >= 15) title = "Maître de l'Univers G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer l'annulation complète de ton plan de vol et le wipe de tes segments d'apprentissage ?")) {
        const keysToRemove = ['oe_total_points_space', 'oe_high_quiz_space', 'oe_high_speak_space', 'oe_high_timeattack_space', 'oe_max_streak_space', 'oe_fav_space', 'oe_error_history_space', 'oe_unlocked_badges_space'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Carnet de transit réinitialisé ! Reconfiguration immédiate.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_space', totalPoints);
    localStorage.setItem('oe_high_quiz_space', highScores.quiz);
    localStorage.setItem('oe_high_speak_space', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_space', highScores.timeattack);
    localStorage.setItem('oe_max_streak_space', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_space')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_space')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_space')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_space')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_space')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_space')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_space')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_space')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}