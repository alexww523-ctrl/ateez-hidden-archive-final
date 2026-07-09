exports.handler = async () => ({
  statusCode: 200,
  headers: { 'content-type':'application/json', 'cache-control':'no-store' },
  body: JSON.stringify({ ok: true, message: 'Netlify Functions connected. No Netlify Blobs required.', time: new Date().toISOString() })
});
