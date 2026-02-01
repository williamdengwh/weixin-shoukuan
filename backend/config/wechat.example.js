// 复制此文件为 wechat.js 并填入你的真实配置（wechat.js 不要提交到 git）

module.exports = {
  // 公众号/小程序 用于微信登录
  appId: '你的 AppID',
  appSecret: '你的 AppSecret',

  // 微信支付商户 用于生成收款码与接收支付回调
  mchId: '你的商户号',
  apiV3Key: 'APIv3 密钥（32 位）',
  // 商户证书路径（商户平台下载）
  // privateKeyPath: 'path/to/apiclient_key.pem',
  // certificatePath: 'path/to/apiclient_cert.pem',

  // 支付结果通知地址（必须是 HTTPS，部署后改为你的域名）
  notifyUrl: 'https://你的域名.com/api/pay/notify',
};
