const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 初始化数据库
db.init();

// 基本测试路由
app.get('/api/health', (req, res) => {
  res.json({ message: '防水报价工具服务器正在运行', timestamp: new Date() });
});

// 项目路由
app.get('/api/projects', (req, res) => {
  res.json({ message: '获取所有项目', data: [] });
});

app.post('/api/projects', (req, res) => {
  res.json({ message: '创建项目', success: true });
});

// 报价单路由
app.get('/api/quotations', (req, res) => {
  res.json({ message: '获取所有报价单', data: [] });
});

app.post('/api/quotations', (req, res) => {
  res.json({ message: '创建报价单', success: true });
});

// 价格配置路由
app.get('/api/price-config', (req, res) => {
  res.json({ message: '获取价格配置', data: [] });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '内部服务器错误', message: err.message });
});

// 启动服务器
app.listen(PORT, () => {
  console.log('\n✓ 防水报价工具服务器启动成功！');
  console.log(`✓ 服务运行在 http://localhost:${PORT}`);
  console.log(`✓ API 基础路由：http://localhost:${PORT}/api\n`);
});

module.exports = app;