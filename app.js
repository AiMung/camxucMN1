const state = {
    currentLanguage: 'vi',
    currentTheme: 'default',
    currentUser: 'Player',
    gameRunning: false,
    gamePaused: false,
    score: 0,
    gameTime: 60,
    questionTime: 5000,
    lastQuestionTime: Date.now(),
    currentEmotion: null,
    isScored: false,
    timerInterval: null,
    countdownInterval: null,
    currentGameMode: 'classic',
    currentGameDuration: 60,
    isSoloMode: false,
    player1Name: 'Player 1',
    player2Name: 'Player 2',
    currentPlayer: 1,
    playerScores: [0, 0],
    isMuted: false,
    settings: {
        bgVolume: 0.5,
        sfxVolume: 1.0,
        difficulty: 'normal',
        emotionTime: 5,
        voiceGuide: true,
        confetti: true
    },
    voices: []
};

const translations = {
    vi: {
        menuTitle:'Chọn Chế Độ Chơi',
        leaderboard:'Bảng Xếp Hạng',
        settings:'Cài Đặt',
        help:'Hướng Dẫn',
        classicMode:'Cổ Điển',
        classicModeDescription:'60 giây tự do khám phá',
        challengeMode:'Thi Đấu',
        challengeModeDescription:'Thử thách 10 biểu cảm',
        soloMode:'Solo (2 người)',
        soloModeDescription:'2 người chơi luân phiên',
        speedMode:'Tốc Độ',
        speedModeDescription:'30 giây phản xạ nhanh',
        kidsMode:'Thiếu Nhi',
        kidsModeDescription:'45 giây vui nhộn',
        randomMode:'Ngẫu Nhiên',
        randomModeDescription:'Bất ngờ trong 50 giây',
        start:'Bắt Đầu',
        goBack:'Quay Lại',
        scoreLabel:'Điểm Số',
        timerLabel:'Thời Gian',
        mainMenu:'Menu Chính',
        pause:'Tạm Dừng',
        resume:'Tiếp Tục',
        restart:'Chơi Lại',
        exit:'Thoát',
        loadingAi: 'ĐANG TẢI AI...',
        readyMessage: 'Chuẩn bị tạo biểu cảm nhé! 😜',
        timesUp: 'HẾT GIỜ!',
        hintTitle: 'Gợi ý',
        viName: 'tiếng Việt',
        enName: 'tiếng Anh',
        rankHead: 'Hạng',
        nameHead: 'Tên',
        modeHead: 'Chế Độ',
        scoreHead: 'Điểm',
        dateHead: 'Ngày',
        soloSetupTitle: 'Thiết Lập Solo',
        player1Label: 'Tên Người Chơi 1:',
        player2Label: 'Tên Người Chơi 2:',
        nextTurn: 'Đến Lượt',
        soloResultTitle: 'Kết Quả Trận Đấu',
        bgVolumeLabel: 'Âm Lượng Nhạc Nền',
        sfxVolumeLabel: 'Âm Lượng Âm Thanh Game',
        themeColorLabel: 'Chủ Đề',
        difficultyLabel: 'Độ Khó',
        themeDefault: 'Mặc Định',
        themeKids: 'Thiếu Nhi',
        themeDark: 'Tối',
        themeRainbow: 'Cầu Vồng',
        difficultyEasy: 'Dễ',
        difficultyNormal: 'Bình Thường',
        difficultyHard: 'Khó',
        customBgmLabel: 'Tải Nhạc Nền',
        customSfxWinLabel: 'Nhạc Chiến Thắng',
        customSfxFailLabel: 'Nhạc Thất Bại'
    },
    en: {
        menuTitle:'Select Game Mode',
        leaderboard:'Leaderboard',
        settings:'Settings',
        help:'Instructions',
        classicMode:'Classic',
        classicModeDescription:'60s free exploration',
        challengeMode:'Challenge',
        challengeModeDescription:'10 fixed emotions',
        soloMode:'Solo (2P)',
        soloModeDescription:'2 players alternating',
        speedMode:'Speed',
        speedModeDescription:'30s high speed reflex',
        kidsMode:'Kids',
        kidsModeDescription:'45s fun engagement',
        randomMode:'Random',
        randomModeDescription:'50s of surprises',
        start:'Start',
        goBack:'Back',
        scoreLabel:'Score',
        timerLabel:'Timer',
        mainMenu:'Main Menu',
        pause:'Pause',
        resume:'Resume',
        restart:'Restart',
        exit:'Exit',
        loadingAi: 'LOADING AI...',
        readyMessage: 'Get ready to pose! 😜',
        timesUp: "TIME'S UP!",
        hintTitle: 'Hint',
        viName: 'Vietnamese',
        enName: 'English',
        rankHead: 'Rank',
        nameHead: 'Name',
        modeHead: 'Mode',
        scoreHead: 'Score',
        dateHead: 'Date',
        soloSetupTitle: 'Solo Mode Setup',
        player1Label: 'Player 1 Name:',
        player2Label: 'Player 2 Name:',
        nextTurn: 'Next Turn',
        soloResultTitle: 'Match Results',
        bgVolumeLabel: 'BGM Volume',
        sfxVolumeLabel: 'SFX Volume',
        themeColorLabel: 'Theme',
        difficultyLabel: 'Difficulty',
        themeDefault: 'Default',
        themeKids: 'Kids',
        themeDark: 'Dark',
        themeRainbow: 'Rainbow',
        difficultyEasy: 'Easy',
        difficultyNormal: 'Normal',
        difficultyHard: 'Hard',
        customBgmLabel: 'Upload BGM',
        customSfxWinLabel: 'Win Sound',
        customSfxFailLabel: 'Fail Sound'
    }
};

