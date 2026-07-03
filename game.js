// ゲーム全体の状態管理
const gameState = {
    currentQuestion: 0,
    score: 0,
    totalQuestions: 12,
    answered: false,
    gameTime: 0,
    gameStartTime: null
};

// 問題データベース
const questions = [
    {
        id: 1,
        type: 'choice', // 選択問題
        era: '縄文時代',
        question: '縄文時代の人々が使用していた主な食料獲得方法は次のうちどれか？',
        choices: [
            '米の栽培',
            '狩猟・漁撈・採集',
            '畜牧と農業',
            '塩田での塩生産'
        ],
        correct: 1,
        explanation: '縄文時代は狩猟・漁撈・採集によって食料を得ていました。',
        chatLines: [
            { speaker: 'satoshi', text: '縄文時代の人たちは何で食べ物を集めていたんだろう？' },
            { speaker: 'saori', text: '農業ではなく、自然から得ていたはずだよ。' }
        ]
    },
    {
        id: 2,
        type: 'sort', // 並べ替え問題
        era: '縄文〜古墳時代',
        question: '次の時代を古い順に並べ替えよ',
        items: ['古墳時代', '弥生時代', '縄文時代'],
        correct: [2, 1, 0], // インデックス順
        explanation: '縄文時代 → 弥生時代 → 古墳時代の順です。',
        chatLines: [
            { speaker: 'saori', text: '時代の順番って難しいね。' },
            { speaker: 'satoshi', text: '一番古いのはどれだろう？' }
        ]
    },
    {
        id: 3,
        type: 'choice',
        era: '弥生時代',
        question: '弥生時代に日本にもたらされた主な技術は次のうちどれか？',
        choices: [
            '青銅器と鉄器',
            'コンピュータ技術',
            '火薬と銃',
            '蒸気機関'
        ],
        correct: 0,
        explanation: '弥生時代には朝鮮半島経由で青銅器と鉄器の技術が伝わりました。',
        chatLines: [
            { speaker: 'satoshi', text: '弥生時代に何か新しい技術が伝わったんだ。' },
            { speaker: 'saori', text: '大陸からの影響があったんだね。' }
        ]
    },
    {
        id: 4,
        type: 'choice',
        era: '弥生時代',
        question: '弥生時代の日本の政治体制について最も正しい説明は？',
        choices: [
            '天皇が全国統一した統一国家',
            '小規模な国々（クニ）が分立していた',
            '秦の皇帝が日本を統治していた',
            '貴族による民主的な政治'
        ],
        correct: 1,
        explanation: '弥生時代は複数の小さな国（クニ）が分立していた時代です。',
        chatLines: [
            { speaker: 'saori', text: '弥生時代は統一されていなかったのかな？' },
            { speaker: 'satoshi', text: 'いくつもの国に分かれていたんだ。' }
        ]
    },
    {
        id: 5,
        type: 'matching', // マッチング問題
        era: '弥生時代',
        question: '左と右を正しく結びつけよ',
        left: [
            '邪馬台国',
            '卑弥呼',
            '金印'
        ],
        right: [
            '漢の皇帝から送られた印',
            '邪馬台国の女王',
            '弥生時代最大級の国'
        ],
        correct: [2, 1, 0], // leftの各要素がrightのどのインデックスと対応するか
        explanation: '邪馬台国は弥生時代最大級の国で、卑弥呼が女王でした。金印は漢からの使者が届けました。',
        chatLines: [
            { speaker: 'satoshi', text: '邪馬台国って何ですか？' },
            { speaker: 'saori', text: '歴史の謎だね。卑弥呼って誰だろう？' }
        ]
    },
    {
        id: 6,
        type: 'choice',
        era: '古墳時代',
        question: '古墳時代の特徴として最も適切なものは？',
        choices: [
            '大型の前方後円墳が多く造られた',
            '稲作技術がまだ導入されていない',
            '大陸との交易が完全に途絶えた',
            '文字による記録が禁止されていた'
        ],
        correct: 0,
        explanation: '古墳時代は前方後円墳などの大型の古墳が造られた時代の特徴です。',
        chatLines: [
            { speaker: 'saori', text: '古墳って何ですか？' },
            { speaker: 'satoshi', text: '大きな墓みたいだね。' }
        ]
    },
    {
        id: 7,
        type: 'choice',
        era: '古墳時代',
        question: '古墳を造った主な目的は？',
        choices: [
            '生活の拠点として',
            '権力者の埋葬',
            '穀物の保管倉庫',
            '防御用の城塞'
        ],
        correct: 1,
        explanation: '古墳は王や有力な貴族など権力者の埋葬を目的として造られました。',
        chatLines: [
            { speaker: 'satoshi', text: 'なぜそんなに大きな墓を？' },
            { speaker: 'saori', text: 'すごい権力者だったんだ。' }
        ]
    },
    {
        id: 8,
        type: 'sort',
        era: '文化・技術の発展',
        question: '次の技術・文化が伝わった順に並べ替えよ',
        items: ['儒教思想', '古墳文化', '水稲稲作'],
        correct: [2, 1, 0],
        explanation: '水稲稲作 → 古墳文化 → 儒教思想の順で伝わりました。',
        chatLines: [
            { speaker: 'saori', text: '技術が段階的に伝わったんだ。' },
            { speaker: 'satoshi', text: '順番が大事だ。' }
        ]
    },
    {
        id: 9,
        type: 'choice',
        era: '古墳時代',
        question: '古墳時代に大和地方で成長した勢力は？',
        choices: [
            'この時代には大和勢力は存在しなかった',
            '大和王権',
            '周辺国が支配していた',
            '朝鮮半島の勢力'
        ],
        correct: 1,
        explanation: '古墳時代には大和王権が次第に勢力を拡大していきました。',
        chatLines: [
            { speaker: 'satoshi', text: '大和王権？誰ですか？' },
            { speaker: 'saori', text: '日本の重要な勢力だったんだ。' }
        ]
    },
    {
        id: 10,
        type: 'choice',
        era: '古墳時代',
        question: '古墳時代の朝鮮半島との関係について最も適切なものは？',
        choices: [
            '朝鮮半島とは全く交流がなかった',
            '大和王権が朝鮮半島の南部を支配していた',
            '朝鮮半島から多くの文化・技術が伝わった',
            '朝鮮半島が日本を完全に支配していた'
        ],
        correct: 2,
        explanation: '古墳時代には朝鮮半島から馬具、陶磁器、思想など多くの文化が伝わりました。',
        chatLines: [
            { speaker: 'saori', text: '外国との交流があったんだ。' },
            { speaker: 'satoshi', text: 'いろんなものが伝わったんですね。' }
        ]
    },
    {
        id: 11,
        type: 'matching',
        era: '古墳時代の遺物',
        question: '遺物とその説明を正しく結びつけよ',
        left: [
            '埴輪',
            '須恵器',
            '鏡'
        ],
        right: [
            '古墳の周りに置かれた土製品',
            '朝鮮半島からもたらされた高級陶器',
            '権力の象徴として珍重された'
        ],
        correct: [0, 1, 2],
        explanation: '埴輪は古墳装飾用、須恵器は新技術、鏡は権力を表すもの。',
        chatLines: [
            { speaker: 'satoshi', text: '古い遺物がいっぱいあるんだ。' },
            { speaker: 'saori', text: 'それぞれ違う意味があるんだ。' }
        ]
    },
    {
        id: 12,
        type: 'choice',
        era: '古墳時代',
        question: '古墳時代が終わり次の時代へ移る主な理由は？',
        choices: [
            '古墳が全て倒壊した',
            '全国統一による政治体制の変化',
            '火山の大噴火',
            '外国との戦争'
        ],
        correct: 1,
        explanation: '古墳時代から飛鳥時代への移行は、政治体制が大きく変わったためです。',
        chatLines: [
            { speaker: 'saori', text: 'やっと現代に戻れそうだ。' },
            { speaker: 'satoshi', text: '古墳時代の謎が解けたね！' }
        ]
    }
];

