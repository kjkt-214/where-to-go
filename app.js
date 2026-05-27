// ==============================
//  STATE
// ==============================
const state = {
    prefecture: '',
    transport: '',
    energy: 3,
    budget: 0,
    companion: ''
};

// ==============================
//  DESTINATION DATABASE
// ==============================
// Each destination has:
//   transport: array of compatible transport types
//   minEnergy: minimum energy level required (1-5)
//   minBudget / maxBudget: budget range (円)
//   companions: array of companion types
//   regions: 'all' or array of prefecture values
const destinations = [
    // ── FREE / 節約 ──────────────────────────────────────
    {
        icon: '🌸',
        title: '近くの公園・川沿い散歩',
        description: '植物や空、水辺を眺めながらのんびり歩くだけで気分がリセットされます。カメラを持っていくとさらに楽しい。',
        transport: ['walk','bike','car','car-passenger','train'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 0, maxBudget: 99999,
        companions: ['solo','couple','friends','family'],
        regions: 'all',
        costEstimate: '0〜500円',
        timeEstimate: '1〜3時間',
        tips: '混雑もなく、気軽に行けるのが最大のメリット。コンビニでおにぎりとコーヒーを買って持っていくと完璧。'
    },
    {
        icon: '📚',
        title: '図書館でゆっくり読書',
        description: 'お金も体力も使わずに、静かな空間で好きな本に没頭できます。新しい趣味のきっかけになることも。',
        transport: ['walk','bike','train','car','car-passenger'],
        minEnergy: 1, maxEnergy: 3,
        minBudget: 0, maxBudget: 99999,
        companions: ['solo','couple'],
        regions: 'all',
        costEstimate: '無料',
        timeEstimate: '2〜4時間',
        tips: '飲み物は入口で自販機で買っておこう。スマホより本に集中できる唯一の場所かも。'
    },
    {
        icon: '🏯',
        title: '地元の神社・寺・史跡巡り',
        description: '意外と知らない地元の歴史スポット。無料で入れる場所も多く、写真映えもします。',
        transport: ['walk','bike','train','car','car-passenger'],
        minEnergy: 1, maxEnergy: 4,
        minBudget: 0, maxBudget: 99999,
        companions: ['solo','couple','friends','family'],
        regions: 'all',
        costEstimate: '0〜500円',
        timeEstimate: '1〜3時間',
        tips: 'Googleマップで「神社」「史跡」と検索するだけで、知らなかった場所がいくつも見つかる。'
    },

    // ── 〜2000円 ──────────────────────────────────────
    {
        icon: '☕',
        title: 'こだわりカフェ探索',
        description: 'チェーン店ではなく、個人経営のおしゃれなカフェを探してみましょう。雰囲気が最高で、時間がゆったり流れます。',
        transport: ['walk','bike','train','car','car-passenger'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['solo','couple','friends'],
        regions: 'all',
        costEstimate: '700〜1,500円',
        timeEstimate: '1〜2時間',
        tips: 'インスタで「地名 カフェ」で検索すると穴場が見つかりやすい。読書や日記を書くのにも最高。'
    },
    {
        icon: '🍜',
        title: 'ラーメン・地元グルメ巡り',
        description: '行ったことのないラーメン屋やランチスポットを開拓するだけで、一日の満足度が上がります。',
        transport: ['walk','bike','train','car','car-passenger'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['solo','couple','friends'],
        regions: 'all',
        costEstimate: '800〜1,500円',
        timeEstimate: '1〜2時間',
        tips: '食べログやGoogleマップで近くの高評価店を調べてみて。一人でも入りやすいカウンター席のお店が狙い目。'
    },
    {
        icon: '🎳',
        title: 'ボウリング',
        description: '運動神経は関係なく、誰でも盛り上がれる定番アクティビティ。ゲーム感覚で楽しめます。',
        transport: ['car','car-passenger','train'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: 'all',
        costEstimate: '1,200〜2,000円',
        timeEstimate: '2〜3時間',
        tips: 'ランチタイムやレディースデーは割引がある場合が多い。靴のレンタル料も忘れずに計算しよう。'
    },
    {
        icon: '🛍️',
        title: 'ウィンドウショッピング',
        description: '買わなくていい。見るだけでも楽しいのがショッピングモールの良さ。雑貨や服を眺めてインスピレーションを得よう。',
        transport: ['car','car-passenger','train'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['solo','couple','friends'],
        regions: 'all',
        costEstimate: '〜1,000円（食事除く）',
        timeEstimate: '2〜4時間',
        tips: '予算を決めてから入ること。フードコートでランチも含めると半日たっぷり楽しめる。'
    },
    {
        icon: '🎬',
        title: '映画館',
        description: '大きなスクリーンと音響で映画を観ると、家では絶対に味わえない没入感があります。',
        transport: ['car','car-passenger','train'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['solo','couple','friends'],
        regions: 'all',
        costEstimate: '1,800〜2,200円',
        timeEstimate: '3〜4時間',
        tips: 'ムビチケなど前売り券を使うと割安。月曜（メンズデー）や水曜（レディースデー）は1,100円になる映画館も。'
    },

    // ── 〜5000円 ──────────────────────────────────────
    {
        icon: '🏞️',
        title: '日帰り自然スポット（山・滝・湖）',
        description: '車があれば少し足を伸ばして、自然の中でリフレッシュ。都市部から1〜2時間圏内に絶景は必ずある。',
        transport: ['car','car-passenger'],
        minEnergy: 3, maxEnergy: 5,
        minBudget: 3000, maxBudget: 99999,
        companions: ['solo','couple','friends','family'],
        regions: 'all',
        costEstimate: '1,000〜3,000円（ガソリン・駐車場含む）',
        timeEstimate: '4〜6時間',
        tips: '事前にトイレの場所・駐車場の有無・歩く距離を確認しておくのが必須。飲み物と軽食は持参が吉。'
    },
    {
        icon: '🎡',
        title: '大型ショッピングモール・複合施設',
        description: 'グルメ・ショッピング・映画・ゲームセンターが全部そろう場所。天気に関係なく楽しめる最強スポット。',
        transport: ['car','car-passenger','train'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 3000, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: 'all',
        costEstimate: '2,000〜5,000円',
        timeEstimate: '3〜6時間',
        tips: 'セール情報をアプリやSNSで事前チェックしよう。駐車場は開店直後か閉店前後が狙い目。'
    },
    {
        icon: '🔫',
        title: 'カラオケ（フル活用コース）',
        description: 'ランチを食べながら3〜4時間たっぷり歌う「昼カラ」はコスパ最高。ストレス発散にも最適。',
        transport: ['walk','bike','train','car','car-passenger'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['couple','friends'],
        regions: 'all',
        costEstimate: '1,500〜3,500円',
        timeEstimate: '2〜5時間',
        tips: 'ランチタイムパックや昼得パックは驚くほど安い。フリードリンク付きを選ぼう。'
    },
    {
        icon: '🎨',
        title: '美術館・博物館',
        description: '芸術に詳しくなくても、見ているだけで豊かな気持ちになれます。常設展は意外とリーズナブル。',
        transport: ['train','car','car-passenger'],
        minEnergy: 1, maxEnergy: 4,
        minBudget: 1500, maxBudget: 99999,
        companions: ['solo','couple','friends'],
        regions: 'all',
        costEstimate: '500〜2,000円',
        timeEstimate: '2〜4時間',
        tips: '月に1回無料開放日がある施設も。ミュージアムショップのオリジナルグッズも見どころのひとつ。'
    },

    // ── 〜10000円 ─────────────────────────────────────
    {
        icon: '🎢',
        title: '遊園地・テーマパーク',
        description: '非日常を全力で楽しめる場所。子供から大人まで本気で盛り上がれます。',
        transport: ['car','car-passenger','train'],
        minEnergy: 4, maxEnergy: 5,
        minBudget: 7000, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: 'all',
        costEstimate: '6,000〜10,000円',
        timeEstimate: '一日',
        tips: '事前にオンライン購入すると入場料が安くなることが多い。人気アトラクションは開園直後が狙い目。'
    },
    {
        icon: '🐠',
        title: '水族館',
        description: '幻想的な海の世界に癒される体験。デートにも家族にも最高のスポット。',
        transport: ['car','car-passenger','train'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 3000, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: 'all',
        costEstimate: '2,000〜4,000円',
        timeEstimate: '3〜5時間',
        tips: 'イルカやアザラシのショーの時間を事前確認しよう。近くでランチも込みで計画すると充実した一日になる。'
    },
    {
        icon: '⛳',
        title: 'ゴルフ練習場・ミニゴルフ',
        description: '経験者も初心者も関係なく、打ちっぱなしやパターゴルフは手軽に楽しめます。',
        transport: ['car','car-passenger','train'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 3000, maxBudget: 99999,
        companions: ['couple','friends'],
        regions: 'all',
        costEstimate: '1,500〜4,000円',
        timeEstimate: '2〜4時間',
        tips: '打ちっぱなしは1バケツから気軽に始められる。ミニゴルフ（パークゴルフ）は道具不要で楽しい。'
    },

    // ── 贅沢 ──────────────────────────────────────────
    {
        icon: '🏨',
        title: 'ホテルでランチ・アフタヌーンティー',
        description: '宿泊しなくてもOK。ホテルのランチブッフェやアフタヌーンティーは特別感があります。',
        transport: ['train','car','car-passenger'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 7000, maxBudget: 99999,
        companions: ['couple','friends'],
        regions: 'all',
        costEstimate: '3,000〜8,000円',
        timeEstimate: '2〜4時間',
        tips: '予約必須の場合がほとんど。公式サイトやじゃらんで事前チェックしよう。ドレスコードがある場合も。'
    },
    {
        icon: '🎆',
        title: '温泉・スーパー銭湯（ゆっくりコース）',
        description: '体力が低くてもOK。むしろ疲れているときほど温泉は最高。帰りはぐっすり眠れます。',
        transport: ['car','car-passenger','train'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['solo','couple','friends','family'],
        regions: 'all',
        costEstimate: '800〜4,000円',
        timeEstimate: '2〜5時間',
        tips: 'タオルや替えの服は持参すると安く済む。岩盤浴付きのスーパー銭湯は長時間過ごせてコスパ◎。'
    },

    // ── 地域限定 ──────────────────────────────────────
    {
        icon: '🌊',
        title: '海・砂浜散歩',
        description: '波の音を聞きながら歩くだけで、頭の中がきれいになります。夕日の時間帯は格別。',
        transport: ['car','car-passenger','train'],
        minEnergy: 1, maxEnergy: 5,
        minBudget: 0, maxBudget: 99999,
        companions: ['solo','couple','friends','family'],
        regions: ['kanagawa','chiba','shizuoka','mie','okinawa','hyogo','fukuoka','miyazaki','kagoshima','aomori','iwate'],
        costEstimate: '0〜1,000円',
        timeEstimate: '1〜3時間',
        tips: '駐車場は夏は混雑するので早めに。夕方の砂浜は空いていてとても穏やかな雰囲気。'
    },
    {
        icon: '🦌',
        title: '奈良公園（鹿と触れ合い）',
        description: '世界遺産の中を鹿が自由に歩き回る、日本でここだけの非日常体験。',
        transport: ['train','car','car-passenger'],
        minEnergy: 2, maxEnergy: 5,
        minBudget: 1500, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: ['nara','osaka','kyoto','hyogo'],
        costEstimate: '1,000〜3,000円（鹿せんべい・東大寺入場含む）',
        timeEstimate: '3〜5時間',
        tips: '鹿せんべいを持つと一瞬で鹿に囲まれます。荷物の管理は要注意。春の桜・秋の紅葉の時期は絶景。'
    },
    {
        icon: '🗼',
        title: '東京・都心観光（定番ルート）',
        description: '浅草→スカイツリー→渋谷→お台場など、東京の定番スポットを巡るだけで一日充実します。',
        transport: ['train','car-passenger'],
        minEnergy: 3, maxEnergy: 5,
        minBudget: 3000, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: ['tokyo','kanagawa','saitama','chiba','ibaraki'],
        costEstimate: '2,000〜6,000円',
        timeEstimate: '半日〜一日',
        tips: '東京メトロの一日乗車券（600円）を使えばどこへでも電車で移動できる。混雑するので週末は早めに動こう。'
    },
    {
        icon: '🏔️',
        title: '富士山・箱根エリア観光',
        description: '富士山の眺望、箱根の温泉、芦ノ湖。神奈川・静岡在住なら行かない理由はないくらい充実したエリア。',
        transport: ['car','car-passenger','train'],
        minEnergy: 3, maxEnergy: 5,
        minBudget: 5000, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: ['kanagawa','shizuoka','tokyo','yamanashi'],
        costEstimate: '3,000〜10,000円',
        timeEstimate: '半日〜一日',
        tips: '箱根フリーパスを使えば交通費が大幅に節約できる。土日は渋滞が激しいので早出推奨。'
    },
    {
        icon: '🦊',
        title: '京都散策（寺社仏閣・街歩き）',
        description: '伏見稲荷、嵐山、金閣寺。何度行っても新しい発見がある日本最高の観光地のひとつ。',
        transport: ['train','car-passenger'],
        minEnergy: 3, maxEnergy: 5,
        minBudget: 3000, maxBudget: 99999,
        companions: ['solo','couple','friends','family'],
        regions: ['kyoto','osaka','nara','hyogo','shiga'],
        costEstimate: '2,000〜6,000円',
        timeEstimate: '半日〜一日',
        tips: '早朝の伏見稲荷は人が少なくて最高。市バスの一日乗車券（700円）を使うと移動が楽になる。'
    },
    {
        icon: '🎡',
        title: 'USJ（ユニバーサル・スタジオ・ジャパン）',
        description: 'ウィザーディング・ワールド・オブ・ハリー・ポッターなど、全力で非日常を体験できます。',
        transport: ['train','car','car-passenger'],
        minEnergy: 5, maxEnergy: 5,
        minBudget: 15000, maxBudget: 99999,
        companions: ['couple','friends','family'],
        regions: ['osaka','hyogo','kyoto','nara'],
        costEstimate: '12,000〜20,000円',
        timeEstimate: '一日',
        tips: '人気のアトラクションは朝一で向かうのが鉄則。エクスプレスパスがあると待ち時間が大幅短縮できる。'
    },
];

// ==============================
//  ENERGY DISPLAY
// ==============================
const energyMeta = {
    1: { emoji: '😴', label: 'ぐったり' },
    2: { emoji: '😪', label: 'ちょっとだるい' },
    3: { emoji: '😐', label: '普通' },
    4: { emoji: '😊', label: '元気' },
    5: { emoji: '🔥', label: '最高にアゲアゲ' },
};

document.getElementById('energy-slider').addEventListener('input', (e) => {
    state.energy = parseInt(e.target.value);
    const meta = energyMeta[state.energy];
    document.getElementById('energy-display').textContent =
        `${meta.emoji} ${meta.label} (${state.energy}/5)`;
});

// ==============================
//  WIZARD NAVIGATION
// ==============================
const TOTAL_STEPS = 5;

function showStep(num) {
    document.querySelectorAll('.step').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(`step-${num}`);
    if (target) {
        target.classList.remove('hidden');
        // force reflow for animation
        target.style.animation = 'none';
        target.offsetHeight;
        target.style.animation = '';
    }
    const pct = (num / TOTAL_STEPS) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
}

document.getElementById('start-btn').addEventListener('click', () => {
    switchView('view-wizard');
    showStep(1);
});

// Next buttons
document.querySelectorAll('.next-btn[data-next]').forEach(btn => {
    btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-next');
        if (next === 'result') {
            generateResult();
        } else {
            showStep(parseInt(next));
        }
    });
});

// Back buttons
document.querySelectorAll('.back-btn[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
        showStep(parseInt(btn.getAttribute('data-back')));
    });
});

// Prefecture select
document.getElementById('sel-pref').addEventListener('change', (e) => {
    state.prefecture = e.target.value;
    document.querySelector('#step-1 .next-btn').classList.remove('hidden');
});

// Option card selections
document.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', () => {
        const group = card.getAttribute('data-group');
        // Deselect others in group
        document.querySelectorAll(`.option-card[data-group="${group}"]`)
            .forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');

        const val = card.getAttribute('data-value');

        if (group === 'transport') {
            state.transport = val;
            document.querySelector('#step-2 .next-btn').classList.remove('hidden');
        } else if (group === 'budget') {
            state.budget = parseInt(val);
            document.querySelector('#step-4 .next-btn').classList.remove('hidden');
        } else if (group === 'companion') {
            state.companion = val;
            document.getElementById('suggest-btn').classList.remove('hidden');
        }
    });
});

// ==============================
//  VIEW SWITCHER
// ==============================
function switchView(id) {
    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
        v.classList.add('hidden');
    });
    const target = document.getElementById(id);
    target.classList.remove('hidden');
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==============================
//  GENERATE RESULT
// ==============================
function generateResult() {
    const { prefecture, transport, energy, budget, companion } = state;

    // Filter matching destinations
    let matches = destinations.filter(d => {
        const transportOk  = d.transport.includes(transport);
        const energyOk     = energy >= d.minEnergy && energy <= d.maxEnergy;
        const budgetOk     = budget >= d.minBudget;
        const companionOk  = d.companions.includes(companion);
        const regionOk     = d.regions === 'all' || d.regions.includes(prefecture);
        return transportOk && energyOk && budgetOk && companionOk && regionOk;
    });

    // If nothing matches, loosen region filter
    if (matches.length < 2) {
        matches = destinations.filter(d => {
            const transportOk = d.transport.includes(transport);
            const energyOk    = energy >= d.minEnergy;
            const budgetOk    = budget >= d.minBudget;
            const companionOk = d.companions.includes(companion);
            return transportOk && energyOk && budgetOk && companionOk;
        });
    }

    // Shuffle and pick top 3
    const shuffled = matches.sort(() => Math.random() - 0.5);
    const picks = shuffled.slice(0, 3);

    // Render
    const container = document.getElementById('result-cards');
    container.innerHTML = '';

    const rankLabels = ['🥇 イチオシ', '🥈 おすすめ', '🥉 こんな手も'];
    const rankClasses = ['rank-1', 'rank-2', 'rank-3'];

    picks.forEach((dest, i) => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.style.animationDelay = `${i * 0.12}s`;
        card.innerHTML = `
            <div class="card-rank ${rankClasses[i]}">${rankLabels[i]}</div>
            <div class="card-title">${dest.icon} ${dest.title}</div>
            <p class="card-description">${dest.description}</p>
            <div class="card-meta">
                <span class="meta-chip">💴 ${dest.costEstimate}</span>
                <span class="meta-chip">⏱️ ${dest.timeEstimate}</span>
            </div>
            <div class="card-tips">💡 ${dest.tips}</div>
        `;
        container.appendChild(card);
    });

    // Context label
    const transportNames = {
        'car': '車（自分で運転）',
        'car-passenger': '車（乗せてもらう）',
        'train': '電車・バス',
        'bike': '自転車・バイク',
        'walk': '徒歩'
    };
    const budgetNames = {
        0: '無料〜', 1500: '〜2,000円', 3000: '〜5,000円',
        7000: '〜10,000円', 15000: '10,000円〜'
    };

    document.getElementById('result-context-label').textContent =
        `${transportNames[transport]} ／ 体力 ${energyMeta[energy].emoji}${energyMeta[energy].label} ／ 予算 ${budgetNames[budget]}`;

    switchView('view-result');
}

// ==============================
//  RESULT ACTIONS
// ==============================
document.getElementById('retry-btn').addEventListener('click', () => {
    generateResult(); // Re-shuffle with same state
});

document.getElementById('restart-btn').addEventListener('click', () => {
    // Reset state
    state.prefecture = '';
    state.transport  = '';
    state.energy     = 3;
    state.budget     = 0;
    state.companion  = '';

    // Reset UI
    document.getElementById('sel-pref').value = '';
    document.getElementById('energy-slider').value = 3;
    document.getElementById('energy-display').textContent = '😐 普通 (3/5)';
    document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('.next-btn').forEach(b => {
        if (b.closest('#step-2, #step-4, #step-5')) b.classList.add('hidden');
    });
    document.getElementById('suggest-btn').classList.add('hidden');

    switchView('view-wizard');
    showStep(1);
});
