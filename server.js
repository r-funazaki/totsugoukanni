// 払込取扱票 突合システム — モックサーバー
// Express で public/ 配下を静的配信するだけのシンプルな構成。
// PDF/CSV 解析はすべてブラウザ側（pdf.js / PapaParse 等）で完結するため、
// サーバーは HTML を返すだけで十分です。

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 静的ファイル配信
app.use(express.static(path.join(__dirname, 'public')));

// ルート → index.html（明示的に指定）
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ヘルスチェック（Render などの監視用）
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`[totsugou-mock] running at http://localhost:${PORT}`);
});