const emotions = [
    { name:'Happy', emoji:'😄', vi:'Vui Vẻ', tips:{vi:'Mở rộng miệng cười', en:'Show a big smile'} },
    { name:'Surprise', emoji:'😮', vi:'Ngạc Nhiên', tips:{vi:'Mở to mắt và miệng', en:'Open eyes wide and mouth'} },
    { name:'Angry', emoji:'😠', vi:'Tức Giận', tips:{vi:'Nhíu mày, thu miệng lại', en:'Frown and close mouth'} },
    { name:'Silly', emoji:'😜', vi:'Buồn Cười', tips:{vi:'Lè lưỡi và cười', en:'Stick tongue out and smile'} },
    { name:'Sad', emoji:'😢', vi:'Buồn', tips:{vi:'Kéo khóe miệng xuống', en:'Pull down mouth corners'} },
    { name:'Fear', emoji:'😨', vi:'Sợ Hãi', tips:{vi:'Mở to mắt và miệng', en:'Wide eyes and open mouth'} },
    { name:'Neutral', emoji:'😐', vi:'Bình Thường', tips:{vi:'Giữ mặt thẳng im lặng', en:'Keep face straight'} },
    { name:'Disgust', emoji:'🤢', vi:'Ghê Tởm', tips:{vi:'Nhăn mũi và cau mày', en:'Wrinkle nose and frown'} },
    { name:'Love', emoji:'😍', vi:'Yêu Thích', tips:{vi:'Nhắm mắt nhẹ, mỉm cười', en:'Close eyes slightly and smile'} }
];

// Utility: Select Element
const $ = (id) => document.getElementById(id);

// --- TTS Logic (Fixed Accent) ---
const initTTS = () => {
    const synth = window.speechSynthesis;
    const loadVoices = () => {
        state.voices = synth.getVoices();
    };
    if (synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = loadVoices;
    }
    loadVoices();
};

