const { loadStore, saveStore, THRESHOLDS, nextGoal, progress } = require('./store');
function normalize(code){ return String(code || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g,''); }
exports.handler = async (event) => {
  if(event.httpMethod !== 'POST'){
    return { statusCode: 405, headers:{'content-type':'application/json'}, body: JSON.stringify({ ok:false, error:'Method not allowed' }) };
  }
  let body = {};
  try { body = JSON.parse(event.body || '{}'); } catch(e) {}
  const code = normalize(body.code);
  if(!code || code.length < 4){
    return { statusCode: 400, headers:{'content-type':'application/json'}, body: JSON.stringify({ ok:false, error:'Invalid code' }) };
  }
  const store = loadStore();
  const alreadyRedeemed = !!store.codes[code];
  if(!alreadyRedeemed){
    store.codes[code] = { redeemedAt: new Date().toISOString(), userAgent: event.headers['user-agent'] || '' };
    saveStore(store);
  }
  const count = Object.keys(store.codes).length;
  return {
    statusCode: 200,
    headers: { 'content-type':'application/json', 'cache-control':'no-store' },
    body: JSON.stringify({ ok:true, code, alreadyRedeemed, count, nextGoal: nextGoal(count), progress: progress(count), thresholds: THRESHOLDS, videoUrl:'/assets/ateez-demo-video.mp4' })
  };
};
