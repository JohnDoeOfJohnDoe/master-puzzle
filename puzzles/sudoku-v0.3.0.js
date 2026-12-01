(()=>{'use strict';
const $=id=>document.getElementById(id);
const slotPositions=[1,12,36,60,0];
const seed=[0,0,0,0,7,0,0,0,0,6,0,0,0,9,5,0,0,0,0,9,8,0,0,0,0,6,0,8,0,0,0,6,0,0,0,3,0,0,0,8,0,3,0,0,1,7,0,0,0,2,0,0,0,6,0,6,0,0,0,0,0,8,0,0,0,0,4,1,9,0,0,5,0,0,0,0,8,0,0,7,9];
const storageKey='master-puzzle:P002';
const peers=Array.from({length:81},(_,i)=>Array.from({length:81},(_,j)=>j).filter(j=>j!==i&&(Math.floor(i/9)===Math.floor(j/9)||i%9===j%9||(Math.floor(i/27)===Math.floor(j/27)&&Math.floor(i%9/3)===Math.floor(j%9/3)))));

const digits=[1,2,3,4,5,6,7,8,9];
const getP001Key=()=>found.size===puzzle.words.length?key:null;
const freshNotes=()=>Array(81).fill(0);
let available=false,activated=false,selected=null,values=seed.slice(),givens=seed.slice(),solution=null,cells=[],pad=[],notes=freshNotes(),history=[],mistakes=0,hints=3,seconds=0,paused=false,noteMode=false;
const complete=()=>activated&&values.every((v,i)=>v===solution[i]);
const candidates=(a,i)=>digits.filter(n=>!peers[i].some(j=>a[j]===n));
function solve(a){let best=-1,opts=null;for(let i=0;i<81;i++)if(!a[i]){const c=candidates(a,i);if(!c.length)return null;if(!opts||c.length<opts.length){best=i;opts=c;}}if(best<0)return a.slice();for(const n of opts){a[best]=n;const s=solve(a);a[best]=0;if(s)return s;}return null;}
function applyKey(code){givens=seed.slice();slotPositions.forEach((p,i)=>givens[p]=Number(code[i]));solution=solve(givens.slice());if(!solution)throw Error('Invalid Sudoku givens');values=givens.slice();activated=true;selected=null;notes=freshNotes();history=[];mistakes=0;hints=3;seconds=0;paused=false;noteMode=false;}
function output(){return {type:'safe-columns',value:Array.from({length:9},(_,i)=>values[i*10]).join(''),coordinates:Array.from({length:9},(_,i)=>[i+1,values[i*10]])};}
window.getP002CoordinateKey=()=>complete()?output().value:null;
function state(){return {schemaVersion:1,puzzleId:'P002',activated,values:values.slice(),notes:notes.slice(),mistakes,hints,seconds,completed:complete(),...(complete()?{output:output(),nextPuzzleId:'P003'}:{})};}
function save(){if(!available||!activated)return;try{localStorage.setItem(storageKey,JSON.stringify(state()));}catch(e){$('sudoku-save').textContent='Browser storage unavailable. Keep your key manually.';}}
function restore(){try{const old=JSON.parse(localStorage.getItem(storageKey)||'null');if(!old||old.schemaVersion!==1||old.puzzleId!=='P002'||!old.activated)return;applyKey(getP001Key());if(Array.isArray(old.values)&&old.values.length===81&&old.values.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=9&&(!givens[i]||v===givens[i])))values=old.values.slice();
if(Array.isArray(old.notes)&&old.notes.length===81&&old.notes.every(v=>Number.isInteger(v)&&v>=0&&v<=511))notes=old.notes.map((v,i)=>values[i]?0:v);
if(Number.isSafeInteger(old.mistakes)&&old.mistakes>=0)mistakes=old.mistakes;
if(Number.isInteger(old.hints)&&old.hints>=0&&old.hints<=3)hints=old.hints;
if(Number.isSafeInteger(old.seconds)&&old.seconds>=0)seconds=old.seconds;
say(complete()?'Completed Sudoku restored.':'Saved Sudoku restored. Incorrect entries, if any, are marked.');
}catch(e){$('sudoku-save').textContent='Browser storage unavailable.';}}
function navigate(id){$('p003-view').hidden=true;$('nav-p003').setAttribute('aria-pressed','false');const isSudoku=id==='P002'&&available;$('p001-view').hidden=isSudoku;$('p002-view').hidden=!isSudoku;$('nav-p001').setAttribute('aria-pressed',String(!isSudoku));$('nav-p002').setAttribute('aria-pressed',String(isSudoku));if(isSudoku)render();}
function sync(){const was=available;available=Boolean(getP001Key());$('nav-p002').disabled=!available;$('nav-p002').textContent=available?'002 · Sudoku':'002 · Sudoku (locked)';$('open-sudoku').hidden=!available;if(!available){activated=false;solution=null;values=seed.slice();givens=seed.slice();notes=freshNotes();history=[];selected=null;paused=false;navigate('P001');}else if(!was){restore();render();}}
function say(s){$('sudoku-status').textContent=s;}
function clock(){const m=Math.floor(seconds/60),s=seconds%60;$('sudoku-time').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
function render(){const done=complete(),playing=activated&&!paused&&!done,editable=playing&&selected!==null&&!givens[selected];
$('sudoku-key-form').hidden=activated;$('sudoku-controls').hidden=!activated;$('sudoku-result').hidden=!done;$('sudoku-reset').disabled=!activated;$('sudoku-check').disabled=!playing;$('sudoku-undo').disabled=!playing||!history.length;$('sudoku-clear').disabled=!editable;$('sudoku-notes').disabled=!playing;$('sudoku-notes').setAttribute('aria-pressed',String(noteMode));$('sudoku-notes').textContent=noteMode?'Notes: ON':'Notes: OFF';$('sudoku-hint').disabled=!playing||!hints;$('sudoku-hint').textContent='Hint ('+hints+')';$('sudoku-pause').disabled=!activated||done;$('sudoku-pause').textContent=paused?'Resume':'Pause';$('sudoku-mistakes').textContent=String(mistakes);$('sudoku-paused').hidden=!paused;$('sudoku-board').classList.toggle('paused',paused);clock();
const picked=selected===null?0:values[selected];
cells.forEach((b,i)=>{const slot=slotPositions.indexOf(i),v=values[i];b.replaceChildren();if(!activated&&slot>=0)b.textContent='K'+(slot+1);else if(v)b.textContent=String(v);else if(notes[i]){const wrap=document.createElement('span');wrap.className='pencil-grid';digits.forEach(n=>{const s=document.createElement('span');s.textContent=notes[i]&(1<<(n-1))?String(n):'';wrap.append(s);});b.append(wrap);}
b.classList.toggle('given',!!givens[i]);b.classList.toggle('key-cell',slot>=0);b.classList.toggle('chosen',selected===i);b.classList.toggle('related',selected!==null&&peers[selected].includes(i));b.classList.toggle('matching',!!picked&&v===picked);b.classList.toggle('wrong',activated&&!!v&&!givens[i]&&v!==solution[i]);b.classList.toggle('player-value',!!v&&!givens[i]);b.disabled=!activated||paused;b.setAttribute('aria-label','Row '+(Math.floor(i/9)+1)+', column '+(i%9+1)+': '+(v||(!activated&&slot>=0?'key slot '+(slot+1):notes[i]?'notes '+digits.filter(n=>notes[i]&(1<<(n-1))).join(', '):'empty'))+(givens[i]?', given':'')+(activated&&v&&!givens[i]&&v!==solution[i]?', incorrect':''));b.setAttribute('aria-pressed',String(selected===i));});
pad.forEach((b,i)=>{const n=i+1,remaining=9-values.filter((v,j)=>v===n&&activated&&v===solution[j]).length;b.disabled=!editable||remaining===0;b.classList.toggle('number-complete',remaining===0);b.lastElementChild.textContent=activated?String(remaining):'';b.setAttribute('aria-label','Enter '+n+', '+remaining+' remaining');});
$('sudoku-count').textContent=activated?values.filter((v,i)=>v&&v===solution[i]).length+' / 81 correct cells':'5 key clues required';$('sudoku-progress').value=activated?values.filter((v,i)=>v&&v===solution[i]).length:0;
if(done){$('sudoku-output').textContent=output().value;say('Puzzle 002 complete. Your coordinate key is saved.');}save();document.dispatchEvent(new Event('p002-progress'));}
function choose(i){if(!activated||paused||complete())return;selected=i;say(givens[i]?'Fixed clue — select an editable cell to enter a number.':'Row '+(Math.floor(i/9)+1)+', column '+(i%9+1)+' selected.');render();}
function snapshot(){history.push({values:values.slice(),notes:notes.slice(),selected});if(history.length>100)history.shift();}
function place(n){values[selected]=n;notes[selected]=0;if(n===solution[selected])peers[selected].forEach(j=>notes[j]&=~(1<<(n-1)));}
function enter(n){if(!activated||paused||complete()||selected===null||givens[selected])return;
if(n===0){if(!values[selected]&&!notes[selected])return;snapshot();values[selected]=0;notes[selected]=0;say('Cell cleared.');}
else if(noteMode){if(values[selected]){say('Erase the number before adding notes.');return;}snapshot();notes[selected]^=1<<(n-1);say('Pencil note toggled.');}
else{if(values[selected]===n)return;snapshot();place(n);if(n!==solution[selected]){mistakes++;say('That digit is incorrect. Try another or erase it.');}else say('Correct.');}render();}
function hint(){if(!activated||paused||complete()||!hints)return;
const clean=values.map((v,i)=>v===solution[i]?v:0);
let i=selected!==null&&!givens[selected]&&values[selected]!==solution[selected]?selected:-1;
if(i<0)i=clean.findIndex((v,j)=>!v&&candidates(clean,j).length===1);
if(i<0)i=clean.findIndex(v=>!v);
if(i<0)return;snapshot();selected=i;hints--;const c=candidates(clean,i);const n=solution[i];place(n);say(c.length===1?'Hint: '+n+' is the only candidate for this cell.':'Hint: '+n+' is the correct digit for the selected cell.');render();}
for(let i=0;i<81;i++){const b=document.createElement('button');b.type='button';b.className='sudoku-cell'+(i%9===2||i%9===5?' right-edge':'')+(Math.floor(i/9)===2||Math.floor(i/9)===5?' bottom-edge':'');b.addEventListener('click',()=>choose(i));$('sudoku-board').append(b);cells.push(b);}
for(let n=1;n<=9;n++){const b=document.createElement('button');b.type='button';const number=document.createElement('span');number.className='pad-number';number.textContent=String(n);const remaining=document.createElement('small');remaining.className='pad-remaining';b.append(number);b.append(remaining);b.addEventListener('click',()=>enter(n));$('sudoku-pad').append(b);pad.push(b);}
$('sudoku-clear').addEventListener('click',()=>enter(0));
$('sudoku-undo').addEventListener('click',()=>{if(!activated||paused||complete()||!history.length)return;const old=history.pop();values=old.values;notes=old.notes;selected=old.selected;say('Last move undone.');render();});
$('sudoku-notes').addEventListener('click',()=>{if(!activated||paused||complete())return;noteMode=!noteMode;say(noteMode?'Pencil notes enabled.':'Normal number entry enabled.');render();});
$('sudoku-hint').addEventListener('click',hint);
$('sudoku-pause').addEventListener('click',()=>{if(!activated||complete())return;paused=!paused;say(paused?'Paused. Resume to continue.':'Resumed.');render();});
$('sudoku-key-form').addEventListener('submit',e=>{e.preventDefault();if(!available||activated)return;const code=$('sudoku-key-input').value.trim();if(code!==getP001Key()){say('That key does not match Puzzle 001. Revisit the Word Search.');return;}applyKey(code);say('Five key clues unlocked. Complete the Sudoku.');render();});
$('sudoku-check').addEventListener('click',()=>{if(!activated||paused)return;const errors=values.filter((v,i)=>v&&v!==solution[i]).length;say(errors?errors+' incorrect '+(errors===1?'entry is':'entries are')+' marked in red.':values.includes(0)?'All entered numbers are correct. Fill the remaining cells.':'Solution complete.');render();});
$('sudoku-reset').addEventListener('click',()=>{if(!activated||!window.confirm('Reset Sudoku, notes, timer, mistakes and its earned coordinate key? Word Search stays complete. Minesweeper progress is retained but locked until Sudoku is solved again.'))return;applyKey(getP001Key());say('Sudoku reset. Your five key clues remain.');render();});
$('sudoku-export').addEventListener('click',()=>{if(!complete())return;const url=URL.createObjectURL(new Blob([JSON.stringify(state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='p002-progression.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('nav-p001').addEventListener('click',()=>navigate('P001'));$('nav-p002').addEventListener('click',()=>navigate('P002'));$('open-sudoku').addEventListener('click',()=>navigate('P002'));
$('p002-view').addEventListener('keydown',e=>{if(!activated||paused||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[1-9]$/.test(e.key)){e.preventDefault();enter(Number(e.key));}else if(['Backspace','Delete','0'].includes(e.key)){e.preventDefault();enter(0);}else if(selected!==null&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];const next=selected+d;if(next>=0&&next<81){e.preventDefault();choose(next);cells[next].focus();}}});
setInterval(()=>{if(available&&activated&&!paused&&!complete()&&!$('p002-view').hidden&&!document.hidden){seconds++;clock();save();}},1000);
document.addEventListener('p001-progress',sync);sync();render();
})();