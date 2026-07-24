import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const VERIFIED_IDS = [
  '1523050856258-f89a96bbf6a0',
  '1523245775812-6bb090c1223f',
  '1524170824782-6d6d524d31a2',
  '1498243770377-ca7532dae091',
  '1509064221255-42442f7b9e91',
  '1522202176988-66273c96fd2d',
  '1562774053-701939374585',
  '1541339907198-e08756dedf6f',
  '1521587760476-6c12a7b04267',
  '1517245380407-bbc2fbbf0a84',
  '1488190219345-463baf1eb840',
  '1434030214721-48c09d9d0f4d',
  '1503676262588-7c00bc55642b',
  '1497633762265-9fcae3660f82',
  '1516321318423-f06f85e504b3',
  '1496442226666-8d4d0e62e6e9',
  '1513635269975-59663e0ac1ad',
  '1523482580672-f109ba8cb9be',
  '1467269206333-130a9472faa8',
  '1576495199011-eb94736d05d6',
  '1591123120675-6f7f1fa0e6c6',
  '1519832979-6fa067b876ae',
  '1534351590666-13e3e96b5017',
  '1590089415225-401ed6afd20c',
  '1525626923380-4fa4c894d39d',
  '1540959733332-eab4deabeeaf',
  '1507699622108-4be3abd69588',
  '1573497019940-1c28c88b4f3e',
  '1472099645785-5658abf4ff4e',
  '1580489944761-15a19d654956',
  '1438761681033-6461ffad8d80',
  '1507003211169-0a1dd7228f2d',
  '1529390079860-b591751502d4',
  '1427504472544-3a0b2f656e50',
];

function unsplashUrl(id, w = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

function hashKey(key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h;
}

function imageForKey(key) {
  return unsplashUrl(VERIFIED_IDS[hashKey(key) % VERIFIED_IDS.length]);
}

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD' }, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(10000, () => {
      req.destroy();
      resolve(false);
    });
    req.end();
  });
}

async function fixArticles() {
  const dir = path.join(__dirname, '..', 'src', 'content', 'articles');
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.md'));
  let fixed = 0;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const slug = file.replace(/\.md$/, '');
    let content = await fs.readFile(filePath, 'utf8');
    const match = content.match(/featuredImage:\s*"([^"]+)"/);
    if (!match) continue;

    const current = match[1];
    const isOk = await checkUrl(current);
    if (!isOk) {
      const replacement = imageForKey(slug);
      content = content.replace(/featuredImage:\s*"[^"]+"/, `featuredImage: "${replacement}"`);
      await fs.writeFile(filePath, content, 'utf8');
      fixed++;
      console.log(`Fixed: ${slug}`);
    }
  }
  return { total: files.length, fixed };
}

async function verifyAll() {
  const dir = path.join(__dirname, '..', 'src', 'content', 'articles');
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.md'));
  let ok = 0;
  let fail = 0;

  for (const file of files) {
    const content = await fs.readFile(path.join(dir, file), 'utf8');
    const match = content.match(/featuredImage:\s*"([^"]+)"/);
    if (!match) continue;
    const good = await checkUrl(match[1]);
    if (good) ok++;
    else {
      fail++;
      console.log('STILL BROKEN:', file, match[1]);
    }
  }
  return { ok, fail };
}

const { total, fixed } = await fixArticles();
console.log(`\nArticles: ${fixed}/${total} updated`);

const verification = await verifyAll();
console.log(`Verification: ${verification.ok} OK, ${verification.fail} broken`);

if (verification.fail > 0) process.exit(1);
