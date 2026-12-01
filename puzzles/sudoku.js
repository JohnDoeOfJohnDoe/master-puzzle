(()=>{'use strict';
const $=id=>document.getElementById(id);
const slotPositions=[1,12,36,60,0];
const seed=[0,0,0,0,7,0,0,0,0,6,0,0,0,9,5,0,0,0,0,9,8,0,0,0,0,6,0,8,0,0,0,6,0,0,0,3,0,0,0,8,0,3,0,0,1,7,0,0,0,2,0,0,0,6,0,6,0,0,0,0,0,8,0,0,0,0,4,1,9,0,0,5,0,0,0,0,8,0,0,7,9];
const storageKey='master-puzzle:P002';
const peers=Array.from({length:81},(_,i)=>Array.from({length:81},(_,j)=>j).filter(j=>j!==i&&(Math.floor(i/9)===Math.floor(j/9)||i%9===j%9||(Math.floor(i/27)===Math.floor(j/27)&&Math.floor(i%9/3)===Math.floor(j%9/3)))));
let available=false,activated=false,selected=null,values=seed.slice(),givens=seed.slice(),cells=[],showConflicts=false;
const getP001Key=()=>found.size===puzzle.words.length?key:null;
function applyKey(code){givens=seed.slice();slotPositions.forEach((p,i)=>{givens[p]=Number(code[i]);});values=givens.slice();activated=true;selected=null;showConflicts=false;}
function valid(a){return a.length===81&&a.every((v,i)=>Number.isInteger(v)&&v>=1&&v<=9&&(!givens[i]||v===givens[i])&&!peers[i].some(j=>a[j]===v));}
function output(){return {type:'safe-columns',value:Array.from({length:9},(_,i)=>values[i*10]).join(''),coordinates:Array.from({length:9},(_,i)=>[i+1,values[i*10]])};}
function state(){return {schemaVersion:1,puzzleId:'P002',activated,values:values.slice(),completed:activated&&valid(values),...(activated&&valid(values)?{output:output(),nextPuzzleId:'P003'}:{})};}
function save(){if(!available||!activated)return;try{localStorage.setItem(storageKey,JSON.stringify(state()));}catch(e){$('sudoku-save').textContent='Browser storage unavailable. Keep your completed key manually.';}}
function restore(){try{const old=JSON.parse(localStorage.getItem(storageKey)||'null');if(!old||old.schemaVersion!==1||old.puzzleId!=='P002'||!old.activated)return;applyKey(getP001Key());if(Array.isArray(old.values)&&old.values.length===81&&old.values.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=9&&(!givens[i]||v===givens[i])))values=old.values.slice();}catch(e){$('sudoku-save').textContent='Browser storage unavailable.';}}
function navigate(id){const isSudoku=id==='P002'&&available;$('p001-view').hidden=isSudoku;$('p002-view').hidden=!isSudoku;$('nav-p001').setAttribute('aria-pressed',String(!isSudoku));$('nav-p002').setAttribute('aria-pressed',String(isSudoku));if(isSudoku)render();}
function sync(){const was=available;available=Boolean(getP001Key());$('nav-p002').disabled=!available;$('nav-p002').textContent=available?'002 · Sudoku':'002 · Sudoku (locked)';$('open-sudoku').hidden=!available;if(!available){activated=false;values=seed.slice();givens=seed.slice();selected=null;showConflicts=false;navigate('P001');}else if(!was){restore();render();}}
function say(s){$('sudoku-status').textContent=s;}
function render(){const complete=activated&&valid(values);$('sudoku-key-form').hidden=activated;$('sudoku-controls').hidden=!activated;$('sudoku-result').hidden=!complete;$('sudoku-reset').disabled=!activated;$('sudoku-check').disabled=!activated||complete;
const conflicts=new Set();if(showConflicts)values.forEach((v,i)=>{if(v&&peers[i].some(j=>values[j]===v))conflicts.add(i);});
cells.forEach((b,i)=>{const slot=slotPositions.indexOf(i);b.textContent=(!activated&&slot>=0)?'K'+(slot+1):values[i]||'';b.classList.toggle('given',!!givens[i]);b.classList.toggle('key-cell',slot>=0);b.classList.toggle('chosen',selected===i);b.classList.toggle('conflict',conflicts.has(i));b.setAttribute('aria-label','Row '+(Math.floor(i/9)+1)+', column '+(i%9+1)+': '+(values[i]||(!activated&&slot>=0?'key slot '+(slot+1):'empty'))+(givens[i]?', given':''));b.setAttribute('aria-pressed',String(selected===i));});
$('sudoku-count').textContent=activated?values.filter(Boolean).length+' / 81 cells filled':'5 key clues required';
$('sudoku-progress').value=activated?values.filter(Boolean).length:0;
if(complete){$('sudoku-output').textContent=output().value;say('Puzzle 002 complete. Your coordinate key is saved.');}save();}
function choose(i){if(!activated||valid(values))return;selected=i;say(givens[i]?'This clue is fixed. Select an empty or editable cell.':'Selected row '+(Math.floor(i/9)+1)+', column '+(i%9+1)+'.');render();}
function enter(n){if(!activated||selected===null||givens[selected]||valid(values))return;values[selected]=n;showConflicts=false;say(n?'Number entered.':'Cell cleared.');render();}
for(let i=0;i<81;i++){const b=document.createElement('button');b.type='button';b.className='sudoku-cell'+(i%9===2||i%9===5?' right-edge':'')+(Math.floor(i/9)===2||Math.floor(i/9)===5?' bottom-edge':'');b.addEventListener('click',()=>choose(i));$('sudoku-board').append(b);cells.push(b);}
for(let n=1;n<=9;n++){const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-label','Enter '+n);b.addEventListener('click',()=>enter(n));$('sudoku-pad').append(b);}
$('sudoku-clear').addEventListener('click',()=>enter(0));
$('sudoku-key-form').addEventListener('submit',e=>{e.preventDefault();if(!available||activated)return;const code=$('sudoku-key-input').value.trim();if(code!==getP001Key()){say('That key does not match Puzzle 001. Revisit the Word Search.');return;}applyKey(code);say('Five key clues unlocked. Complete the Sudoku.');render();});
$('sudoku-check').addEventListener('click',()=>{if(!activated)return;showConflicts=true;const conflict=values.some((v,i)=>v&&peers[i].some(j=>values[j]===v));say(conflict?'Conflicting entries are marked. Correct them before continuing.':values.includes(0)?'No conflicts so far. Fill the remaining cells.':'Checking solution…');render();});
$('sudoku-reset').addEventListener('click',()=>{if(!activated||!window.confirm('Reset Sudoku entries and its earned coordinate key? The Word Search stays complete.'))return;applyKey(getP001Key());say('Sudoku reset. Your five key clues remain.');render();});
$('sudoku-export').addEventListener('click',()=>{if(!activated||!valid(values))return;const url=URL.createObjectURL(new Blob([JSON.stringify(state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='p002-progression.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('nav-p001').addEventListener('click',()=>navigate('P001'));$('nav-p002').addEventListener('click',()=>navigate('P002'));$('open-sudoku').addEventListener('click',()=>navigate('P002'));
$('p002-view').addEventListener('keydown',e=>{if(!activated||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[1-9]$/.test(e.key)){e.preventDefault();enter(Number(e.key));}else if(e.key==='Backspace'||e.key==='Delete'||e.key==='0'){e.preventDefault();enter(0);}else if(selected!==null&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];const next=selected+d;if(next>=0&&next<81){e.preventDefault();choose(next);cells[next].focus();}}});
document.addEventListener('p001-progress',sync);sync();render();
})();