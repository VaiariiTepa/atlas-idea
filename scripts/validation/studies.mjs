export function calculateFinance(input){
 const errors=[];const {investment,monthlyFixed,unitPrice,unitVariable,scenarios}=input??{};
 if(![investment,monthlyFixed,unitPrice,unitVariable].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error("invalid XPF inputs");
 if(!Array.isArray(scenarios)||!scenarios.length)throw Error("missing scenarios");
 const seen=new Set();return scenarios.map(s=>{
 if(!s||typeof s.name!=="string"||!s.name.trim()||seen.has(s.name)||!Number.isSafeInteger(s.monthlyVolume)||s.monthlyVolume<0)throw Error("invalid scenario");seen.add(s.name);
 const revenue=unitPrice*s.monthlyVolume,variable=unitVariable*s.monthlyVolume,contribution=unitPrice-unitVariable,monthlyNet=revenue-variable-monthlyFixed,annualNet=monthlyNet*12;
 if(![revenue,variable,monthlyNet,annualNet].every(Number.isSafeInteger))throw Error("unsafe arithmetic");
 return {name:s.name,monthlyVolume:s.monthlyVolume,revenue,variable,monthlyFixed,monthlyNet,annualNet,breakEvenUnits:contribution>0?Math.ceil(monthlyFixed/contribution):null,simplePaybackMonths:monthlyNet>0?investment/monthlyNet:null};
 });
}
export function validateStudies(d){
 const errors=[],text=x=>typeof x==="string"&&x.trim().length>0;
 const keys=["territorial","technical","regulatory","environmental","market","implementation","maintenance"];
 for(const k of keys){const o=d.studies?.[k];if(!o||!text(o.analysis)||!text(o.limitations)||!Array.isArray(o.claimIds)||o.claimIds.some(id=>!d.claims?.some(c=>c.id===id)))errors.push("study:"+k)}
 if(!Array.isArray(d.risks)||!d.risks.length)errors.push("risks");else for(const r of d.risks){if(!r||![r.id,r.description,r.mitigation,r.owner,r.residual].every(text)||!["low","medium","high","critical"].includes(r.severity))errors.push("risk")}
 if(![d.experiment?.baseline,d.experiment?.indicator,d.experiment?.threshold,d.experiment?.stopRule,d.experiment?.owner,d.experiment?.method].every(text))errors.push("experiment");
 try{if(d.finance?.currency!=="XPF"||!text(d.finance?.limitations)||!Array.isArray(d.finance?.assumptions)||!d.finance.assumptions.length)throw Error();for(const a of d.finance.assumptions)if(!a||!text(a.field)||!text(a.justification)||!["estimate","hypothesis","verified"].includes(a.kind)||!Array.isArray(a.claimIds)||a.claimIds.some(id=>!d.claims?.some(c=>c.id===id))||(a.kind==="verified"&&!a.claimIds.some(id=>d.claims.some(c=>c.id===id&&c.kind==="fact"&&c.field_evidence?.length))))throw Error();for(const field of ["investment","monthlyFixed","unitPrice","unitVariable","scenarios"])if(!d.finance.assumptions.some(a=>a.field===field))throw Error();calculateFinance(d.finance)}catch{errors.push("finance")}
 return errors;
}
