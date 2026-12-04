const { CONTROL_ROLES, READ_ROLES } = require('../services/smartgrid/protocol');
// Accept the existing raw Authorization token as well as the Bearer convention.
function createSmartGridAuth(verify, { allowReadOnly = false } = {}) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    const token = typeof header === 'string' ? header.replace(/^Bearer\s+/i, '') : '';
    if (!token) return res.status(401).json({ error: true, message: 'Silakan masuk kembali.' });
    verify(token, (error, user) => {
      if (error || !user?.id) return res.status(401).json({ error: true, message: 'Sesi tidak berlaku. Silakan masuk kembali.' });
      const roles = allowReadOnly && req.method === 'GET' && req.path === '/state' ? READ_ROLES : CONTROL_ROLES;
      if (!roles.includes(user.role)) return res.status(403).json({ error: true, message: 'Akun ini tidak memiliki izin untuk operasi Smart Grid tersebut.' });
      req.smartgridUser = { id: user.id, role: user.role };
      next();
    });
  };
}
module.exports = { createSmartGridAuth };
