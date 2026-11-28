(function(){
  /* Content source of truth. Every sentence, pronoun and explanation below is the
     original text and must not be edited: only the layout and interaction change. */
  var PAIRS = [
    {id:0,ctx:'School',  s:'___ am in the school library now.',                    a:'I',    type:'personal',
     en:'I is a personal (subject) pronoun. It is the person who does the action and it goes with “am”.',
     es:'I es un pronombre personal sujeto: quien hace la acción. Va con “am”.'},
    {id:1,ctx:'School',  s:'Luis is my classmate. ___ sits next to me.',            a:'he',   type:'personal',
     en:'He replaces “Luis” as the subject of “sits”. We use he for a man or boy.',
     es:'He reemplaza a “Luis” como sujeto de “sits”. Se usa he para un hombre o niño.'},
    {id:2,ctx:'Home',    s:'My parents work in a bank. ___ come home at six.',      a:'they', type:'personal',
     en:'They replaces “my parents” (plural subject). The verb “come” has no -s.',
     es:'They reemplaza a “my parents” (sujeto plural). El verbo “come” no lleva -s.'},
    {id:3,ctx:'Home',    s:'This is ___ backpack. I bought it yesterday.',          a:'my',   type:'possessive',
     en:'My is a possessive adjective: it goes before a noun (“backpack”) and shows it belongs to me.',
     es:'My es un adjetivo posesivo: va antes de un sustantivo (“backpack”) y muestra que es mío.'},
    {id:4,ctx:'Friends', s:'Pedro lost ___ keys at the park.',                      a:'his',  type:'possessive',
     en:'His shows the keys belong to Pedro. It goes before the noun “keys”.',
     es:'His indica que las llaves son de Pedro. Va antes del sustantivo “keys”.'},
    {id:5,ctx:'Friends', s:'I bought this pencil, so it is ___.',                   a:'mine', type:'possessive',
     en:'Mine is a possessive pronoun. It replaces “my pencil”, so no noun comes after it.',
     es:'Mine es un pronombre posesivo. Reemplaza a “my pencil”, por eso no lleva sustantivo después.'},
    {id:6,ctx:'Home',    s:'My brother and I painted this room. It is ___.',        a:'ours', type:'possessive',
     en:'Ours replaces “our room” and shows it belongs to my brother and me.',
     es:'Ours reemplaza a “our room” y muestra que es de mi hermano y mío.'},
    {id:7,ctx:'Friends', s:'Tom is my neighbor. I often help ___ with homework.',   a:'him',  type:'object',
     en:'Him is an object pronoun: it receives the action of “help”. It refers to Tom.',
     es:'Him es un pronombre de objeto: recibe la acción de “help”. Se refiere a Tom.'},
    {id:8,ctx:'School',  s:'Ms. Lopez is a great teacher. We thank ___ every day.', a:'her',  type:'object',
     en:'Her is an object pronoun for a woman. It receives the action of “thank”.',
     es:'Her es un pronombre de objeto para una mujer. Recibe la acción de “thank”.'},
    {id:9,ctx:'Home',    s:'My sister and I are late. Dad drives ___ to school.',   a:'us',   type:'object',
     en:'Us is an object pronoun: it replaces “my sister and I” after the verb “drives”.',
     es:'Us es un pronombre de objeto: reemplaza a “my sister and I” después del verbo “drives”.'}
  ];
  var KIND = {personal:'Personal', possessive:'Possessive', object:'Object'};
  /* A sentence and its pronoun share one situation, so each lane always holds whole pairs. */
  var LANES = ['School','Home','Friends'];

  var boardEl = document.getElementById('board');
  var banner  = document.getElementById('banner');
  var countEl = document.getElementById('count');
  var scoreEl = document.getElementById('score');
  var noteEl  = document.getElementById('note');
  var overEl  = document.getElementById('over');
  var p1btn   = document.getElementById('p1btn'), p2btn = document.getElementById('p2btn');
  var n1wrap  = document.getElementById('n1wrap');
  var nplayers = 2;

  var lanes, lanesEls, players, cur, flipped, lock, turns, over, timers = [];

  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function later(fn,ms){var t=setTimeout(fn,ms);timers.push(t);}
  function say(html,cls){banner.className='banner '+(cls||'info');banner.querySelector('.msg').innerHTML=html;}

  function sentenceHTML(p,filled){
    var blank='<span class="blank'+(filled?' filled':'')+'">'+(filled?esc(p.a):'&nbsp;&nbsp;&nbsp;')+'</span>';
    return esc(p.s).replace('___','\u0000').split('\u0000').join(blank);
  }

  function laneIndex(ctx){return LANES.indexOf(ctx);}
  function laneCount(ctx){return PAIRS.filter(function(p){return p.ctx===ctx;}).length;}

  function buildDeck(){
    var byLane=[[],[],[]];
    PAIRS.forEach(function(p){
      var L=laneIndex(p.ctx);
      byLane[L].push({kind:'sentence',pair:p.id});
      byLane[L].push({kind:'pronoun',pair:p.id});
    });
    /* the two wildcards keep their original meaning; they land in the first and last lane */
    byLane[0].push({kind:'wild',wild:'extra'});
    byLane[LANES.length-1].push({kind:'wild',wild:'lose'});
    byLane.forEach(function(cards){
      cards.forEach(function(c){c.up=false;c.held=false;c.gone=false;c.owner=-1;});
      shuffle(cards);
    });
    return byLane;
  }

  function faceHTML(c){
    if(c.kind==='wild'){
      var extra=c.wild==='extra';
      return '<div class="face front wildf"><span class="star" aria-hidden="true">'+(extra?'+1':'−1')+'</span>'+
             '<span class="big">'+(extra?'Extra Turn':'Lose a Pair')+'</span><span class="kind">Wildcard</span></div>';
    }
    var p=PAIRS[c.pair];
    if(c.kind==='sentence'){
      return '<div class="face front sent '+p.type+'"><span class="ctx">'+p.ctx+'</span>'+
             '<span class="txt"><span>'+sentenceHTML(p,false)+'</span></span></div>';
    }
    return '<div class="face front pro '+p.type+'"><span class="big">'+esc(p.a)+'</span>'+
           '<span class="kind">'+KIND[p.type]+'</span></div>';
  }

  function label(c,i,lane){
    if(c.gone) return 'Card '+(i+1)+' in '+lane+', used wildcard';
    if(!c.up) return 'Card '+(i+1)+' in '+lane+', face down';
    if(c.kind==='wild') return 'Wildcard: '+(c.wild==='extra'?'Extra Turn':'Lose a Pair');
    var p=PAIRS[c.pair];
    return c.kind==='sentence' ? 'Sentence: '+p.s.replace('___','blank') : 'Pronoun: '+p.a+', '+KIND[p.type];
  }

  function build(){
    boardEl.innerHTML='';
    lanesEls = LANES.map(function(ctx,L){
      var sec=document.createElement('section');
      sec.className='lane';
      sec.setAttribute('aria-label',ctx+' cards');
      sec.innerHTML='<div class="lane-h"><h2>'+ctx+'</h2>'+
                    '<div class="bar" aria-hidden="true"><i></i></div>'+
                    '<span class="n">0/'+laneCount(ctx)+'</span></div>'+
                    '<div class="grid"></div><ul class="found"></ul>';
      boardEl.appendChild(sec);
      var grid=sec.querySelector('.grid');
      var els=lanes[L].map(function(c,i){
        var slot=document.createElement('div'); slot.className='slot';
        var b=document.createElement('button'); b.type='button'; b.className='card';
        b.innerHTML='<div class="face back" aria-hidden="true"><span>Aa</span></div>'+faceHTML(c);
        b.addEventListener('click',function(){flip(L,i);});
        slot.appendChild(b); grid.appendChild(slot);
        return {slot:slot,btn:b};
      });
      return {el:sec,grid:grid,els:els};
    });
    paint();
  }

  function paint(){
    lanes.forEach(function(cards,L){
      cards.forEach(function(c,i){
        var e=lanesEls[L].els[i];
        e.btn.classList.toggle('up',c.up);
        e.btn.classList.toggle('held',c.held);
        e.btn.classList.toggle('p0',c.held&&c.owner===0);
        e.btn.classList.toggle('p1',c.held&&c.owner===1);
        e.slot.classList.toggle('gone',c.gone);
        e.btn.disabled=c.gone||c.held;
        e.btn.setAttribute('aria-label',label(c,i,LANES[L]));
        if(c.kind==='sentence'){
          var target=e.btn.querySelector('.front .txt > span');
          if(target) target.innerHTML=sentenceHTML(PAIRS[c.pair],c.held);
        }
      });
    });
    renderScore(); renderLaneMeters(); renderCoverage();
  }

  function ownedIds(){
    var out=[];
    players.forEach(function(pl){pl.pairs.forEach(function(id){out.push(id);});});
    return out;
  }

  function renderLaneMeters(){
    var owned=ownedIds();
    LANES.forEach(function(ctx,L){
      var here=PAIRS.filter(function(p){return p.ctx===ctx;});
      var got=here.filter(function(p){return owned.indexOf(p.id)>=0;}).length;
      lanesEls[L].el.querySelector('.lane-h .bar i').style.width=(got/here.length*100)+'%';
      lanesEls[L].el.querySelector('.lane-h .n').textContent=got+'/'+here.length;
    });
  }

  function renderCoverage(){
    var owned=ownedIds();
    ['personal','possessive','object'].forEach(function(f){
      var ids=PAIRS.filter(function(p){return p.type===f;});
      document.getElementById('dots-'+f).innerHTML=ids.map(function(p){
        return '<i class="'+(owned.indexOf(p.id)>=0?'on':'')+'"></i>';
      }).join('');
    });
    var usedWild=0;
    lanes.forEach(function(cards){cards.forEach(function(c){if(c.kind==='wild'&&c.gone)usedWild++;});});
    document.getElementById('dots-wild').innerHTML=
      '<i class="'+(usedWild>0?'on':'')+'"></i><i class="'+(usedWild>1?'on':'')+'"></i>';
    countEl.textContent=owned.length+'/10';
  }

  function renderScore(){
    scoreEl.innerHTML=players.map(function(pl,i){
      var chips=pl.pairs.map(function(id){return '<span class="chip '+PAIRS[id].type+'">'+esc(PAIRS[id].a)+'</span>';}).join('');
      var turn=!over&&i===cur;
      return '<div class="pl'+(turn?' turn':'')+'"><div class="nm"><span><span class="dot" style="background:'+
             (i===0?'var(--ink)':'var(--wild)')+'"></span>'+esc(pl.name)+'</span><b aria-label="'+pl.pairs.length+' pairs">'+
             pl.pairs.length+'</b></div><div class="chips">'+chips+'</div><div class="turnflag">'+
             (turn?'Your turn · Tu turno':(over?'Finished':'Waiting'))+'</div></div>';
    }).join('');
  }

  function addFound(id,ownerName){
    var p=PAIRS[id];
    var L=laneIndex(p.ctx);
    var ul=lanesEls[L].el.querySelector('.found');
    Array.prototype.forEach.call(ul.children,function(li){li.classList.remove('fresh');});
    var li=document.createElement('li');
    li.className=p.type+' fresh';
    li.dataset.pair=p.id;
    li.innerHTML='<b>'+esc(p.a)+'</b> · '+sentenceHTML(p,true)+' <span class="who">'+esc(ownerName)+'</span>';
    ul.insertBefore(li,ul.firstChild);
  }

  function removeFound(id){
    var li=lanesEls[laneIndex(PAIRS[id].ctx)].el.querySelector('.found li[data-pair="'+id+'"]');
    if(li) li.remove();
  }

  function setNote(id){
    var p=PAIRS[id];
    var parts=esc(p.s).replace('___','\u0000').split('\u0000');
    noteEl.innerHTML='<p class="sent">'+parts[0]+'<b class="'+p.type+'">'+esc(p.a)+'</b>'+parts[1]+'</p>'+
                     '<p class="en">'+esc(p.en)+'</p><p class="es">'+esc(p.es)+'</p>';
  }

  function heldCount(){
    var n=0;
    lanes.forEach(function(cards){cards.forEach(function(c){if(c.held&&c.kind==='pronoun')n++;});});
    return n;
  }

  function endTurn(){
    if(heldCount()===PAIRS.length){finish();return;}
    if(players.length>1) cur=(cur+1)%players.length;
    turns++;
    paint();
    say(esc(players[cur].name)+': flip two cards.','info');
  }

  function finish(){
    over=true; paint();
    var html;
    if(players.length===1){
      html='<h2>All 10 pairs found!</h2><p>You finished in '+turns+' turns. ¡Terminaste en '+turns+' turnos!</p>';
    } else {
      var a=players[0].pairs.length,b=players[1].pairs.length;
      if(a===b) html='<h2>It is a tie!</h2><p>'+a+' pairs each. ¡Empate!</p>';
      else{var w=a>b?players[0]:players[1];html='<h2>'+esc(w.name)+' wins!</h2><p>'+Math.max(a,b)+' pairs to '+Math.min(a,b)+'. ¡Ganó '+esc(w.name)+'!</p>';}
    }
    overEl.innerHTML=html+'<p><button type="button" class="primary" id="again">Play again</button></p>';
    overEl.classList.add('show');
    document.getElementById('again').addEventListener('click',newGame);
    say('Game over · Fin del juego','info');
  }

  function flip(L,i){
    if(lock||over) return;
    var c=lanes[L][i];
    if(!c||c.up||c.gone||c.held) return;
    c.up=true; paint();
    if(c.kind==='wild'){ lock=true; later(function(){resolveWild(L,i);},900); return; }
    flipped.push({L:L,i:i});
    if(flipped.length===2){
      lock=true;
      var a=lanes[flipped[0].L][flipped[0].i], b=lanes[flipped[1].L][flipped[1].i];
      if(a.pair===b.pair){
        say('Match!','ok');
        later(function(){
          a.held=b.held=true; a.owner=b.owner=cur;
          players[cur].pairs.push(a.pair);
          addFound(a.pair,players[cur].name);
          setNote(a.pair);
          flipped=[]; lock=false; endTurn();
        },1000);
      } else {
        say('Try again!','bad');
        later(function(){ a.up=b.up=false; flipped=[]; lock=false; endTurn(); },1300);
      }
    }
  }

  function resolveWild(L,i){
    var c=lanes[L][i];
    c.gone=true; c.up=false;
    if(flipped.length){ lanes[flipped[0].L][flipped[0].i].up=false; flipped=[]; }
    var pl=players[cur];
    if(c.wild==='extra'){
      say('Extra Turn!<small>'+esc(pl.name)+' flips again · voltea otra vez</small>','wild');
      lock=false; paint(); return;
    }
    if(pl.pairs.length){
      var id=pl.pairs.pop();
      lanes.forEach(function(cards){
        cards.forEach(function(x){ if(x.pair===id&&x.held){x.held=false;x.up=false;x.owner=-1;} });
      });
      removeFound(id);
      say('Lose a Pair!<small>'+esc(pl.name)+' returns “'+esc(PAIRS[id].a)+'” to the table · devuelve una pareja</small>','wild');
    } else {
      say('Lose a Pair!<small>'+esc(pl.name)+' has no pairs yet, so nothing is lost · aún no tiene parejas</small>','wild');
    }
    paint();
    later(function(){lock=false; endTurn();},1500);
  }

  function newGame(){
    timers.forEach(clearTimeout); timers=[];
    var n0=(document.getElementById('n0').value.trim()||'Player 1');
    var n1=(document.getElementById('n1').value.trim()||'Player 2');
    players=[{name:n0,pairs:[]}];
    if(nplayers===2) players.push({name:n1,pairs:[]});
    lanes=buildDeck(); cur=0; flipped=[]; lock=false; turns=1; over=false;
    overEl.classList.remove('show'); overEl.innerHTML='';
    noteEl.innerHTML='<p class="idle">Make a match to see why the pronoun fits. / Haz una pareja para ver por qué encaja el pronombre.</p>';
    build();
    say(esc(players[0].name)+': flip two cards.','info');
  }

  function setPlayers(n){
    nplayers=n;
    p1btn.setAttribute('aria-pressed',String(n===1));
    p2btn.setAttribute('aria-pressed',String(n===2));
    n1wrap.style.display=n===2?'':'none';
    newGame();
  }
  p1btn.addEventListener('click',function(){setPlayers(1);});
  p2btn.addEventListener('click',function(){setPlayers(2);});
  document.getElementById('newgame').addEventListener('click',newGame);

  // study table
  document.getElementById('pairs').innerHTML=PAIRS.map(function(p){
    return '<tr><td>'+p.ctx+'</td><td>'+sentenceHTML(p,true)+'</td><td><span class="pn '+p.type+'">'+esc(p.a)+'</span></td><td>'+KIND[p.type]+'</td><td>'+esc(p.en)+'<br><em>'+esc(p.es)+'</em></td></tr>';
  }).join('');

  // expose for testing
  window.__game={flip:function(L,i){flip(L,i);},get:function(){return {lanes:lanes,players:players,cur:cur,lock:lock,over:over};},PAIRS:PAIRS};
  setPlayers(2);
})();
