document.getElementById('fortuneButton').addEventListener('click', () => {
    const fortunes = [
        { text: '大吉', color: '#ff6b6b' },
        { text: '吉', color: '#f0c808' },
        { text: '中吉', color: '#48dbfb' },
        { text: '小吉', color: '#1dd1a1' },
        { text: '末吉', color: '#f368e0' },
        { text: '凶', color: '#576574' },
        { text: '大凶', color: '#222f3e' }
    ];

    const colors = ['赤', '青', '黄色', '緑', 'ピンク', '紫', 'オレンジ', '白', '黒', 'ゴールド', 'シルバー'];
    
    const advices = [
        '新しいことに挑戦すると良い日。',
        '周りの人に感謝の気持ちを伝えてみよう。',
        '美味しいものを食べると運気がアップ！',
        '少し遠回りして帰ると思わぬ発見があるかも。',
        '早めに休んで、エネルギーを充電しよう。',
        '読みたかった本を読むのに最適な日。',
        '小さな親切が、大きな幸運を呼ぶでしょう。',
        '目標を再確認すると、道が見えてくる。'
    ];

    const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    const luckyColor = colors[Math.floor(Math.random() * colors.length)];
    const advice = advices[Math.floor(Math.random() * advices.length)];

    const resultDiv = document.getElementById('result');
    const fortuneText = document.getElementById('fortuneText');
    const luckyColorSpan = document.getElementById('luckyColor');
    const adviceText = document.getElementById('adviceText');

    fortuneText.textContent = fortune.text;
    fortuneText.style.color = fortune.color;
    luckyColorSpan.textContent = luckyColor;
    adviceText.textContent = advice;

    resultDiv.classList.remove('hidden');
    resultDiv.classList.add('visible');
});
