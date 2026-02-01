const express = require('express');
const bodyParser = require('body-parser');
const QRCode = require('qrcode');
const { addRecord } = require('../store');
const router = express.Router();

let config;
try {
  config = require('../config/wechat.js');
} catch (e) {
  config = require('../config/wechat.example.js');
}

// 创建收款订单，返回 code_url 用于生成收款码（Native 支付模式二）
router.post('/create', async (req, res) => {
  const { amountYuan, description } = req.body;
  const amount = Math.round(parseFloat(amountYuan || '0.01') * 100); // 单位：分
  const outTradeNo = 'SK' + Date.now() + Math.random().toString(36).slice(2, 8);

  // 实际应调用微信支付 V3 统一下单 API，这里返回模拟数据供前端联调
  const mock = !config.mchId || config.mchId.startsWith('你的');
  if (mock) {
    const codeUrl = `weixin://wxpay/bizpayurl?sr=MOCK_${outTradeNo}`;
    let qrDataUrl;
    try {
      qrDataUrl = await QRCode.toDataURL(codeUrl, { width: 260 });
    } catch (e) {
      qrDataUrl = null;
    }
    return res.json({
      outTradeNo,
      codeUrl,
      qrDataUrl,
      amountCents: amount,
      message: '未配置真实商户号，当前为模拟收款码。请配置 backend/config/wechat.js 后调用真实统一下单 API。',
    });
  }

  // TODO: 调用微信支付统一下单 https://api.mch.weixin.qq.com/v3/pay/transactions/native
  // 请求体: appid, mchid, description, out_trade_no, notify_url, amount: { total: amount }
  // 返回: code_url → 转成二维码
  const codeUrl = `weixin://wxpay/bizpayurl?sr=REAL_${outTradeNo}`;
  let qrDataUrl;
  try {
    qrDataUrl = await QRCode.toDataURL(codeUrl, { width: 260 });
  } catch (e) {
    qrDataUrl = null;
  }
  res.json({ outTradeNo, codeUrl, qrDataUrl, amountCents: amount });
});

// 微信支付结果通知（支付成功后微信会 POST 到此地址，需配置为 HTTPS）
router.post('/notify', bodyParser.raw({ type: '*/*' }), (req, res) => {
  const raw = req.body;
  if (!raw || !raw.length) {
    return res.status(400).send('body empty');
  }
  const body = raw.toString();
  const signature = req.headers['wechatpay-signature'];
  const timestamp = req.headers['wechatpay-timestamp'];
  const nonce = req.headers['wechatpay-nonce'];
  const serial = req.headers['wechatpay-serial'];

  // TODO: 使用商户证书验证签名（微信支付 V3 要求）
  let event;
  try {
    event = JSON.parse(body);
  } catch (e) {
    return res.status(400).json({ code: 'FAIL', message: 'invalid json' });
  }

  if (event.event_type === 'TRANSACTION.SUCCESS') {
    let payerOpenid = 'unknown', amountTotal = 0, successTime = new Date().toISOString(), outTradeNo = '', transactionId = '';
    if (event.resource) {
      const r = event.resource;
      if (r.decrypted) {
        payerOpenid = r.decrypted.payer?.openid || 'unknown';
        amountTotal = parseInt(r.decrypted.amount?.total, 10) || 0;
        successTime = r.decrypted.success_time || successTime;
        outTradeNo = r.decrypted.out_trade_no || '';
        transactionId = r.decrypted.transaction_id || '';
      }
      // TODO: 未解密时用 apiV3Key 解密 r.ciphertext
    }
    addRecord({
      outTradeNo: outTradeNo || 'N' + Date.now(),
      payerOpenid,
      amountCents: amountTotal,
      payTime: successTime,
      transactionId,
    });
  }

  res.status(200).json({ code: 'SUCCESS', message: 'ok' });
});

// 手动添加一条测试收款记录（开发用）
router.post('/test-record', (req, res) => {
  const { payerOpenid, amountCents } = req.body;
  const record = addRecord({
    outTradeNo: 'TEST' + Date.now(),
    payerOpenid: payerOpenid || 'test_openid',
    amountCents: parseInt(amountCents, 10) || 100,
    payTime: new Date().toISOString(),
    transactionId: '',
  });
  res.json(record);
});

module.exports = router;
