'use strict';
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const hindCredit=s=>Math.min(2,sum(s.hind));
const edgeBudget=s=>1+hindCredit(s);
const level=(s,k)=>1+(s.bg[k]||0)+(s.skills[k]||0)+advCount(s,"skill",k);
const wounds=s=>[Math.max(1,s.attrs[2]-(hindLevel(s,'Fragile Physique')===2?1:0)),2,1,1];
function allowance(s){let a=JTTA.rules.wealth[s.wealth].slice();let e=s.exchangeE,c=s.exchangeC;return [a[0]===null?null:a[0]+2*c,a[1]+2*e-c,a[2]-e,a[3]];}
function equipmentCounts(s){return ['Trivial','Common','Expensive','Luxury'].map(k=>s.gear.filter(x=>x.cost===k&&!x.issued).length)}
function issues(s){let a=[];if(s.mode!=='random'&&sum(s.attrs)!==Number(s.mode))a.push('Assign all Attribute points.');if(s.mode==='random'&&(!s.rolled.length||s.attrs.slice().sort().join()!==s.rolled.slice().sort().join()))a.push('Generate and assign random Attributes.');if(!s.background||sum(s.bg)!==xfBudget(s))a.push('Choose a Background and assign all Background points.');if(xfGeneral(s)!==7)a.push('Assign 7 general Skill Points.');if(sum(s.edges)!==edgeBudget(s))a.push('Spend all Edge Points.');if(!s.name.trim())a.push('Enter a character name.');if(!validAdvancement(s))a.push('Resolve invalid advancement purchases.');let lim=allowance(s);if(equipmentCounts(s).some((n,i)=>lim[i]!==null&&n>lim[i]))a.push('Equipment allowance exceeded.');if(s.wealth==='Military'&&s.gear.some(x=>['Expensive','Luxury'].includes(x.cost)&&!x.issued))a.push('Military Expensive and Luxury equipment must be issued or GM-approved separately.');if(s.gear.some(x=>x.cost==='Priceless'&&!x.issued))a.push('Priceless equipment requires GM assignment; mark it issued.');if(s.wealth==='Military'&&s.gear.filter(x=>x.cost==='Expensive'&&x.issued).length>2)a.push('Review issued Expensive equipment with GM.');return a.concat(xfIssues(s));}

const wealthOrder=['Survival','Standard','Prosperous','Wealthy'];
const advCount=(s,type,key)=> (s.advancement||[]).filter(x=>x.type===type&&(key===undefined||x.key===key)).length;
const xpAvailable=s=>s.experience-1-s.advancement.filter(x=>x.type!=='wealthDown').length;
const edgeLevel=(s,k)=>(s.edges[k]||0)+advCount(s,'edge',k);
const effectiveEdges=s=>Object.fromEntries(JTTA.edges.map(e=>[e.name,edgeLevel(s,e.name)]).filter(x=>x[1]));
const effectiveWealth=s=>s.wealth==='Military'?'Military':wealthOrder[Math.min(3,wealthOrder.indexOf(s.wealth)+advCount(s,'wealth')-advCount(s,'wealthDown'))];
function canAdvance(s,type,key){if(type==='wealthDown')return key===''&&s.wealth!=='Military'&&effectiveWealth(s)!=='Survival';if(xpAvailable(s)<=0)return false;if(type==='discipline')return xfActive(s,key)&&xfRank(s,key)<5;if(type==='power')return xfCanPower(s,key);if(type==='skill')return JTTA.skills.some(x=>x.name===key)&&level(s,key)<5;if(type==='edge'){let e=JTTA.edges.find(x=>x.name===key),n=edgeLevel(s,key);return !!e&&n<2&&(n===1||e.description.includes('Character Creation or Advancement'));}return type==='wealth'&&key===''&&s.wealth!=='Military'&&effectiveWealth(s)!=='Wealthy';}
function validAdvancement(s){let a={...s,advancement:[]};for(const x of s.advancement){if(!x||!canAdvance(a,x.type,x.key))return false;a.advancement.push(x);}return true;}

const hindLevel=(s,k)=>(s.hind[k]||0)+(s.acquiredHind?.[k]||0);
const effectiveHind=s=>Object.fromEntries(JTTA.hindrances.map(h=>[h.name,hindLevel(s,h.name)]).filter(x=>x[1]));

// Preserve the longest valid prefix of advancement history at the new level.
function planExperienceChange(s, experience){
    const candidate={...s,experience,advancement:s.advancement.slice()};
    const removed=[];
    while(!validAdvancement(candidate)&&candidate.advancement.length){
        removed.push(candidate.advancement.pop());
    }
    return {advancement:candidate.advancement,removed};
}
