import fs from 'fs/promises';
import path from 'path';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STOCK_DIR = path.join(__dirname, '..', 'public', 'images', 'stock');
const ARTICLES_DIR = path.join(__dirname, '..', 'src', 'content', 'articles');

const STOCK_IMAGES = [
  { file: 'graduation-duke.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Graduation_ceremony_at_Duke_University_2013.jpg/1280px-Graduation_ceremony_at_Duke_University_2013.jpg' },
  { file: 'students-gsu.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Students_at_the_Aderhold_Learning_Center_%28Georgia_State_University%29.jpg' },
  { file: 'classroom-india.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Indian_College_Classrooom.jpg/1280px-Indian_College_Classrooom.jpg' },
  { file: 'students-classroom.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Alumnos_en_un_aula_de_clases.jpg/1280px-Alumnos_en_un_aula_de_clases.jpg' },
  { file: 'library-reading.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Reading_room%2C_National_Library_of_China.jpg/1280px-Reading_room%2C_National_Library_of_China.jpg' },
  { file: 'cambridge-graduation.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Graduation_ceremony_at_University_of_Cambridge.jpg/1280px-Graduation_ceremony_at_University_of_Cambridge.jpg' },
  { file: 'campus-china.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/China_campus.jpg/1280px-China_campus.jpg' },
  { file: 'university-building.jpg', url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85' },
  { file: 'graduation-group.jpg', url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85' },
  { file: 'city-campus.jpg', url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=85' },
  { file: 'london.jpg', url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85' },
  { file: 'sydney.jpg', url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=85' },
  { file: 'toronto.jpg', url: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1200&q=85' },
  { file: 'netherlands.jpg', url: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1200&q=85' },
  { file: 'japan.jpg', url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85' },
  { file: 'study-group.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Architecture_students_at_the_University_of_Washington%2C_ca_1927_%28MOHAI_6017%29.jpg/1280px-Architecture_students_at_the_University_of_Washington%2C_ca_1927_%28MOHAI_6017%29.jpg' },
  { file: 'campus-lawn.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Old_College%2C_University_of_Edinburgh.jpg/1280px-Old_College%2C_University_of_Edinburgh.jpg' },
  { file: 'lecture.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Lecture_hall.jpg/1280px-Lecture_hall.jpg' },
  { file: 'library-shelves.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Cambridge_University_Library_Interior.jpg/1280px-Cambridge_University_Library_Interior.jpg' },
  { file: 'student-woman.jpg', url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=85' },
  { file: 'student-man.jpg', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85' },
  { file: 'student-woman-2.jpg', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=85' },
  { file: 'advisor-woman.jpg', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=85' },
  { file: 'advisor-man.jpg', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=85' },
  { file: 'advisor-woman-2.jpg', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=85' },
];

function download(url) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https') ? https : http;
    const follow = (u, redirects = 0) => {
      if (redirects > 5) return reject(new Error('Too many redirects'));
      lib.get(u, { headers: { 'User-Agent': 'UniVoyage/1.0 (education site)' } }, (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location) {
          return follow(res.headers.location, redirects + 1);
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve(Buffer.concat(chunks)));
      }).on('error', reject);
    };
    follow(url);
  });
}

function hashKey(key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h;
}

async function main() {
  await fs.mkdir(STOCK_DIR, { recursive: true });
  const articlePool = STOCK_IMAGES.filter((i) => !i.file.startsWith('advisor') && !i.file.startsWith('student-'));
  const downloaded = [];

  for (const img of STOCK_IMAGES) {
    try {
      const buf = await download(img.url);
      if (buf.length < 1000) throw new Error('too small');
      await fs.writeFile(path.join(STOCK_DIR, img.file), buf);
      downloaded.push(img.file);
      console.log(`OK: ${img.file}`);
    } catch (e) {
      console.log(`SKIP: ${img.file} — ${e.message}`);
    }
  }

  const usable = articlePool.filter((i) => downloaded.includes(i.file));
  const files = (await fs.readdir(ARTICLES_DIR)).filter((f) => f.endsWith('.md'));

  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const pick = usable[hashKey(slug) % usable.length];
    const localPath = `/images/stock/${pick.file}`;
    const filePath = path.join(ARTICLES_DIR, file);
    let content = await fs.readFile(filePath, 'utf8');
    content = content.replace(/featuredImage:\s*"[^"]+"/, `featuredImage: "${localPath}"`);
    await fs.writeFile(filePath, content, 'utf8');
  }

  console.log(`\n${downloaded.length} images saved, ${files.length} articles updated (${usable.length} in rotation)`);
}

main();
