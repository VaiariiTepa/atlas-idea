// Garde préparatoire, pas un moteur de production. Ne génère aucune idée.
import {readFile,readdir} from 'node:fs/promises';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
const args=process.argv.slice(2);
if(args.some(a=>a!=='--check'))throw Error('Argument inconnu');
const emptyArray=async p=>{const data=JSON.parse(await read(p));if(!Array.isArray(data)||data.length)throw Error('Publication verrouillée : '+p);};
await emptyArray('data/catalogue.json');
await emptyArray('data/publications.json');
if((await read('content/portefeuille.txt')).trim())throw Error('Portefeuille non vide');
for(const name of ['provenance','lectures','revues']){
 const o=JSON.parse(await read('content/'+name+'.json'));
 if(!o||Array.isArray(o)||typeof o!=='object'||Object.keys(o).length)throw Error('Registre non vide : '+name);
}
const files=await readdir(new URL('../publications/',import.meta.url));
if(files.length!==1||files[0]!=='README.md')throw Error('Fichiers publics non autorisés');
console.log('Verrou actif : 0 idée, 0 document publié.');
