// Compte et progression, de bout en bout : vrai serveur du compte, faux SMTP, vraies pages sous leurs vraies adresses (interceptées). Moteur Chromium, gabarits iPhone et Android.
// Usage : PB_BIN=…/pocketbase NODE_PATH=$(npm root -g) node tests/compte.js <dossier xlndrlab-compte> [dossier de la page relais]
const { chromium, devices } = require('playwright'), net = require('node:net'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), assert = require('node:assert');
const { spawn, execFileSync } = require('node:child_process');
const web = path.join(__dirname, '..'), SITE = 'https://potager.xlndrlab.online', ANCIEN = 'https://xlndr.github.io', relais = process.argv[3], COMPTE = 'https://compte.xlndrlab.online';
const PB = process.env.PB_BIN || 'pocketbase', SRV = path.resolve(process.argv[2]), APP = path.join(SRV, 'app'), PORT = 18497, SMTP = 12997, attendre = ms => new Promise(r => setTimeout(r, ms));
const SORTIE = process.env.SORTIE || os.tmpdir(), mails = [], types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const smtp = net.createServer(s => { let data = false, buf = ''; s.write('220 t\r\n'); s.on('data', d => { buf += d; let i;
  while ((i = buf.indexOf('\r\n')) >= 0) { if (data) { const f = buf.indexOf('\r\n.\r\n'); if (f < 0) return; mails.push(buf.slice(0, f)); buf = buf.slice(f + 5); data = false; s.write('250 ok\r\n'); continue; }
    const l = buf.slice(0, i); buf = buf.slice(i + 2);
    if (/^(EHLO|HELO)/i.test(l)) s.write('250 t\r\n'); else if (/^DATA/i.test(l)) { data = true; s.write('354 go\r\n'); } else if (/^QUIT/i.test(l)) { s.write('221 b\r\n'); s.end(); } else s.write('250 ok\r\n'); } }); }).listen(SMTP, '127.0.0.1');
