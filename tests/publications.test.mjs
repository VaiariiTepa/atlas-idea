import test from 'node:test';
import assert from 'node:assert/strict';
import {validPublication,publicDocuments} from '../assets/publications.mjs';
const file={ideaId:'fixture',version:'1.0.0',category:'L01',title:'Test technique',format:'pdf',path:'publications/fixture/1.0.0/document.pdf',approved:true,bytes:12,sha256:'a'.repeat(64)};
test('public document path restricted to approved same-origin files',()=>{assert.equal(validPublication(file),true);for(const path of ['https://example.invalid/x.pdf','../private.pdf','publications/fixture/1.0.0/../x.pdf','publications/fixture/1.0.0/x%2f.pdf','publications/fixture/1.0.0/x.pdf?x','publications/fixture/1.0.0/x.html'])assert.equal(validPublication({...file,path}),false);assert.equal(validPublication({...file,approved:false}),false)});
test('index rejects unknown ideas and duplicate paths',()=>{assert.deepEqual(publicDocuments([file],[]),[]);assert.deepEqual(publicDocuments([file,file],[{id:'fixture'}]),[file]);assert.deepEqual(publicDocuments(null,[]),[])});