// ゲーム初期化
function initGame() {
    gameState.gameStartTime = Date.now();
    loadQuestion(0);
    playSound('bgm-start');
}

// 質問を読み込み
function loadQuestion(index) {
    if (index >= gameState.totalQuestions) {
        endGame();
        return;
    }

    gameState.currentQuestion = index;
    gameState.answered = false;
    const question = questions[index];

    // UI更新
    updateProgress();
    updateSceneInfo(question.era);
    displayQuestion(question);
    clearAnswerUI();
    addChatMessages(question.chatLines);
}

// 進捗表示を更新
function updateProgress() {
    const progress = ((gameState.currentQuestion) / gameState.totalQuestions) * 100;
    document.querySelector('.progress-fill').style.width = progress + '%';
    document.getElementById('questionCounter').textContent = 
        `問題 ${gameState.currentQuestion + 1}/${gameState.totalQuestions}`;
}

// シーン情報を更新
function updateSceneInfo(era) {
    document.getElementById('sceneTitle').textContent = `${era}の謎`;
    document.getElementById('storyText').textContent = 
        `歴史の謎を解いて、${era}を突破しよう！`;
}

// 問題を表示
function displayQuestion(question) {
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('questionType').textContent = 
        question.type === 'choice' ? '選択問題' : 
        question.type === 'sort' ? '並べ替え問題' : 'マッチング問題';

    // 前の問題タイプを隐す
    document.getElementById('answersMultiple').style.display = 'none';
    document.getElementById('answersSort').style.display = 'none';
    document.getElementById('answersMatching').style.display = 'none';

    if (question.type === 'choice') {
        displayChoiceQuestion(question);
    } else if (question.type === 'sort') {
        displaySortQuestion(question);
    } else if (question.type === 'matching') {
        displayMatchingQuestion(question);
    }
}

