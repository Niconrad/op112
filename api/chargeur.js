// ═══════════════════════════════════════════════════════════════════════════
//  Chargeur des référentiels CLTOOLS (à copier tel quel dans chaque script)
//  Besoin dans l'en-tête Tampermonkey : @grant GM.getValue, @grant GM.setValue
//  Usage : const vehicles = await cltData('vehicles');   // → objet "data" du fichier
// ═══════════════════════════════════════════════════════════════════════════
const CLT_DATA_BASE = 'https://raw.githubusercontent.com/Niconrad/op112/main/api/';   // adresse publique des fichiers
const CLT_DATA_TTL = 24 * 3600 * 1000;    // une lecture par jour au plus
const _cltDataMem = {};
async function cltData(name) {
  if (_cltDataMem[name]) return _cltDataMem[name];
  const key = 'clt_api_' + name;
  let cached = null;
  try { cached = JSON.parse(await GM.getValue(key) || 'null'); } catch (e) { /* ignore */ }
  if (cached && Date.now() - cached.at < CLT_DATA_TTL) return (_cltDataMem[name] = cached.data);
  try {
    const r = await fetch(CLT_DATA_BASE + name + '.json', { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const json = await r.json();
    if (!json || !json.meta || !json.data) throw new Error('format inattendu');
    await GM.setValue(key, JSON.stringify({ at: Date.now(), version: json.meta.version, data: json.data }));
    return (_cltDataMem[name] = json.data);
  } catch (e) {
    // Hors ligne ou fichier indisponible : on garde la dernière copie connue, même ancienne
    if (cached) { console.warn(`[CLTOOLS] Référentiel ${name} : copie du ${new Date(cached.at).toLocaleDateString('fr-FR')} utilisée (${e.message})`); return (_cltDataMem[name] = cached.data); }
    throw new Error(`Référentiel ${name} indisponible (${e.message})`);
  }
}
