const { loadStore, THRESHOLDS, nextGoal, progress } = require('./store');
exports.handler = async () => {
  const store = loadStore();
  const count = store.count || 0;
  return {
    statusCode: 200,
    headers: { 'content-type':'application/json', 'cache-control':'no-store' },
    body: JSON.stringify({ ok: true, count, nextGoal: nextGoal(count), progress: progress(count), thresholds: THRESHOLDS, updatedAt: store.updatedAt, note: 'Demo uses /tmp storage. It may reset after function cold starts.' })
  };
};