const speak = (text) => {
    if (!state.settings.voiceGuide || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Select voice based on current language
    const langCode = state.currentLanguage === 'vi' ? 'vi-VN' : 'en-US';
    const voice = state.voices.find(v => v.lang === langCode) || 
                  state.voices.find(v => v.lang.startsWith(state.currentLanguage));
    
    if (voice) utterance.voice = voice;
    utterance.lang = langCode;
    utterance.rate = 1.0;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
};

// --- UI Logic ---
const showScreen = (id) => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('show'));
    const screen = $(id);
    if (screen) screen.classList.add('show');
};

const openSettings = () => showScreen('settings-screen');
const closeSettings = () => showScreen('menu-screen');
const openInstructions = () => showScreen('instruction-screen');
const closeInstructions = () => showScreen('menu-screen');

// --- Leaderboard Logic ---
const saveToLeaderboard = (name, mode, score) => {
    let list = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    list.push({
        name: name,
        mode: mode,
        score: score,
        date: new Date().toLocaleDateString(state.currentLanguage === 'vi' ? 'vi-VN' : 'en-US')
    });
    list.sort((a, b) => b.score - a.score);
    localStorage.setItem('leaderboard', JSON.stringify(list.slice(0, 50)));
};

const openLeaderboard = () => {
    const tbody = $('leaderboard-body');
    tbody.innerHTML = '';
    const list = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    list.forEach((entry, idx) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${idx + 1}</td>
            <td>${entry.name}</td>
            <td>${entry.mode}</td>
            <td><strong>${entry.score}</strong></td>
            <td>${entry.date}</td>
        `;
        tbody.appendChild(row);
    });
    showScreen('leaderboard-screen');
};

const closeLeaderboard = () => showScreen('menu-screen');

// --- Audio Controller ---
const toggleMute = () => {
    state.isMuted = !state.isMuted;
    $('mute-btn').textContent = state.isMuted ? '🔇' : '🔊';
    const music = $('bgMusic');
    if (music) {
        music.muted = state.isMuted;
    }
    localStorage.setItem('emotion_master_muted', state.isMuted);
};

const startMenuMusic = () => {
    const music = $('bgMusic');
    if (music && music.paused && !state.gameRunning) {
        music.volume = state.settings.bgVolume;
        music.muted = state.isMuted;
        music.play().catch(() => {
            // Probably still blocked or no source
        });
    }
};

const handleFileUpload = (input, type) => {
    const file = input.files[0];
    if (!file) return;
    
    // Check file size (localStorage limit is ~5MB)
    if (file.size > 4 * 1024 * 1024) {
        alert(state.currentLanguage === 'vi' ? 
            'File quá lớn! Vui lòng chọn file dưới 4MB để đảm bảo lưu trữ.' : 
            'File too large! Please choose a file under 4MB for storage reliability.');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const data = e.target.result;
        try {
            if (type === 'bgmusic') {
                const music = $('bgMusic');
                if (music) {
                    music.src = data;
                    music.play().catch(() => {});
                }
                localStorage.setItem('emotion_custom_bgm', data);
            } else if (type === 'sfxwin') {
                $('correctSound').src = data;
                localStorage.setItem('emotion_custom_win', data);
            } else if (type === 'sfxfail') {
                $('failSound').src = data;
                localStorage.setItem('emotion_custom_fail', data);
            }
            alert(state.currentLanguage === 'vi' ? 'Đã cập nhật âm thanh!' : 'Audio updated!');
        } catch (err) {
            console.error("Storage error:", err);
            alert(state.currentLanguage === 'vi' ? 
                'Không thể lưu file (Bộ nhớ trình duyệt đầy). Vui lòng thử file nhỏ hơn.' : 
                'Cannot save file (Browser storage full). Please try a smaller file.');
        }
    };
    reader.readAsDataURL(file);
};

// --- Settings Persistence ---
const saveSettings = () => {
    localStorage.setItem('emotion_master_settings', JSON.stringify(state.settings));
    localStorage.setItem('emotion_master_lang', state.currentLanguage);
    localStorage.setItem('emotion_master_theme', state.currentTheme);
};

const loadSettings = () => {
    const saved = localStorage.getItem('emotion_master_settings');
    if (saved) {
        state.settings = JSON.parse(saved);
        $('bgVolume').value = state.settings.bgVolume * 100;
        $('bgVolumeVal').textContent = Math.round(state.settings.bgVolume * 100) + '%';
        $('sfxVolume').value = state.settings.sfxVolume * 100;
        $('sfxVolumeVal').textContent = Math.round(state.settings.sfxVolume * 100) + '%';
        $('difficultySelect').value = state.settings.difficulty;
    }
    const savedLang = localStorage.getItem('emotion_master_lang');
    if (savedLang) setLanguage(savedLang);
    const savedTheme = localStorage.getItem('emotion_master_theme');
    if (savedTheme) changeTheme(savedTheme);
    const savedMuted = localStorage.getItem('emotion_master_muted');
    if (savedMuted === 'true') toggleMute();

    const customBgm = localStorage.getItem('emotion_custom_bgm');
    if (customBgm) $('bgMusic').src = customBgm;
    const customWin = localStorage.getItem('emotion_custom_win');
    if (customWin) $('correctSound').src = customWin;
    const customFail = localStorage.getItem('emotion_custom_fail');
    if (customFail) $('failSound').src = customFail;

    // Sync BGM volume
    const music = $('bgMusic');
    if (music) music.volume = state.settings.bgVolume;
};

const updateBgVolume = (val) => {
    state.settings.bgVolume = val / 100;
    $('bgVolumeVal').textContent = val + '%';
    const music = $('bgMusic');
    if (music) music.volume = state.settings.bgVolume;
    saveSettings();
};

const updateSfxVolume = (val) => {
    state.settings.sfxVolume = val / 100;
    $('sfxVolumeVal').textContent = val + '%';
    saveSettings();
};

const changeTheme = (theme) => {
    state.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    $('themeSelect').value = theme;
    saveSettings();
};

const changeDifficulty = (diff) => {
    state.settings.difficulty = diff;
    saveSettings();
};

const setLanguage = (lang) => {
    state.currentLanguage = lang;
    document.querySelectorAll('.btn-lang').forEach(btn => {
        btn.classList.toggle('btn-primary', btn.id === `${lang}-btn`);
    });
    updateTranslations();
    saveSettings();
};

const updateTranslations = () => {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = translations[state.currentLanguage][key] || key;
    });
};

// --- Game Flow Control ---
const runCountdown = (callback) => {
    const overlay = $('countdown-overlay');
    const numEl = $('countdown-number');
    if (!overlay || !numEl) return callback();
    
    overlay.classList.add('show');
    let count = 3;
    numEl.textContent = count;
    speak(count.toString());

    if (state.countdownInterval) clearInterval(state.countdownInterval);
    state.countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            numEl.textContent = count;
            speak(count.toString());
        } else if (count === 0) {
            numEl.textContent = "GO!";
            speak("GO!");
        } else {
            clearInterval(state.countdownInterval);
            state.countdownInterval = null;
            overlay.classList.remove('show');
            callback();
        }
    }, 1000);
};

const startGame = (mode, duration) => {
    state.currentGameMode = mode;
    state.currentGameDuration = duration;
    state.score = 0;
    state.gameTime = duration;
    state.isSoloMode = false; // Always reset when starting a normal mode
    
    runCountdown(() => {
        state.gameRunning = true;
        state.gamePaused = false;
        $('score-val').textContent = '0';
        $('timer-val').textContent = duration;
        
        const playerNameEl = $('game-player-name');
        if (state.isSoloMode) {
            playerNameEl.textContent = state.currentPlayer === 1 ? state.player1Name : state.player2Name;
            playerNameEl.style.display = 'block';
        } else {
            playerNameEl.style.display = 'none';
        }
        
        showScreen('game-container');
        
        // Ensure BGM starts
        const music = $('bgMusic');
        if (music) {
            music.volume = state.settings.bgVolume;
            music.play().catch(e => console.warn("BGM play failed:", e));
        }
        
        nextQuestion();
        startTimer();
    });
};

const nextQuestion = (isTimeout = false) => {
    if (!state.gameRunning || state.gamePaused) return;
    if (isTimeout) {
        speak(state.currentLanguage === 'vi' ? 'Tiếc quá, thử lại nhé!' : 'Next time!');
        playSound('failSound');
    }
    const rand = emotions[Math.floor(Math.random() * emotions.length)];
    state.currentEmotion = rand.name;
    state.isScored = false;
    state.lastQuestionTime = Date.now();
    $('emoji').textContent = rand.emoji;
    $('label').textContent = rand.name.toUpperCase();
    $('emotion-text').textContent = state.currentLanguage === 'vi' ? rand.vi : rand.name;
    
    const hint = rand.tips[state.currentLanguage];
    $('hint-text').textContent = hint;
    
    // Speak both the emotion name and the hint
    const textToSpeak = state.currentLanguage === 'vi' ? 
        `${rand.vi}. ${hint}` : 
        `${rand.name}. ${hint}`;
    speak(textToSpeak);
};

const startTimer = () => {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        if (state.gamePaused) return;
        state.gameTime--;
        $('timer-val').textContent = state.gameTime;
        if (state.gameTime <= 0) {
            clearInterval(state.timerInterval);
            endGame();
        }
    }, 1000);
};

const endGame = () => {
    state.gameRunning = false;
    clearInterval(state.timerInterval);
    
    // Safety check for background music
    const music = $('bgMusic');
    if (music) {
        music.pause();
        music.currentTime = 0;
    }
    
    if (state.isSoloMode) {
        state.playerScores[state.currentPlayer - 1] = state.score;
        playSound('failSound'); // End of turn sound
        
        if (state.currentPlayer === 1) {
            // Show score for Player 1 first
            $('final-score').textContent = state.score;
            $('end-screen').querySelector('h1').textContent = state.player1Name + " - Hết Giờ!";
            showScreen('end-screen');
            
            // Set up next turn button
            const nextBtn = $('end-screen').querySelector('.btn-primary');
            const originalText = nextBtn.innerHTML;
            nextBtn.innerHTML = "🎯 Đến lượt " + state.player2Name;
            const originalOnclick = nextBtn.onclick;
            
            nextBtn.onclick = () => {
                state.currentPlayer = 2;
                nextBtn.innerHTML = originalText;
                nextBtn.onclick = originalOnclick;
                showPlayerTurnScreen();
            };
        } else {
            showSoloResults();
        }
    } else {
        $('final-score').textContent = state.score;
        $('end-screen').querySelector('h1').textContent = translations[state.currentLanguage].timesUp; // Reset title
        saveToLeaderboard(state.currentUser, state.currentGameMode, state.score);
        showScreen('end-screen');
        playSound('failSound');
    }
};

const togglePause = () => {
    state.gamePaused = !state.gamePaused;
    $('pause-btn').textContent = state.gamePaused ? 
        (state.currentLanguage === 'vi' ? 'Tiếp Tục' : 'Resume') : 
        (state.currentLanguage === 'vi' ? 'Tạm Dừng' : 'Pause');
};

const goToMenu = () => {
    state.gameRunning = false;
    if (state.timerInterval) clearInterval(state.timerInterval);
    if (state.countdownInterval) clearInterval(state.countdownInterval);
    
    const music = $('bgMusic');
    if (music) {
        music.pause();
        music.currentTime = 0;
    }
    
    const overlay = $('countdown-overlay');
    if (overlay) overlay.classList.remove('show');
    
    showScreen('menu-screen');
};

const restartGame = () => {
    if (state.isSoloMode) {
        restartSolo();
    } else {
        startGame(state.currentGameMode, state.currentGameDuration);
    }
};

const playSound = (id) => {
    if (state.isMuted) return;
    const audio = $(id);
    if (audio) {
        audio.currentTime = 0;
        audio.volume = state.settings.sfxVolume;
        audio.play().catch(() => {});
    }
};

// --- Solo Mode Logic ---
const openSoloSetup = () => showScreen('solo-setup-screen');
const closeSoloSetup = () => showScreen('menu-screen');

const startSoloGame = () => {
    state.player1Name = $('player1-name').value || 'P1';
    state.player2Name = $('player2-name').value || 'P2';
    state.isSoloMode = true;
    state.currentPlayer = 1;
    state.playerScores = [0, 0];
    showPlayerTurnScreen();
};

const showPlayerTurnScreen = () => {
    $('current-player-display').textContent = state.currentPlayer === 1 ? state.player1Name : state.player2Name;
    showScreen('player-turn-screen');
};

const startCurrentPlayerTurn = () => {
    state.score = 0;
    state.gameTime = 30; // Solo turn 30s
    runCountdown(() => {
        state.gameRunning = true;
        state.gamePaused = false;
        $('score-val').textContent = '0';
        $('timer-val').textContent = 30;
        
        const playerNameEl = $('game-player-name');
        playerNameEl.textContent = state.currentPlayer === 1 ? state.player1Name : state.player2Name;
        playerNameEl.style.display = 'block';
        
        showScreen('game-container');
        const music = $('bgMusic');
        if (music) {
            music.volume = state.settings.bgVolume;
            music.play().catch(() => {});
        }
        nextQuestion();
        startTimer();
    });
};

const showSoloResults = () => {
    $('p1-res-name').textContent = state.player1Name;
    $('p2-res-name').textContent = state.player2Name;
    $('p1-res-score').textContent = state.playerScores[0];
    $('p2-res-score').textContent = state.playerScores[1];
    
    let winnerMsg = '';
    const s1 = state.playerScores[0];
    const s2 = state.playerScores[1];
    
    if (s1 > s2) winnerMsg = `🏆 ${state.player1Name} Wins!`;
    else if (s2 > s1) winnerMsg = `🏆 ${state.player2Name} Wins!`;
    else winnerMsg = "🤝 It's a Tie!";
    
    $('solo-winner-text').textContent = winnerMsg;
    $('player1-card').classList.toggle('winner', s1 >= s2);
    $('player2-card').classList.toggle('winner', s2 >= s1);
    
    saveToLeaderboard(state.player1Name, 'Solo', s1);
    saveToLeaderboard(state.player2Name, 'Solo', s2);
    
    showScreen('solo-result-screen');
    triggerConfetti();
    playSound('correctSound');
};

const restartSolo = () => startSoloGame();

const triggerConfetti = () => {
    if (!state.settings.confetti || typeof confetti !== 'function') return;
    confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 } });
};

// --- Detection Logic ---
const onFaceResults = (results) => {
    if (!state.gameRunning || state.gamePaused || state.isScored) return;
    
    // Progress calculation
    const elapsed = Date.now() - state.lastQuestionTime;
    const progress = Math.max(0, 100 - (elapsed / state.questionTime * 100));
    $('progress-bar').style.width = `${progress}%`;
    
    // Time out check
    if (elapsed >= state.questionTime) {
        nextQuestion(true);
        return;
    }
    
    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        const lm = results.multiFaceLandmarks[0];
        
        // Key Measurements (Normalized)
        const mouthWidth = Math.abs(lm[61].x - lm[291].x);
        const mouthHeight = Math.abs(lm[13].y - lm[14].y);
        const eyeL = Math.abs(lm[159].y - lm[145].y);
        const eyeR = Math.abs(lm[386].y - lm[374].y);
        const avgEye = (eyeL + eyeR) / 2;
        
        // Distances for complex expressions
        const browL = Math.abs(lm[70].y - lm[159].y); // Brow to eye
        const browR = Math.abs(lm[300].y - lm[386].y);
        const avgBrow = (browL + browR) / 2;
        
        const mouthCornerL = lm[61].y;
        const mouthCornerR = lm[291].y;
        const mouthCenter = (lm[13].y + lm[14].y) / 2;
        const mouthCurvature = ((mouthCornerL + mouthCornerR) / 2) - mouthCenter;

        let detected = false;
        const e = state.currentEmotion;

        // Sensitivity Tuning (Lowered thresholds for "easier" gameplay)
        switch (e) {
            case 'Happy':
                // Wide mouth or curved up corners
                if (mouthWidth > 0.13 || mouthCurvature > 0.01) detected = true;
                break;
            case 'Surprise':
                // Open mouth and open eyes
                if (mouthHeight > 0.045 && avgEye > 0.025) detected = true;
                break;
            case 'Silly':
                // Wide open mouth or very wide mouth
                if (mouthHeight > 0.04 || mouthWidth > 0.16) detected = true;
                break;
            case 'Angry':
                // Lowered brows + closed/tight mouth
                if (avgBrow < 0.05 && mouthWidth < 0.12) detected = true;
                break;
            case 'Sad':
                // Drooped corners (curvature) + maybe narrowed eyes
                if (mouthCurvature < -0.005) detected = true;
                break;
            case 'Fear':
                // Open mouth (like surprise) but with eyes very wide
                if (mouthHeight > 0.03 && avgEye > 0.03) detected = true;
                break;
            case 'Disgust':
                // Scrunched face (brows down + mouth narrow)
                if (avgBrow < 0.045 && mouthWidth < 0.1) detected = true;
                break;
            case 'Love':
                // Smiling eyes (narrow) + Smile
                if (avgEye < 0.02 && mouthWidth > 0.12) detected = true;
                break;
            case 'Neutral':
                // No extremes
                if (mouthHeight < 0.02 && mouthWidth < 0.13 && avgBrow > 0.05) detected = true;
                break;
        }

        if (detected) {
            state.isScored = true;
            state.score += 15; // Increased points
            $('score-val').textContent = state.score;
            $('progress-bar').style.background = 'var(--secondary)'; // Feedback color
            
            playSound('correctSound');
            triggerConfetti();
            
            // Brief pause before next
            setTimeout(() => {
                $('progress-bar').style.background = ''; // Reset color
                nextQuestion();
            }, 600);
        }
    }
};

const initAI = () => {
    const videoElement = $('input-video');
    const faceMesh = new FaceMesh({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
    });
    faceMesh.setOptions({ maxNumFaces: 1, refineLandmarks: true, minDetectionConfidence: 0.5, minTrackingConfidence: 0.5 });
    faceMesh.onResults(onFaceResults);
    const camera = new Camera(videoElement, {
        onFrame: async () => { await faceMesh.send({ image: videoElement }); },
        width: 1280, height: 720
    });
    camera.start();
};

// --- Initialization ---
window.addEventListener('DOMContentLoaded', () => {
    initTTS();
    loadSettings();
    updateTranslations();
    initAI();
    
    // Event listeners for static UI
    $('vi-btn').onclick = () => setLanguage('vi');
    $('en-btn').onclick = () => setLanguage('en');
    
    document.querySelectorAll('.card-mode').forEach(card => {
        if (card.dataset.mode) {
            card.onclick = () => startGame(card.dataset.mode, parseInt(card.dataset.time));
        }
    });

    // Start music on first interaction
    const startAudioOnInteraction = () => {
        startMenuMusic();
        window.removeEventListener('click', startAudioOnInteraction);
        window.removeEventListener('keydown', startAudioOnInteraction);
    };
    window.addEventListener('click', startAudioOnInteraction);
    window.addEventListener('keydown', startAudioOnInteraction);
});

// Export functions to global scope
Object.assign(window, {
    openSettings, closeSettings, openInstructions, closeInstructions,
    openLeaderboard, closeLeaderboard, toggleMute, handleFileUpload,
    updateBgVolume, updateSfxVolume, changeTheme, changeDifficulty,
    setLanguage, togglePause, startGame, goToMenu, restartGame,
    openSoloSetup, closeSoloSetup, startSoloGame, startCurrentPlayerTurn, restartSolo
});
