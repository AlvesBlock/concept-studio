import {describe,it,expect} from 'vitest';
import {fullAcademicExample} from './full-academic-example';
import {isConceptDocument} from './concept-document-validation';
import {initialSettings,renderPresentation} from './presentation-renderer';
describe('manual geometry',()=>{
 it('validates the full map and preserves all concepts in the original export',()=>{const d=fullAcademicExample();expect(isConceptDocument(d)).toBe(true);const s=initialSettings(d);const svg=renderPresentation(d,s).svg;for(const n of d.nodes.filter(n=>n.type==='concept'))expect(svg).toContain(n.label.split(' ')[0]);expect(svg).toContain('font-weight="bold"');});
 it('accepts explicit direct links and comments',()=>{const d=fullAcademicExample();d.edges.push({id:'direct',source:'root',target:'dados',direct:true});d.nodes.push({id:'note',type:'comment',label:'Nota',position:{x:0,y:0},size:{width:120,height:50}});expect(isConceptDocument(d)).toBe(true);});
 it('rejects non-finite vertices',()=>{const d=fullAcademicExample();d.edges[0].vertices=[{x:Infinity,y:0}];expect(isConceptDocument(d)).toBe(false);});
});