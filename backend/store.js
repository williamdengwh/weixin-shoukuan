const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'data', 'records.json');

function loadRecords() {
  try {
    const data = fs.readFileSync(FILE, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveRecords(records) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(records, null, 2), 'utf8');
}

function addRecord(record) {
  const records = loadRecords();
  records.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    ...record,
    createdAt: new Date().toISOString(),
  });
  saveRecords(records);
  return records[records.length - 1];
}

function getRecords(options = {}) {
  let records = loadRecords();
  const { startDate, endDate, limit = 100 } = options;
  if (startDate) records = records.filter((r) => r.createdAt >= startDate);
  if (endDate) records = records.filter((r) => r.createdAt <= endDate);
  records.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return records.slice(0, limit);
}

function getStats(options = {}) {
  const records = getRecords({ ...options, limit: 99999 });
  const totalAmount = records.reduce((sum, r) => sum + (r.amountCents || 0), 0);
  const byDay = {};
  records.forEach((r) => {
    const day = (r.createdAt || r.payTime || '').slice(0, 10);
    if (!byDay[day]) byDay[day] = { count: 0, amountCents: 0 };
    byDay[day].count += 1;
    byDay[day].amountCents += r.amountCents || 0;
  });
  return {
    totalCount: records.length,
    totalAmountCents: totalAmount,
    totalAmountYuan: (totalAmount / 100).toFixed(2),
    byDay: Object.entries(byDay).map(([date, v]) => ({ date, ...v })),
  };
}

module.exports = { loadRecords, saveRecords, addRecord, getRecords, getStats };