// 選択問題を表示
function displayChoiceQuestion(question) {
    const answersDiv = document.getElementById('answersMultiple');
    answersDiv.style.display = 'flex';
    
    const buttons = answersDiv.querySelectorAll('.choice-btn');
    buttons.forEach((btn, index) => {
        btn.textContent = ['A. ', 'B. ', 'C. ', 'D. '][index] + question.choices[index];
        btn.onclick = () => checkAnswer(index);
        btn.classList.remove('selected', 'correct', 'incorrect');
    });
}

// 並べ替え問題を表示
function displaySortQuestion(question) {
    const answersDiv = document.getElementById('answersSort');
    answersDiv.style.display = 'flex';
    
    const sortItems = document.getElementById('sortItems');
    sortItems.innerHTML = '';
    
    // ランダムにシャッフル
    const shuffled = [...question.items].sort(() => Math.random() - 0.5);
    shuffled.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'sort-item';
        div.draggable = true;
        div.textContent = item;
        div.dataset.originalIndex = question.items.indexOf(item);
        
        div.addEventListener('dragstart', handleDragStart);
        div.addEventListener('dragend', handleDragEnd);
        div.addEventListener('dragover', handleDragOver);
        div.addEventListener('drop', handleDrop);
        
        sortItems.appendChild(div);
    });

    document.getElementById('sortResult').innerHTML = '';
    document.getElementById('submitSortBtn').onclick = () => checkSortAnswer(question);
}

// マッチング問題を表示
function displayMatchingQuestion(question) {
    const answersDiv = document.getElementById('answersMatching');
    answersDiv.style.display = 'grid';
    
    const leftDiv = document.getElementById('matchingLeft');
    const rightDiv = document.getElementById('matchingRight');
    
    leftDiv.innerHTML = '';
    rightDiv.innerHTML = '';
    
    question.left.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'matching-item';
        div.textContent = item;
        div.dataset.leftIndex = index;
        div.onclick = () => selectMatchingItem('left', index);
        leftDiv.appendChild(div);
    });
    
    question.right.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'matching-item';
        div.textContent = item;
        div.dataset.rightIndex = index;
        div.onclick = () => selectMatchingItem('right', index);
        rightDiv.appendChild(div);
    });

    document.getElementById('submitMatchingBtn').onclick = () => checkMatchingAnswer(question);
}

