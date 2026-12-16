// Copia Rally Polvareda (la página de descarga + el juego para jugar en el navegador + el APK)
// a publico/rally/, para que el mismo servidor de Cumbión lo muestre en https://dominio/rally/
// Uso:  node preparar-rally.js
// El instalador de PC (116 MB) NO va acá: no entra en GitHub. Se sube aparte (ver LEEME.md).
const fs = require('fs');
const path = require('path');

const RALLY = path.join(__dirname, '..', '..', 'Python', 'aseto corsa rally');
const DST = path.join(__dirname, 'publico', 'rally');
fs.rmSync(DST, { recursive: true, force: true });
fs.mkdirSync(path.join(DST, 'assets'), { recursive: true });

// página de descarga
fs.copyFileSync(path.join(RALLY, 'descarga', 'index.html'), path.join(DST, 'index.html'));
fs.copyFileSync(path.join(RALLY, 'assets', 'logo.png'), path.join(DST, 'logo.png'));
for (const f of fs.readdirSync(path.join(RALLY, 'assets'))) if (/^(shot-.*\.jpg|cumbion\.png)$/.test(f)) fs.copyFileSync(path.join(RALLY, 'assets', f), path.join(DST, 'assets', f));
// APK (1,5 MB: entra bien en GitHub)
fs.copyFileSync(path.join(RALLY, 'Rally-Polvareda.apk'), path.join(DST, 'Rally-Polvareda.apk'));
// el juego para "Jugar ahora"
const J = path.join(DST, 'jugar');
fs.mkdirSync(J, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js']) fs.copyFileSync(path.join(RALLY, f), path.join(J, f));
fs.cpSync(path.join(RALLY, 'vendor'), path.join(J, 'vendor'), { recursive: true });
fs.mkdirSync(path.join(J, 'assets'), { recursive: true });
for (const f of ['icon-192.png', 'icon-512.png', 'logo.png']) fs.copyFileSync(path.join(RALLY, 'assets', f), path.join(J, 'assets', f));
// modelos 3D de decorado (Kenney, CC0)
fs.cpSync(path.join(RALLY, 'assets', 'kenney'), path.join(J, 'assets', 'kenney'), { recursive: true });
// carrocerías hechas en Blender
fs.cpSync(path.join(RALLY, 'assets', 'modelos'), path.join(J, 'assets', 'modelos'), { recursive: true });

let total = 0; const sumar = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) sumar(p); else total += fs.statSync(p).size; } };
sumar(DST);
console.log(`Listo: Rally Polvareda copiado en publico/rally (${(total / 1048576).toFixed(1)} MB)`);