let pb, nav;
(async () => {
  const origines = fs.readFileSync(path.join(SRV, 'compose.yaml'), 'utf8').match(/ORIGINES: "([^"]*)"/)[1]; // la vraie liste du serveur
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'passe-')), args = ['--dir', path.join(dir, 'd'), '--hooksDir', APP + '/pb_hooks', '--migrationsDir', APP + '/pb_migrations', '--publicDir', APP + '/pb_public'];
  const env = { ...process.env, SMTP_HOST: '127.0.0.1', SMTP_PORT: String(SMTP), SMTP_USER: '', SMTP_PASS: '', LIMITE_CODES: '50' };
  execFileSync(PB, ['migrate', 'up', ...args], { env, stdio: 'ignore' }); pb = spawn(PB, ['serve', '--http', `127.0.0.1:${PORT}`, '--hooksWatch=false', `--origins=${origines}`, ...args], { env, stdio: 'ignore' });
  for (let i = 0; i < 80; i++) { try { if ((await fetch(`http://127.0.0.1:${PORT}/sante`)).ok) break; } catch (_) {} await attendre(100); }
  nav = await chromium.launch();
  const contexte = async (nom, iphoneInstalle) => {
    const ctx = await nav.newContext({ ...devices[nom], serviceWorkers: 'block' }); ctx.errs = [];
    if (iphoneInstalle) await ctx.addInitScript(() => Object.defineProperty(navigator, 'standalone', { get: () => true }));
    await ctx.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.origin === COMPTE) { if (ctx.panne) return route.abort(); return route.fulfill({ response: await route.fetch({ url: `http://127.0.0.1:${PORT}${u.pathname}${u.search}` }) }); }
      const base = u.origin === SITE ? web : u.origin === ANCIEN ? relais : null; if (!base) { ctx.errs.push('adresse inconnue ' + u.origin); return route.abort(); }
      const f = path.join(base, u.pathname.replace('/xlndrlab-fleurs-de-resistance', '').replace(/\/$/, '/index.html')); if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: '' });
      return route.fulfill({ contentType: types[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    });
    const p = await ctx.newPage(); p.on('pageerror', e => ctx.errs.push(e.message)); return [ctx, p];
  };
  const pret = p => p.waitForFunction(() => typeof partie === 'object' && document.querySelectorAll('#niveaux button').length > 0);
  const fleurs = p => p.evaluate(() => partie.fleurs.join('').replace(/0+$/, ''));
  const gagner = (p, n) => p.evaluate(n => { neuf(n); S.ko = S.ordre.length; S.i = 99; pas(.01); }, n);
  const code = async (p, email) => { const n = mails.length; await p.fill('#xc-email', email); await p.click('.xc-boite button[type=submit]'); await p.waitForSelector('#xc-code');
    for (let i = 0; i < 40 && mails.length === n; i++) await attendre(100); await p.fill('#xc-code', mails.at(-1).replace(/=\r\n/g, '').match(/code xlndr lab : (\d{6})/)[1]); await p.click('.xc-boite button[type=submit]'); };
  const refuserMesure = p => p.evaluate(() => localStorage.setItem('xlndr-n1-fleurs-de-resistance', 'oui'));

  // 1. Téléphone neuf, sans compte : 3 niveaux, puis l'invitation. Passe xlndr, retour, niveau 4 tout seul.
  const [c1, p] = await contexte('Pixel 5');
  await p.goto(SITE + '/'); await refuserMesure(p); await p.reload(); await pret(p);
  for (let n = 0; n < 3; n++) await gagner(p, n);
  await p.click('#oui'); assert.match(await p.textContent('#fin h1'), /sauvé/); assert.match(await p.textContent('#fin p'), /te suit sur tous tes appareils/);
  await p.screenshot({ path: SORTIE + '/inscription.png' });
  await p.click('#non'); assert.match(await p.textContent('#niveaux .grille button:nth-child(4)'), /Compte/); await p.screenshot({ path: SORTIE + '/carte-compte.png' });
  await c1.setOffline(true); await p.evaluate(() => presenter(3)); await p.click('#oui'); assert.match(await p.textContent('#fin h1'), /Pas de réseau/); await p.click('#oui'); await c1.setOffline(false);
  await p.click('#niveaux .grille button:nth-child(4)'); await p.click('#oui'); await p.waitForURL(u => u.href.startsWith(COMPTE + '/passe/'));
  await p.click('text=Me connecter (code par email)'); await code(p, 'ada@exemple.fr'); await p.waitForURL(u => u.origin === SITE); await pret(p);
  await p.waitForFunction(() => document.querySelector('#fin').className === 'on' || S, null, { timeout: 8000 });
  assert.ok(!/ouvrir|Compte/.test(await p.textContent('#niveaux .grille button:nth-child(4)')), 'niveau 4 ouvert'); if (!(await p.evaluate(() => !!S))) await p.click('#oui'); assert.strictEqual(await p.evaluate(() => N), 3, 'on reprend au niveau 4');
  await gagner(p, 3); await gagner(p, 4); await attendre(600); assert.strictEqual(await fleurs(p), '33333');
  console.log('✅ inscription par le Passe, reprise au niveau 4');

  // 2. iPhone, icône de l'écran d'accueil : code directement dans le jeu. La progression du premier téléphone arrive.
  const [c2, q] = await contexte('iPhone SE', true);
  await q.goto(SITE + '/'); await refuserMesure(q); await q.reload(); await pret(q); await q.evaluate(() => { neuf(0); S.velos = [0, 0, 0, 1, 1]; S.ko = S.ordre.length; S.i = 99; pas(.01); menu(); });
  await q.click('[data-xs=compte]'); await q.screenshot({ path: SORTIE + '/fenetre-compte.png' }); assert.match(await q.textContent('.xc-boite'), /Sans compte, tu as les 3 premiers niveaux/);
  await code(q, 'ada@exemple.fr'); await q.waitForFunction(() => partie.fleurs[4] === 3, null, { timeout: 8000 }); assert.strictEqual(await fleurs(q), '33333');
  await q.click('summary:has-text("Voir mes données")'); await q.waitForFunction(() => /fleurs-de-resistance/.test(document.querySelector('.xc-boite pre').textContent)); await q.click('.xc-boite >> text=Fermer');
  console.log('✅ iPhone installé : code dans le jeu, progression retrouvée, visible dans « Voir mes données »');

  // 3. Serveur en panne, puis hors ligne : connecté·e, on joue ; tout repart ensuite. Déconnecté·e, le jeu reste ouvert.
  c2.panne = true; await gagner(q, 5); await q.click('#oui'); assert.ok(!/compte/i.test(await q.textContent('#fin h1'))); await q.evaluate(() => menu());
  c2.panne = false; await q.reload(); await pret(q); await attendre(1200); await p.reload(); await p.waitForFunction(() => typeof partie === 'object' && partie.fleurs[5] === 3, null, { timeout: 8000 });
  await q.evaluate(() => localStorage.removeItem('xlndr_compte_v1')); await q.reload(); await pret(q); await q.evaluate(() => presenter(6)); assert.ok(!/compte/i.test(await q.textContent('#fin h1')), 'un téléphone déjà connecté reste ouvert');
  console.log('✅ panne et hors ligne sans perte');

  // 4. Ancienne adresse : la partie, le vote et le refus de la mesure passent ; rien n'est perdu ni remplacé.
  if (relais) {
    const [c4, r] = await contexte('Pixel 5'); let envois = 0; r.on('request', q => { if (/donnees\/envoi/.test(q.url())) envois++; });
    await c4.addInitScript(() => { if (location.origin === 'https://xlndr.github.io') { localStorage.setItem('fleurs-de-resistance-v1', '{"fleurs":[3,2,1,3,0,1]}'); localStorage.setItem('fleurs-de-resistance-vote', 'potager-libre'); localStorage.setItem('xlndr-n1-fleurs-de-resistance', 'non'); } });
    await r.goto(ANCIEN + '/xlndrlab-fleurs-de-resistance/'); await r.waitForURL(u => u.origin === SITE); await pret(r);
    assert.strictEqual(await fleurs(r), '321301'); assert.strictEqual(new URL(r.url()).hash, ''); assert.strictEqual(await r.locator('#xn1').count(), 0, 'le refus vaut ici aussi');
    assert.deepStrictEqual(await r.evaluate(() => [localStorage.getItem('fleurs-de-resistance-vote'), localStorage.getItem('xlndr-labo-fleurs-de-resistance')]), ['potager-libre', null]);
    await gagner(r, 1); await r.goto(ANCIEN + '/xlndrlab-fleurs-de-resistance/'); await r.waitForURL(u => u.origin === SITE); await pret(r); assert.strictEqual(await fleurs(r), '331301', 'revenir par l’ancien lien ne fait rien reculer'); assert.strictEqual(envois, 0);
    await r.evaluate(() => presenter(5)); assert.ok(!/compte/i.test(await r.textContent('#fin p')), 'un niveau déjà gagné se rejoue sans compte');
    await r.evaluate(() => presenter(6)); assert.match(await r.textContent('#fin h1'), /La suite avec ton compte/);
    await r.goto(SITE + '/#partie=<script>.x.'); await r.reload(); await pret(r); assert.strictEqual(await fleurs(r), '331301');
    assert.deepStrictEqual(c4.errs, []); console.log('✅ page relais');
  }
  assert.deepStrictEqual([c1.errs, c2.errs], [[], []]);
})().then(() => 0, e => { console.error('ÉCHEC', e.stack); return 1; }).then(async c => { nav && await nav.close(); pb && pb.kill(); smtp.close(); process.exit(c); });
