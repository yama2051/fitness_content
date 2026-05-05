// 基本的なJavaScript
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    init();
    setupThemeToggle();
});

// テーマ初期化
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        document.getElementById('theme-toggle').textContent = '☀️';
    }
}

// テーマ切り替え機能
function setupThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    toggleButton.addEventListener('click', function() {
        document.body.classList.toggle('light-mode');
        const isLightMode = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
        toggleButton.textContent = isLightMode ? '☀️' : '🌙';
    });
}

async function init() {
    // 現在の日付を表示
    const today = new Date();
    const dateString = today.toLocaleDateString('ja-JP');
    document.getElementById('current-date').textContent = dateString;

    // 曜日を取得
    const dayOfWeek = today.getDay(); // 0: 日, 1: 月, ..., 6: 土

    // 筋トレと食事のロジック
    const workouts = ['休養', '胸', '背中', '腕', '肩', '足', '休養'];
    const meals = ['バランスの良い食事', '鶏肉・プロテイン', '魚・ブロッコリー', '赤身肉・ヨーグルト', '卵・バナナ', '炭水化物もしっかり', 'バランスの良い食事'];

    document.getElementById('workout').textContent = workouts[dayOfWeek];
    document.getElementById('meal').textContent = meals[dayOfWeek];

    // 天気情報をAPIから取得
    try {
        const response = await fetch('https://www.jma.go.jp/bosai/forecast/data/forecast/110000.json');
        const data = await response.json();
        const weather = data[0].timeSeries[0].areas[0].weathers[0]; // 東京の天気
        document.getElementById('weather').textContent = `天気: ${weather}`;
    } catch (error) {
        document.getElementById('weather').textContent = '天気情報取得エラー';
    }

    // モチベーションの一言
    const motivations = [
        '継続は力なり - 勝海舟',
        '一日一善 - 徳川家康',
        '健康は最高の富なり - ベンジャミン・フランクリン',
        '成功は準備された心に訪れる - ラルフ・ウォルド・エマーソン',
        '健康な体に健康な精神が宿る - ジュベナリス',
        '努力は必ず報われる - ナポレオン・ボナパルト',
        '今日一日を大切に - 孔子',
        '自分を信じろ - ヘレン・ケラー',
        '変化は成長の証 - チャールズ・ダーウィン',
        '笑顔は最高のメイク - ガンジー',
        '小さな善行が大きな変化を生む - マザー・テレサ',
        '夢を見ろ、そしてそれを叶えろ - マーティン・ルーサー・キング',
        '健康は自由の基盤 - ソクラテス',
        '忍耐は苦しみなくして得られるものではない - ジャン＝ジャック・ルソー',
        '行動は言葉より雄弁 - ベンジャミン・ディズレーリ'
    ];
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const motivationIndex = dayOfYear % motivations.length;
    document.getElementById('motivation').textContent = motivations[motivationIndex];
}