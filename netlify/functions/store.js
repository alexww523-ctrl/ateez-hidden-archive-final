const fs = require('fs');
const path = require('path');
const STORE_PATH = path.join('/tmp', 'ateez-demo-v9-store.json');
const THRESHOLDS = [5, 10, 25, 50, 80, 120];

function defaultStore(){
  return { codes: {}, count: 0, updatedAt: new Date().toISOString() };
}
function loadStore(){
  try{
    if(!fs.existsSync(STORE_PATH)) return defaultStore();
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if(!parsed.codes) parsed.codes = {};
    parsed.count = Object.keys(parsed.codes).length;
    return parsed;
  }catch(e){ return defaultStore(); }
}
function saveStore(store){
  store.count = Object.keys(store.codes || {}).length;
  store.updatedAt = new Date().toISOString();
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
}
function nextGoal(count){
  return THRESHOLDS.find(n => count < n) || THRESHOLDS[THRESHOLDS.length-1];
}
function progress(count){
  const goal = nextGoal(count);
  return Math.min(100, Math.round((count / goal) * 100));
}
module.exports = { loadStore, saveStore, THRESHOLDS, nextGoal, progress };
