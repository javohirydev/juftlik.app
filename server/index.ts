import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { config } from './config';
import { flush, loadDb } from './db';
import { admin } from './routes/admin';
import { app as appRoutes } from './routes/app';
import { startBot, stopBot } from './bot';

loadDb();

const server = express();
server.disable('x-powered-by');
server.use(express.json({ limit: '6mb' }));
server.use((_req, res, next) => { res.setHeader('X-Content-Type-Options', 'nosniff'); next(); });

server.get('/api/health', (_req, res) => res.json({ ok: true, devMode: config.devMode, bot: !!config.botToken }));
server.use('/api/admin', admin);
server.use('/api', appRoutes);
// SVG fayllar to'g'ridan-to'g'ri ochilsa ham ichidagi skript ishlamasin
const staticOpts = (maxAge: string | number): Parameters<typeof express.static>[1] => ({
  maxAge,
  setHeaders: (res, file) => { if (file.endsWith('.svg')) res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'"); },
});
server.use('/uploads', express.static(path.resolve(config.uploadsDir), staticOpts('7d')));

// Prod: tayyor frontendni shu serverdan berish (npm run build dan keyin)
const dist = path.resolve('dist');
if (fs.existsSync(dist)) {
  for (const dir of ['positions', 'tutorials', 'videos']) server.use('/' + dir, express.static(path.join(dist, dir), staticOpts('1d')));
  server.use(express.static(dist, staticOpts(0)));
  server.get('/admin', (_req, res) => res.sendFile(path.join(dist, 'admin.html')));
  server.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

server.listen(config.port, () => {
  console.log(`[server] http://localhost:${config.port}  (DEV rejim: ${config.devMode ? 'ha' : "yo'q"})`);
  startBot().catch(e => console.error('[bot] ishga tushmadi:', e.message));
});

for (const sig of ['SIGINT', 'SIGTERM'] as const) {
  process.on(sig, () => { flush(); stopBot(); process.exit(0); });
}
