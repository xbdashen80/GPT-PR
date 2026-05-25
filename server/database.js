const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'quotation.db');
const db = new sqlite3.Database(dbPath);

function init() {
  db.serialize(() => {
    // 项目表
    db.run(`
      CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        projectName TEXT NOT NULL,
        clientName TEXT NOT NULL,
        clientPhone TEXT,
        address TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 报价单表
    db.run(`
      CREATE TABLE IF NOT EXISTS quotations (
        id TEXT PRIMARY KEY,
        projectId TEXT NOT NULL,
        quotationNumber TEXT UNIQUE NOT NULL,
        quotationDate DATETIME DEFAULT CURRENT_TIMESTAMP,
        totalAmount REAL,
        materialCost REAL,
        laborCost REAL,
        managementFee REAL,
        profitRate REAL,
        status TEXT DEFAULT 'draft',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (projectId) REFERENCES projects(id)
      )
    `);

    // 报价项目表
    db.run(`
      CREATE TABLE IF NOT EXISTS quotation_items (
        id TEXT PRIMARY KEY,
        quotationId TEXT NOT NULL,
        waterproofingType TEXT NOT NULL,
        area REAL,
        unitPrice REAL,
        subtotal REAL,
        laborCost REAL,
        notes TEXT,
        FOREIGN KEY (quotationId) REFERENCES quotations(id)
      )
    `);

    // 价格配置表
    db.run(`
      CREATE TABLE IF NOT EXISTS price_config (
        id TEXT PRIMARY KEY,
        waterproofingType TEXT UNIQUE NOT NULL,
        materialUnitPrice REAL,
        laborUnitPrice REAL,
        description TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✓ 数据库初始化完成');
  });
}

function getDb() {
  return db;
}

function closeDb() {
  db.close();
}

module.exports = {
  init,
  getDb,
  closeDb
};