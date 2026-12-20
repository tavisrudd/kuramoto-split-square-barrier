// Section 4. At each corner of the projected limiting well, w = −uv.
// Number corners by the position of −3 in d, hence of +2 among Y₁,…,Y₄.
function barrierSaddles(host,annotate=()=>{}) {
  const corners = [[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v]) => {
    const w = -u*v;
    const d = [u+v+w,u-v-w,-u-v+w,-u+v-w];
    return {u,v,w,d,Y:[...d.map(x => -1-x),2,2]};
  });
  const positions = Array.from({length:6}, (_,i) =>
    [270+66*Math.sin(i*Math.PI/3),95-66*Math.cos(i*Math.PI/3)]);
  const signed = x => x < 0 ? '−'+(-x) : '+'+x;
  const tuple = values => '('+values.map(signed).join(', ')+')';
  host.innerHTML = `
    <p>Corner <i>j</i> puts −3 in slot <i>j</i> of the rescaled differences. That slot joins 5 and 6 in the positive triple. Slots 1–4 correspond to d₀–d₃ in the paper.</p><div style="display:flex;justify-content:space-between;align-items:baseline;gap:1em">
      <span>Select a corner.</span>
      <i style="color:var(--muted);white-space:nowrap">local argument</i>
    </div>
    <svg viewBox="0 0 360 254" role="group" aria-label="Four limiting saddles and their sign partitions"
         style="width:100%;max-width:435px;margin:.2em auto;display:block;font:var(--svg) 'STIX Two Text',serif;text-anchor:middle;fill:var(--ink)">
      <path d="M31 39H143V151H31Z" stroke="var(--blue)" stroke-width="1.6"
            fill="var(--blue)" fill-opacity=".055"/>
      <path d="M12 95H151m-5 -4 5 4 -5 4M87 168V20m-4 5 4 -5 4 5"
            fill="none" stroke="var(--muted)" stroke-width="1.1"/>
      <text x="128" y="86" font-style="italic">u</text>
      <text x="101" y="22" font-style="italic">v</text>
      <circle cx="87" cy="95" r="3" fill="var(--ink)"/>
      <path d="M165 95H187m-6 -5 6 5 -6 5" stroke="var(--ink)" stroke-width="1.4" fill="none"/>
      <circle cx="270" cy="95" r="66" stroke="var(--rule)" stroke-width="1.5" fill="none"/>
      <g data-shapes aria-hidden="true"></g>
      ${corners.map(({u,v,w},i) => `
        <g role="button" tabindex="0" aria-label="Corner ${i+1}, u ${u}, v ${v}, w ${w}"
           transform="translate(${87+56*u} ${95-56*v})" style="cursor:pointer">
          <rect x="-26" y="-26" width="52" height="52" fill="transparent"/>
          <circle r="15" stroke="var(--blue)" stroke-width="1.8"/>
          <text y="6">${i+1}</text>
        </g>`).join('')}
      <g data-values aria-hidden="true"></g>
    </svg>
    <div role="status" aria-atomic="true" style="text-align:center;color:var(--blue)"></div>
    <div style="margin-top:.65em">At each limiting saddle, <i>w</i> = −<i>u</i><i>v</i>. For <i>h₀</i> = 1, the map <i>d</i> ↦ −1 − <i>d</i> sends −3 to +2 and +1 to −2. Append +2 twice. The six entries of <i>Y</i> and their cubes each sum to zero.</div>
    <div style="margin-top:.65em;padding-top:.55em;border-top:1px solid var(--rule);color:var(--muted)">Physical skewness tends to zero near the saddles. The 3∶1 ratio holds in the rescaled differences. At the physical saddles, |<i>z</i>| is of order √τ times |<i>x</i>| or |<i>y</i>|.</div>`;
  const buttons = [...host.querySelectorAll('g[role=button]')];
  function select(index) {
    const {u,v,w,d,Y} = corners[index];
    const group = sign => Y.flatMap((y,i) => sign*y>0 ? [i] : []);
    const blue = 'var(--blue)', rust = 'var(--rust)';
    buttons.forEach((button,i) => {
      button.setAttribute('aria-pressed',String(i===index));
      button.querySelector('circle').setAttribute('fill',i===index?rust:'var(--paper)');
      button.querySelector('circle').setAttribute('stroke',i===index?rust:blue);
      button.querySelector('text').setAttribute('fill',i===index?'var(--paper)':blue);
    });
    host.querySelector('[data-shapes]').innerHTML = [1,-1].map(sign => {
      const color = sign>0?rust:blue;
      const points = group(sign).map(i=>positions[i].join(',')).join(' ');
      return `<polygon points="${points}" stroke="${color}" stroke-width="2.25"
               stroke-dasharray="${sign>0?'none':'6 3'}" fill="${color}" fill-opacity=".075"/>`;
    }).join('')+positions.map(([x,y],i) => `
      <circle cx="${x}" cy="${y}" r="13" fill="${Y[i]>0?rust:blue}"/>
      <text x="${x}" y="${y+6}" fill="var(--paper)">${i+1}</text>`).join('');
    host.querySelector('[data-values]').innerHTML = `
      <text x="10" y="192" style="text-anchor:start">(u, v, w) = ${tuple([u,v,w])}</text>
      <text x="350" y="192" style="text-anchor:end">+ solid · − dashed</text>
      <path d="M8 203H352" stroke="var(--rule)"/>
      <text x="20" y="224" font-style="italic">d̃</text>
      <text x="20" y="248" font-style="italic">Y</text>
      ${Y.map((y,i) => `<g fill="${y>0?rust:blue}" transform="translate(${62+52*i} 0)">
        ${i<4?`<text y="224">${signed(d[i])}</text>`:''}
        <text y="248">${signed(y)}</text></g>`).join('')}`;
    host.querySelector('[role=status]').textContent =
      'Positive positions '+group(1).map(i=>i+1).join(', ')+' · Negative positions '+group(-1).map(i=>i+1).join(', ');
    annotate();
  }
  buttons.forEach((button,i) => {
    button.onclick = () => select(i);
    button.onkeydown = e => {
      if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}
    };
  });
  select(2);
}
// A scene belongs to one figure. Multiple companion panes can be open at once.
function mountBarrier(host,scene,annotate=()=>{},prose=host.closest("section")) {
  if(scene==='cayley') return barrierSaddles(host,annotate);
  const el=id=>host.querySelector('#'+id);
  const {PI,cos,sin,sqrt}=Math, blue='var(--blue)', rust='var(--rust)', muted='var(--muted)';
  const line=(x,y,X,Y,c=muted,w=1,dash='')=>
    `<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" fill="none"/>`;
  const circle=(x,y,r,c,fill='none',dash='')=>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="1.6" stroke-dasharray="${dash||'none'}"/>`;
  const dot=(x,y,c=rust,r=5)=>circle(x,y,r,'var(--paper)',c);
  const label=(x,y,t,c='var(--ink)')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${t}</text>`;
  const curve=(fn,c,w=2)=>`<polyline fill="none" stroke="${c}" stroke-width="${w}" points="${Array.from({length:201},(_,i)=>fn(i/200).join(',')).join(' ')}"/>`;
  const vector=(x,y,r,a,c,hollow=false)=>{
    const X=x+r*cos(a),Y=y-r*sin(a);
    return line(x,y,X,Y,c,2.5)+circle(X,Y,4,c,hollow?'var(--paper)':c);
  };
  if(scene==='split'){
    const redraw=()=>{
      const s=el('s').value/1000;
      el('sval').value=s.toFixed(3)+' rad';
      let g=circle(135,137,102,muted);
      [s,1.398278*s,s,0].forEach((b,i)=>{
        const a=i*PI/2;
        g+=label(135+124*cos(a),143-124*sin(a),'ABCW'[i]);
        g+=vector(135,137,102,a-b,blue);
        if(i!==3&&s>0){
          const point=t=>[135+91*cos(t),137-91*sin(t)];
          g+=curve(t=>point(a-b+2*b*t),muted,2)+vector(135,137,102,a+b,rust,true);
        }
      });
      el('phases').innerHTML=g+circle(135,137,6,'var(--paper)','var(--paper)')+line(129,137,141,137,muted,2)+line(135,131,135,143,muted,2)
        +label(336,72,'Separation',muted)+label(336,104,'A, C   ·   2s')
        +label(336,125,(2*s).toFixed(3)+' rad')+label(336,162,'B   ·   2ωs')
        +label(336,183,(2*1.398278*s).toFixed(3)+' rad')+label(336,220,'W   ·   0');
      el('separation').textContent=s===0?'At zero splitting both halves of each pair coincide. Only four tips remain.':
        'A, B and C each have two groups. W remains a single group. The cross marks the pivot.';
      annotate();
    };
    el('s').oninput=redraw; redraw();
  } else if(scene==='pass'){
    let free=true;
    const redraw=()=>{
      const l=el('lambda').value/100, cost=t=>2*t*t-(free?t**4:0);
      el('lval').value=l.toFixed(2);
      const xy=(u,v)=>[205+93*u,163-93*v];
      let g=line(52,163,358,163)+line(205,15,205,311)+label(371,168,'u')+label(218,21,'v')
        +circle(205,163,93*sqrt(2),muted,'none','5 4');
      for(const c of [.2,.45,.7,.9,.98]){
        g+=curve(t=>{
          const a=2*PI*t,r=free?sqrt(2*c/(1+sqrt(1-c*sin(2*a)**2))):sqrt(c);
          return xy(r*cos(a),r*sin(a));
        },blue,1.15);
      }
      if(free){
        g+='<rect x="112" y="70" width="186" height="186" stroke="'+blue+'" stroke-width="2" fill="none"/>';
        for(const u of [-1,1]) for(const v of [-1,1]) g+=dot(...xy(u,v),blue);
      } else g+=circle(205,163,93,blue);
      el('well').innerHTML=g+line(205,163,...xy(1.5,1.5),rust,2.5)+dot(...xy(l,l),rust,6)
        +line(306,72,330,81,muted)+label(186,184,'0')+label(357,87,'(1, 1)',muted);
      el('well').innerHTML+=label(88,30,'u² + v² = 2',muted)+line(94,37,120,62,muted);
      const X=t=>38+t*224,Y=v=>164-v*32;
      const plot=adjusted=>{
        const active=adjusted===free;
        const points=curve(t=>{
          const a=t*1.5;
          return [X(a),Y(2*a*a-(adjusted?a**4:0))];
        },active?blue:muted,active?2.6:1.5);
        return active?points:points.replace('<polyline','<polyline stroke-dasharray="5 4"');
      };
      el('profile').innerHTML=line(38,9,38,193)+line(38,164,388,164)
        +[1,2,4].map(v=>label(20,Y(v)+5,v)+line(38,Y(v),377,Y(v),muted,.7,'3 6')).join('')
        +label(20,170,'0')+label(X(1),188,'1')+label(X(sqrt(2))-6,204,'√2')+label(396,169,'λ')
        +line(X(1),Y(2),X(1),164,muted,1,'3 3')+line(X(sqrt(2)),164,X(sqrt(2)),185,muted)
        +plot(!free)+plot(free)+circle(X(1),Y(1),4,blue,'var(--paper)')+circle(X(1),Y(2),4,blue,'var(--paper)')
        +label(X(1)-11,Y(2)-7,'2')+label(X(1)+14,Y(1)-8,'1')+dot(X(l),Y(cost(l)),rust,6);
      const number=x=>x.toFixed(3).replace('-','−');
      el('cost').textContent='λ = '+l.toFixed(2)+'   ·   w = '+number(free?-l*l:0)+'   ·   Cost '+number(cost(l));
      el('crossing').textContent=free?'The red point climbs to cost 1 at λ = 1, then drops below zero beyond √2.':
        'The cost reaches 2 at λ = 1 and keeps rising. The dashed curve shows the reduction available by adjusting w.';
      el('well').setAttribute('aria-label',free?'Adjusted cost. Four corners on the dashed circle attain the minimum crossing cost of one.':'Fixed w. The level curves are circles. Every point of the dashed circle costs two.');
      el('profile').setAttribute('aria-label',el('crossing').textContent+' '+el('cost').textContent);
      prose.querySelector('[data-adjusted]').hidden=!free;
      prose.querySelector('[data-fixed]').hidden=free;
      for(const id of ['free','fixed']) el(id).setAttribute('aria-pressed',String(free===(id==='free')));
      annotate();
    };
    el('free').onclick=()=>{free=true;redraw()};
    el('fixed').onclick=()=>{free=false;redraw()};
    el('lambda').oninput=redraw; redraw();
  } else if(scene==='sync'){
    const redraw=()=>{
      const a=el('theta').value*PI/180;
      el('tval').value=el('theta').value+'°';
      let g='';
      [-a,PI/2-2*a,PI-3*a,3*PI/2].forEach((angle,i)=>{
        const x=55+100*i;
        g+=circle(x,42,33,muted)+vector(x,42,30,angle,i===3?rust:blue)+label(x,99,'ABCW'[i]);
      });
      const xy=t=>[48+319*t,154+62*sin(t*PI/2)**3];
      el('clocks').innerHTML=g+label(205,135,'ΔE / (8a<tspan baseline-shift="sub" font-size="70%">∗</tspan>²ρ<tspan baseline-shift="sub" font-size="70%">∗</tspan>)')+line(48,154,367,154)+line(48,154,48,216)+label(26,159,'0')
        +label(26,222,'−1')+label(60,238,'0°')+label(363,238,'90°')
        +curve(xy,blue,2.5)+dot(...xy(2*a/PI),rust,6);
      el('tval').value+= ' · '+(-Math.pow(sin(a),3)).toFixed(3).replace('-','−');
      annotate();
    };
    el('theta').oninput=redraw; redraw();
  } else if(scene==='orbit'){
    const z=b=>-Math.acos(cos(b)**2);
    const ratio=b=>b===0?-sqrt(2):z(b)/b;
    const X=b=>64+310*b/(PI/2),Y=r=>165+245*(-1-r);
    const redraw=()=>{
      const b=el('angle').value*PI/180;
      el('bval').value=el('angle').value+'°';
      // With W fixed, invert the four successive differences at x=y=b.
      const angles=c=>[c,PI/2-2*b,PI-2*b+c,3*PI/2];
      let g='';
      angles(z(b)).forEach((a,i)=>{
        const x=55+i*100;
        g+=circle(x,40,33,muted)+vector(x,40,30,a,blue)+vector(x,40,30,angles(-b)[i],rust,true)
          +(Math.abs(a-angles(-b)[i])<1e-8?circle(x+30*cos(a),40-30*sin(a),1.4,blue,blue):'')
          +label(x,96,'ABCW'[i]);
      });
      g+=dot(84,121,blue)+label(114,126,'Orbit',blue)
        +circle(212,121,4,rust)+label(272,126,'Straight path',rust)
        +line(64,151,64,283)+label(32,147,'z / b')+label(36,170,'−1')+label(36,Y(-sqrt(2))+5,'−√2')
        +line(64,165,374,165,rust,2)+line(64,283,374,283)
        +curve(t=>[X(t*PI/2),Y(ratio(t*PI/2))],blue,2.5)
        +line(X(b),153,X(b),283,muted,1,'4 4')
        +dot(X(b),Y(ratio(b)),blue,6)+circle(X(b),165,4,rust,'var(--paper)')
        +label(64,305,'0°')+label(219,305,'45°')+label(349,305,'90° · t → ∞');
      el('routes').innerHTML=g;
      el('ratio').textContent=b===0?'At zero the ratios are undefined. Their limits are −√2 and −1. The square itself is an equilibrium.':
        b===PI/2?'The arrows coincide in the infinite-time limit. Both ratios approach −1.':
        'Orbit   z / b = −'+(-ratio(b)).toFixed(3)+'   ·   Straight path   z / b = −1. The arrows at B and W agree throughout.';
      annotate();
    };
    el('angle').oninput=redraw; redraw();
  }
}
'use strict';
function createGuide($,element,jump,root){
  const model=$('model'),text=$('text');
  let scene, identify;
  const scope={split:'sec:branch',pass:'sec:pass',sync:'sec:pass',orbit:'sec:skewness',cayley:'sec:appendix'};
  const tex={τ:'\\tau','h₀':'h_0',ω:'\\omega',λ:'\\lambda',θ:'\\theta',ρ:'\\rho_*'};
  // Only annotate literal labels in this illustration. SVG redraws replace
  // the label nodes, so attach the bindings again on each slider change.
  function annotate(){
    if(!scene||!identify)return;
    const walker=document.createTreeWalker(model,NodeFilter.SHOW_TEXT);
    const labels=[];
    for(let n; n=walker.nextNode();){
      if(n.parentElement.closest('[data-symbol],output,[role=status]'))continue;
      if(n.parentElement.closest('svg')&&!n.parentElement.matches('text'))continue;
      if(/[A-Za-zωλθρτ]/.test(n.data))labels.push(n);
    }
    for(const n of labels){
      const svg=n.parentElement.matches('text'), pieces=[];
      let end=0;
      for(const m of n.data.matchAll(/(?<![A-Za-z])(?:h₀|[ABCWbstuvwxyzYdωθλρτ])(?![A-Za-z])/g)){
        const symbol=svg?document.createElementNS(n.parentElement.namespaceURI,'tspan'):document.createElement('span');
        const form=scene==='cayley'&&m[0]==='d'?'\\widetilde d':tex[m[0]]||m[0];
        if(!identify(symbol,form,scope[scene]))continue;
        symbol.textContent=m[0];
        pieces.push(n.data.slice(end,m.index),symbol);
        end=m.index+m[0].length;
      }
      if(end)n.replaceWith(...pieces,n.data.slice(end));
    }
  }

  function show(key,claim,node,renderMath){
    const step=profile.visuals[key];
    scene=step?.scene;
    if(!step)return;
    if(!scene)return showPlate($,element,step,node);
    const plate=step.plate;
    const lesson=profile.scenes[scene];
    $('plate').hidden=!plate;
    if(plate){
      $('plate').href=doc+'visual_proof/guide.pdf#page='+(plate+1);
      $('plate').textContent='Visual guide · plate '+plate;
    }
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);
    $('page').textContent='Paper · p. '+node.page+' ↗';
    $('seeLean').hidden=!claim;
    if(claim){
      $('seeLean').href=url('lean/'+key);
      $('seeLean').textContent='Lean · '+claim.coverage.replaceAll('_',' ')+' ↓';
    }
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(scene && profile.visuals[a.hash.slice(1)]?.scene===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }

    const title=lesson?.title || node.title;
    $('guideTitle').textContent=title;
    model.hidden=!lesson;
    model.replaceChildren();
    if(lesson){
      // The profile contains trusted markup from the local guide templates.
      model.innerHTML=lesson.figure;
      text.innerHTML=lesson.text;
      mountBarrier(model,scene,annotate,text);
      text.prepend(element('h3',title));
    }else{
      text.replaceChildren(element('h3',title),element('p',claim?.scope || '','scope'));
    }
    renderMath(text);
  }

  // Each companion pane restores its own copy of the figure.
  const ranges=()=>Array.from(model.querySelectorAll('input[type=range]'));
  const choices=()=>Array.from(model.querySelectorAll('[aria-pressed]'));
  const pressed=el=>el.getAttribute('aria-pressed')==='true';
  function save(){
    return {scene,values:ranges().map(el=>el.value),buttons:choices().map(pressed)};
  }
  function restore(state){
    if(!scene || state?.scene!==scene)return;
    choices().forEach((el,i)=>{
      if(state.buttons[i] && !pressed(el))el.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    });
    ranges().forEach((el,i)=>{
      if(state.values[i]===undefined || el.value===state.values[i])return;
      el.value=state.values[i];
      el.dispatchEvent(new Event('input',{bubbles:true}));
    });
  }
  return {show,save,restore,identify(fn){identify=fn;annotate()}};
}
