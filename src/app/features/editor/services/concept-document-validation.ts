import type { StudioDocument } from '../../../core/document/studio-document.model';
const obj = (v: unknown): v is Record<string,unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const str = (v: unknown): v is string => typeof v === 'string' && v.length <= 10000;
const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= 1e7;
const color = (v: unknown) => typeof v === 'string' && /^(#[0-9a-f]{6}|none|transparent)$/i.test(v);
export function isConceptDocument(v: unknown): v is StudioDocument<{focusQuestion:string}> {
  if (!obj(v) || v['schemaVersion'] !== 1 || v['type'] !== 'concept-map' || !str(v['id']) || !str(v['title'])) return false;
  const meta=v['metadata'], nodes=v['nodes'], edges=v['edges'];
  if (!obj(meta) || !str(meta['focusQuestion']) || !Array.isArray(nodes) || !Array.isArray(edges) || nodes.length>3000 || edges.length>10000) return false;
  const ids=new Map<string,string>();
  for (const n of nodes) {
    if (!obj(n) || !str(n['id']) || !n['id'] || ids.has(n['id']) || !str(n['label']) || (n['type']!=='concept' && n['type']!=='linking_phrase' && n['type']!=='comment')) return false;
    const p=n['position'],s=n['size'],style=n['style'];
    if (!obj(p)||!num(p['x'])||!num(p['y'])||!obj(s)||!num(s['width'])||!num(s['height'])||s['width']<=0||s['height']<=0) return false;
    if (style!==undefined && (!obj(style)||!color(style['fill'])||!color(style['stroke'])||!num(style['fontSize'])||style['fontSize']<8||style['fontSize']>48)) return false;
    if(obj(style)&&((style['textColor']!==undefined&&!color(style['textColor']))||(style['bold']!==undefined&&typeof style['bold']!=='boolean')))return false;
    ids.set(n['id'],n['type']);
  }
  const pairs=new Set<string>();
  for (const e of edges) {
    if (!obj(e)||!str(e['id'])||!e['id']||ids.has(e['id'])||!str(e['source'])||!str(e['target'])||!ids.has(e['source'])||!ids.has(e['target'])||(ids.get(e['source'])===ids.get(e['target']) && !(e['direct']===true && ids.get(e['source'])==='concept' && e['source']!==e['target']))||ids.get(e['source'])==='comment'||ids.get(e['target'])==='comment') return false;
    if(e['vertices']!==undefined&&(!Array.isArray(e['vertices'])||e['vertices'].length>100||!e['vertices'].every(p=>obj(p)&&num(p['x'])&&num(p['y']))))return false;
    for(const key of ['sourceSide','targetSide'])if(e[key]!==undefined&&!['center','left','right','top','bottom'].includes(String(e[key])))return false;
    if(e['strokeColor']!==undefined&&(typeof e['strokeColor']!=='string'||!/^#[0-9a-f]{6}$/i.test(e['strokeColor'])))return false;
    if(e['strokeWidth']!==undefined&&(!num(e['strokeWidth'])||e['strokeWidth']<0.5||e['strokeWidth']>8))return false;
    for(const key of ['arrow','dashed','direct','orthogonal'])if(e[key]!==undefined&&typeof e[key]!=='boolean')return false;
    const pair=JSON.stringify([e['source'],e['target']]); if(pairs.has(pair))return false;
    pairs.add(pair); ids.set(e['id'],'edge');
  }
  return edges.every(e=>ids.get(e.source)!=='edge' && ids.get(e.target)!=='edge');
}
