// Vercel serverless entry point: the whole Express app is exported as the handler.
// All routes (pages, API, uploads, admin) are rewritten to this function by vercel.json.
import '../lib/env.js';

const { app } = await import('../lib/app.js');

export default app;
