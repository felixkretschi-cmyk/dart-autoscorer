// Copies the web app from the repository root into www/ for the native app.
import {cpSync, mkdirSync, rmSync} from 'node:fs';
const root = new URL('../', import.meta.url), www = new URL('./www/', import.meta.url);
rmSync(www, {recursive: true, force: true});
mkdirSync(www, {recursive: true});
for (const f of ['index.html', 'manifest.webmanifest']) cpSync(new URL(f, root), new URL(f, www));
for (const d of ['fonts', 'icons']) cpSync(new URL(d + '/', root), new URL(d + '/', www), {recursive: true});
console.log('web app copied to www/');
