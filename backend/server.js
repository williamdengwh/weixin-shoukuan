const express = require('express');
const path = require('path');

const auth = require('./routes/auth');
const pay = require('./routes/pay');
const records = require('./routes/records');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/auth', auth);
app.use('/api/pay', pay);
app.use('/api/records', records);

// 静态前端
app.use('/frontend', express.static(path.join(__dirname, '..', 'frontend')));

app.get('/', (req, res) => {
  res.redirect('/frontend/');
});

app.listen(PORT, () => {
  console.log('微信收款统计系统后端运行在 http://localhost:' + PORT);
  console.log('前端页面: http://localhost:' + PORT + '/frontend/');
});
