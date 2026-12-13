// GET /api/whoop/logout — disconnects WHOOP (on every device: the connection
// lives server-side, see _store.js) and drops any old cookie.
const L = require('./_lib');
const S = require('./_store');

module.exports = async (req, res) => {
  const secure = L.isHttps(req);
  try { await S.write(null); } catch (e) {}
  res.setHeader('Set-Cookie', [L.clearCookie('whoop_refresh', secure), L.clearCookie('whoop_state', secure)]);
  res.statusCode = 200;
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ connected: false }));
};
