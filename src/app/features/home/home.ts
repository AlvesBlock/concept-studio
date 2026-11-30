import {Component,signal,afterNextRender} from '@angular/core';
import {RouterLink} from '@angular/router';
@Component({selector:'app-home',standalone:true,imports:[RouterLink],templateUrl:'./home.html',styleUrl:'./home.scss'})
export class Home {
 readonly maps=signal<{id:string;title:string}[]>([]);
 readonly step=signal(0);
 readonly demoSteps=[{title:'Comece com um conceito',description:'Escolha a ideia central do seu mapa.'},{title:'Crie uma proposição',description:'Use uma expressão de ligação para explicar a relação.'},{title:'Expanda as ideias',description:'Acrescente conceitos e construa novas relações.'},{title:'Dê forma ao conhecimento',description:'Organize, personalize e exporte o resultado.'}];
 constructor(){afterNextRender(()=>{try{const raw=JSON.parse(localStorage.getItem('concept-studio.documents.v1')??'{}');this.maps.set(Object.values(raw).filter((m:any)=>m&&typeof m.id==='string'&&typeof m.title==='string').map((m:any)=>({id:m.id,title:m.title})));}catch{this.maps.set([]);}});}
 next(){this.step.update(n=>(n+1)%this.demoSteps.length);}
}
