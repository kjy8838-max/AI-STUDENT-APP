import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { initDb } from './db.ts';
import { api } from './routes.ts';

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function main() {
  await initDb();

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.get('/healthz', (_req, res) => res.send('ok'));
  app.use('/api', api);

  if (isProd) {
    const dist = path.resolve('dist');
    if (!fs.existsSync(path.join(dist, 'index.html'))) {
      throw new Error('dist/index.html이 없어요. 먼저 `npm run build`를 실행하세요.');
    }
    // Hashed build files can be cached for a long time; the service worker and page must stay fresh.
    app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
    app.use(express.static(dist, { index: false, maxAge: 0 }));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[needs] http://localhost:${PORT} 에서 실행 중 (${isProd ? 'production' : 'development'})`);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