// 回答チェック（選択問題）
function checkAnswer(selectedIndex) {
    if (gameState.answered) return;
    gameState.answered = true;

    const question = questions[gameState.currentQuestion];
    const buttons = document.querySelectorAll('.choice-btn');
    
    if (selectedIndex === question.correct) {
        gameState.score++;
        buttons[selectedIndex].classList.add('correct');
        showCorrectEffect();
        playSound('correct');
        addChatMessage('system', '✓ 正解！');
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
        showIncorrectEffect();
        playSound('incorrect');
        addChatMessage('system', '✗ 不正解');
    }

    addChatMessage('system', question.explanation);
    setTimeout(() => loadQuestion(gameState.currentQuestion + 1), 3000);
}

// 回答チェック（並べ替え問題）
function checkSortAnswer(question) {
    if (gameState.answered) return;
    gameState.answered = true;

    const sortItems = Array.from(document.querySelectorAll('.sort-result-item'));
    const userAnswer = sortItems.map(item => parseInt(item.dataset.index));
    
    const isCorrect = JSON.stringify(userAnswer) === JSON.stringify(question.correct);
    
    if (isCorrect) {
        gameState.score++;
        showCorrectEffect();
        playSound('correct');
        addChatMessage('system', '✓ 正解！');
    } else {
        showIncorrectEffect();
        playSound('incorrect');
        addChatMessage('system', '✗ 不正解');
    }

    addChatMessage('system', question.explanation);
    setTimeout(() => loadQuestion(gameState.currentQuestion + 1), 3000);
}

// 回答チェック（マッチング問題）
function checkMatchingAnswer(question) {
    if (gameState.answered) return;
    gameState.answered = true;

    const selectedPairs = Array.from(document.querySelectorAll('.matching-item.selected'));
    const userAnswer = selectedPairs.map(item => {
        if (item.dataset.leftIndex !== undefined) {
            return parseInt(item.dataset.leftIndex);
        }
        return parseInt(item.dataset.rightIndex);
    });

    const isCorrect = JSON.stringify(userAnswer.sort((a, b) => a - b)) === 
                     JSON.stringify(question.correct.sort((a, b) => a - b));
    
    if (isCorrect) {
        gameState.score++;
        showCorrectEffect();
        playSound('correct');
        addChatMessage('system', '✓ 正解！');
    } else {
        showIncorrectEffect();
        playSound('incorrect');
        addChatMessage('system', '✗ 不正解');
    }

    addChatMessage('system', question.explanation);
    setTimeout(() => loadQuestion(gameState.currentQuestion + 1), 3000);
}

// ドラッグ&ドロップ処理
let draggedElement = null;

function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    // ドラッグ中の要素を結果エリアに追加する処理
}

// マッチング選択処理
let selectedMatching = { left: null, right: null };

function selectMatchingItem(side, index) {
    const items = document.querySelectorAll(`.matching-${side} .matching-item`);
    const item = items[index];
    
    if (item.classList.contains('selected')) {
        item.classList.remove('selected');
        selectedMatching[side] = null;
    } else {
        items.forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
        selectedMatching[side] = index;
    }
}

// UI クリア
function clearAnswerUI() {
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.classList.remove('selected', 'correct', 'incorrect');
    });
}

// チャットにメッセージを追加
function addChatMessages(lines) {
    lines.forEach((line, index) => {
        setTimeout(() => {
            addChatMessage(line.speaker, line.text);
        }, index * 300);
    });
}

function addChatMessage(speaker, text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${speaker}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// エフェクト表示
function showCorrectEffect() {
    const overlay = document.getElementById('correctOverlay');
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1500);
}

function showIncorrectEffect() {
    const overlay = document.getElementById('incorrectOverlay');
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1500);
}

// ゲーム終了
function endGame() {
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('gameOverOverlay').style.display = 'flex';
    playSound('gameover');
    addChatMessage('system', `ゲーム終了！スコア: ${gameState.score}/12`);
}

// 音声再生（実装例）
function playSound(soundName) {
    // BGM・SE の実装
    // 実際の音声ファイルが必要
    console.log(`Sound: ${soundName}`);
}

// ゲーム開始
window.addEventListener('DOMContentLoaded', initGame);
