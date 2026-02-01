const express = require('express');
const axios = require('axios');
const router = express.Router();

let config;
try {
  config = require('../config/wechat.js');
} catch (e) {
  config = require('../config/wechat.example.js');
}

// 获取微信网页授权登录 URL（公众号）
router.get('/wechat-url', (req, res) => {
  const redirectUri = encodeURIComponent(req.query.redirect_uri || `${req.protocol}://${req.get('host')}/frontend/`);
  const state = req.query.state || 'state';
  const url = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${config.appId}&redirect_uri=${redirectUri}&response_type=code&scope=snsapi_userinfo&state=${state}#wechat_redirect`;
  res.json({ url });
});

// 用 code 换 openid（回调页调用）
router.get('/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) return res.status(400).json({ error: '缺少 code' });
  try {
    const r = await axios.get('https://api.weixin.qq.com/sns/oauth2/access_token', {
      params: { appid: config.appId, secret: config.appSecret, code, grant_type: 'authorization_code' },
    });
    const data = r.data;
    if (data.errcode) return res.status(400).json({ error: data.errmsg || '换取 openid 失败' });
    res.json({ openid: data.openid, access_token: data.access_token });
  } catch (e) {
    res.status(500).json({ error: e.message || '请求微信接口失败' });
  }
});

module.exports = router;
