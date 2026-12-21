'use strict';

// Each worksheet owns its givens. Only the returned nodes enter the pen timeline.
function paperTask(item,svg){
  const id=item.id;
  const nodes=[...svg.querySelectorAll('path,circle,ellipse,rect,text')].filter(n=>!n.closest('defs,marker,pattern,clipPath'));
  const ink=(n,colors)=>['stroke','fill'].some(key=>colors.includes(n.getAttribute(key)));
  const select=(targets,note='保留题给图线，只演示本题需要补画的部分。')=>({targets:new Set(targets.filter(n=>!(n.localName==='rect' && n.getAttribute('fill')==='#f4f8f7' && n.getAttribute('stroke')==='#c5d9d6'))),note});
  const removeKey=()=>{for(const n of [...svg.children])if(['path','text','circle','ellipse'].includes(n.localName))n.remove()};
  if(/^1-5-[23]$/.test(id)){
    const pens=nodes.filter(n=>n.localName!=='text'||n.closest('[data-ch1-dims]'));
    for(const n of nodes)if(!pens.includes(n))n.remove();
    return select(pens,'先定各孔心和槽轴，画相切轮廓，再检查槽壁和尺寸。');
  }
  if(id.startsWith('3-6-'))return registeredIntersection(item,svg,select);
  if(id==='1-2-2'){svg.setAttribute('viewBox','-33 -29 66 58');return select([svg.querySelector('ellipse')],'保留长短轴，作同心圆求点，再用曲线板逐段连接。')}
  if(/^1-2-1-/.test(id))return select([nodes[3]],'保留已知圆及其中心线，画内接正多边形。');
  if(id==='2-1-2')return select(nodes.slice(7),'保留坐标轴，按坐标定位各点并标注投影。');
  if(id.startsWith('2-')){
    const colors=['#007669','#006f61','#aa4b17','#a5461b'];
    nodes.filter(n=>ink(n,['#8aa2aa','#8fa6ac'])&&n.hasAttribute('stroke-dasharray')).forEach(n=>n.remove());
    if(id==='2-3-3'){
      const mark=[...svg.querySelectorAll('text')].find(n=>n.textContent==='a(b)(m)');
      const dot=mark.previousElementSibling;
      for(const key of ['stroke','fill'])dot.setAttribute(key,'#203b47');
      const given=mark.cloneNode(true);
      given.textContent='a(b)';given.setAttribute('fill','#203b47');
      mark.before(given);
      mark.textContent='(m)';mark.setAttribute('x','516');mark.setAttribute('text-anchor','start');
    }
    if(id==='2-2-3')for(const n of nodes)if(n.getAttribute('d')?.startsWith('M379.01 421.06L379.01 506.69')){
      n.removeAttribute('stroke-dasharray');n.setAttribute('stroke','#486474');
    }
    if(id==='2-4-2'){
      for(const label of svg.querySelectorAll('text'))if(['e','e′'].includes(label.textContent)){
        label.setAttribute('fill','#007669');label.previousElementSibling.setAttribute('fill','#007669');
      }
    }
    if(id==='2-2-2')return select(nodes.slice(11),'在给定坐标系中作直线和分点的三面投影。');
    return select(nodes.filter((n,i)=>ink(n,colors)),'保留定位基准，按题意补投影和点名。');
  }
  if(id.startsWith('3-')){
    for(const n of nodes){
      const d=n.getAttribute('d')||'';
      if(ink(n,['#8aa2aa','#8fa6ac'])){
        if(/^3-2-[12]$/.test(id)&&d.startsWith('M28 '))n.setAttribute('d',id==='3-2-1'?'M53.84 51.36L83.39 -14.03L101.03 25':'M49.58 60.76L83.39 -14.05L101.04 25');
        else n.remove();
        continue;
      }
      if(/^3-2-[12]$/.test(id)&&d.startsWith('M83.39 1')&&ink(n,['#007669'])){
        const parts=d.split(/(?=M)/),base=parts.filter(p=>p.includes('83.39 ')&&/(M|L)(28|138\.78) /.test(p));
        if(base.length!==4)throw Error('Missing base '+id);
        const diamond=n.cloneNode(false);
        diamond.setAttribute('d',base.join(''));diamond.setAttribute('stroke','#203b47');n.before(diamond);
        n.setAttribute('d',parts.filter(p=>!base.includes(p)).join(''));
      }
      if(id.startsWith('3-1-')&&ink(n,['#007669'])){
        if(id==='3-1-1'&&d.startsWith('M45.94 254.15'))n.remove();
        const frames={
          '3-1-1':'M189.44 25L274.69 25M189.44 144.45L274.69 144.45M189.44 25L189.44 144.45M274.69 25L274.69 144.45M232.07 25L232.07 144.45',
          '3-1-3':'M28 165.93L169.94 165.93M28 270.86L169.94 270.86M28 165.93L28 270.86M169.94 165.93L169.94 270.86',
          '3-1-4':'M202.44 135.42L313.88 135.42M202.44 135.42L258.16 25M258.16 25L313.88 135.42'
        };
        if(frames[id]&&d.length>200)n.setAttribute('d',frames[id]);
      }
      if(id==='3-5-2'&&d.startsWith('M218.5 814.648'))n.setAttribute('d',d.replace('L218.5 522.352L314','L218.5 522.352M218.5 522.352L314'));
      if(ink(n,['#007669'])){
        const plan={
          '3-2-1':'M201.78 108.52L283.48 108.52',
          '3-2-2':'M201.78 108.5L283.48 108.5M217.69 60.76L267.57 60.76',
          '3-2-3':'M174.77 120.39L271.5 120.39M190.5 25L255.77 25',
          '3-2-4':'M28 129.07L149.79 129.07M28 230.18L149.79 230.18M149.79 129.07L149.79 230.18'
        }[id];
        if(plan&&!d.startsWith('M83.39 1')){
          const joins=plan.split(/(?=M)/);
          const keep=d.split(/(?=M)/).filter(p=>!joins.some(j=>{
            const [x,y,u,v]=j.slice(1).split(/[ L]/).map(Number),[a,b,c,e]=p.slice(1).split(/[ L]/).map(Number);
            return x===u?a===x&&c===x:b===y&&e===y;
          }));
          n.setAttribute('d',plan+keep.join(''));
        }
      }
      if(/^3-4-[124]$/.test(id)&&ink(n,['#00786c'])&&d.includes('L-20.68183 0L20.68183 0L')){
        const base=n.cloneNode(false);base.setAttribute('d','M-20.68183 0L20.68183 0');base.setAttribute('stroke','#233e4b');n.before(base);
        n.setAttribute('d',d.replace('L-20.68183 0L20.68183 0L','L-20.68183 0M20.68183 0L'));
      }
      if((id==='3-2-3'&&d.startsWith('M198.95 25L198.95 72'))||
         (id==='3-2-4'&&d.startsWith('M149.79 165.34L67.42')))n.setAttribute('stroke','#007669');
      if((id==='3-3-3'&&d.startsWith('M-17.23485 0L17.23485 0L'))||
        (id.startsWith('3-4-')&&/^M(20.68183 0L20.67784|-9.0765 -18.58374L-8.711)/.test(d)))n.setAttribute('stroke','#233e4b');
    }
    const grouped=/^3-[56]-/.test(id);
    if(grouped)removeKey();
    return select(nodes.filter(n=>svg.contains(n)&&(!grouped||n.localName!=='text')&&(!grouped||n.closest('g[aria-label]'))&&ink(n,['#007669','#00786c','#00776c'])));
  }
  if(/^5-[156]-/.test(id)){
    removeKey();
    const groups=[...svg.children].filter(n=>n.localName==='g'&&n.querySelector('text')?.textContent.includes('补画'));
    const lines=groups.flatMap(g=>[...g.querySelectorAll('path')]);
    const givenAxis=/^5-1-[12568]$/.test(id);
    return select(lines.filter(n=>!givenAxis||n.getAttribute('stroke-dasharray')!=='15 4 2 4'),'保留已给视图，演示'+groups.map(g=>g.querySelector('text').textContent.replace(/补画\s*·\s*/,'')).join('、')+'的画法。');
  }
  if(id==='8-3-1')return select(nodes.filter(n=>n.closest('[data-surface]')||n.localName==='text'));
  if(/^8-3-2-|^8-4-3$/.test(id)){
    const i=id==='8-3-2-1'?'0':'1';
    return select(nodes.filter(n=>id==='8-4-3'?n.closest('[data-fit]'):n.closest('[data-limit="'+i+'"]')));
  }
  if(id==='9-13-8')return select(nodes.filter(n=>['path','circle'].includes(n.localName)),'先画轴向全剖，再画右端 B 向四槽，最后补剖面线。');
  if(/^6-3-/.test(id)){
    const g=svg.querySelector('path[fill="url(#paper-ref-h)"]')?.parentNode||svg.querySelector('path[fill="url(#h)"]').parentNode;
    return select([...g.querySelectorAll('path')],'保留已知投影，先定轴线，分清孔壁和切到的材料，再排剖面线。');
  }
  if(/^5-8-[34]$/.test(id))return select(nodes.filter(n=>n.localName!=='text'||n.getAttribute('fill')==='#08665f'),'先定中心线和投影范围，依次作主视、俯视、左视，再标注尺寸。');
  if(/^5-3-|^6-2-/.test(id))return select(nodes.filter(n=>n.hasAttribute('data-pen')),'对照题给投影，只补漏画的图线。');
  // Inclusive geometry ordinals scoped to the individual, versioned answer sheets.
  const ranges={
    '6-1-3':'4-9 23-25','6-3-1':'5-','6-3-2':'5-','6-3-3':'2-4','6-3-4':'2-4',
    '6-4-1':'1-11','6-4-2':'1-11 15-','6-5-3':'1-8 15-30','6-5-4':'1-8 15-30',
    '6-6-3':'5-','6-7-1':'1-5 9-13','6-7-2':'1-5 9-13','6-8-1':'2-6','6-8-2':'2-4','6-8-3':'3-6 13-22','6-9-1':'5-',
    '7-2-1-1':'1 5-','7-2-1-2':'1 11-','7-4-2':'1-4 6-8','7-4-3-1':'1 3 7-9 11','7-4-3-2':'6 10 12',
    '7-5-1-2':'2-10','7-5-3':'4-',
    '8-2-3-1':'5-8 15-18','8-2-3-2':'1 6 9 15','8-3-1':'6-','8-3-2-1':'8 10','8-3-2-2':'9 11','8-4-3':'8 9',
    '8-12-6':'3-','8-12-7':'3-','8-14-7':'3-','8-11-2':'1'
  };
  if(['8-12-6','8-12-7','8-14-7'].includes(id))return select(nodes.slice(-9));
  if(id.startsWith('8-2-3-'))return select(nodes.filter(n=>n.closest('[data-answer]')),'仅标注可确定的尺寸，字母所示尺寸按纸本实测。');
  if(id==='6-6-3')return select(nodes.slice(5).filter(n=>!n.closest('[data-given]')));
  if(/^6-9-[23]$/.test(id))return select(nodes.slice(1).filter(n=>!n.hasAttribute('stroke-dasharray')),'用题给的十字轴定位断面，轮廓闭合后填画剖面线。');
  if(id==='8-8-6')return select(nodes.filter(n=>!n.hasAttribute('stroke-dasharray')));
  if(id==='6-4-1')nodes.slice(12).forEach(n=>n.remove());
  if(/^6-5-[34]$/.test(id))nodes.slice(12,15).forEach(n=>n.remove());
  if(id==='7-1-1-1')return select(nodes.filter((_,i)=>[3,4,6,7,8,9,10,11].includes(i)));
  if(id==='7-1-1-2')return select(nodes.filter((_,i)=>i===3||i>=6));
  if(/^7-1-4-/.test(id)){
    const p=nodes.at(-2),tail=p.cloneNode(false),[a,b,c]=p.getAttribute('d').split('L');
    p.setAttribute('d',a+'L'+b);tail.setAttribute('d','M'+b+'L'+c);
    tail.removeAttribute('marker-start');p.after(tail);
    return select([p,tail,nodes.at(-1)]);
  }
  if(id==='7-1-2'||id.startsWith('7-1-5-')){
    const pens=nodes.slice(1);
    if(id==='7-1-2'){
      pens.shift();
      const shaft=pens[1],given=shaft.cloneNode(false);
      given.setAttribute('d','M-27 -10H-13M-27 10H-13M-27 -10Q-31 -5 -27 0T-27 10');
      shaft.before(given);shaft.setAttribute('d','M-13 -10H15L17 -8V8L15 10H-13');
    }
    for(const node of [...pens]){
      const fill=node.getAttribute('fill')||'';
      if(!fill.includes('hatch'))continue;
      const reverse=fill.includes('counter'),sign=reverse?-1:1;
      const d=node.getAttribute('d');
      const ring=d.includes('A');
      const edges=[];
      if(ring){
        for(const r of (reverse?[5]:[16,10])){
          const circle=svg.ownerDocument.createElementNS(svg.namespaceURI,'circle');
          for(const [key,val] of Object.entries({cx:70,cy:0,r,stroke:'#163b40','stroke-width':.65,fill:'none'}))circle.setAttribute(key,val);
          node.before(circle);pens.push(circle);
        }
        pens.splice(pens.indexOf(node),1);
      }else{
        node.setAttribute('fill','none');
        let x,y,first;
        for(const m of d.matchAll(/([MLHVZ])([-.\d]*)(?: ([-.\d]+))?/g)){
          const [,cmd,a,b]=m;
          const pt=cmd==='Z'?first:cmd==='H'?[+a,y]:cmd==='V'?[x,+a]:[+a,+b];
          if(cmd==='M')first=pt;else edges.push([[x,y],pt]);
          [x,y]=pt;
        }
      }
      // Intersect each 45-degree stroke with material, leaving the bore blank.
      for(let k=-120;k<=120;k+=2.5){
        const hits=[];
        if(ring){
          for(const r of reverse?[10,5]:[16,10]){
            const z=(k-70)*sign/2,h=r*r/2-z*z;
            if(h>0)hits.push(70+sign*z-Math.sqrt(h),70+sign*z+Math.sqrt(h));
          }
        }else for(const [[x,y],[u,v]] of edges){
          const a=x+sign*y,b=u+sign*v;
          if((a>k)!==(b>k))hits.push(x+(k-a)*(u-x)/(b-a));
        }
        hits.sort((a,b)=>a-b);
        for(let j=0;j<hits.length;j+=2){
          const a=hits[j],b=hits[j+1];if(!(b-a>.05)||edges.some(([[x,y],[u,v]])=>Math.abs(x+sign*y-k)<.001&&Math.abs(u+sign*v-k)<.001&&a>=Math.min(x,u)&&b<=Math.max(x,u)))continue;
          const p=node.cloneNode(false);
          p.setAttribute('fill','none');p.setAttribute('stroke','#49696d');p.setAttribute('stroke-width','.27');
          p.setAttribute('d','M'+a+' '+sign*(k-a)+'L'+b+' '+sign*(k-b));
          p.setAttribute('data-hatch',reverse?'向右下':'向右上');node.before(p);pens.push(p);
        }
      }
      if(ring)node.remove();
    }
    return select(pens,id==='7-1-2'?'保留轴线和题给断口，补画旋合段及盲孔。':'对照原图重画，先确定轴线和孔壁，最后补剖面线。');
  }
  if(id==='7-4-3-1'||id==='7-5-1-2'){
    const pens=[];
    function pen(src,d,hatch){
      const n=src.cloneNode(false);n.setAttribute('fill','none');n.setAttribute('d',d);
      if(hatch){n.dataset.hatch=hatch>0?'向右上':'向右下';n.setAttribute('stroke-width','1');n.setAttribute('stroke','#5a8d87')}
      src.before(n);pens.push(n);
    }
    if(id==='7-5-1-2'){
      nodes.slice(12).forEach(n=>n.remove());
      pens.push(...nodes.slice(2,5));
      // The bore, keyway and axial side faces are already printed.
      nodes[7].setAttribute('d','M-60 -176V176M60 -176V176');
      pen(nodes[7],'M-60 -176H60M-60 176H60');
      for(const [n,a,b] of [[nodes[8],-140,-102.4],[nodes[9],80,140]]){
        pen(n,'M-60 '+a+'H60M-60 '+b+'H60');
        for(let k=-207;k<207;k+=9){
          const x=Math.max(-60,k-b),u=Math.min(60,k-a);
          if(x<u)pen(n,'M'+x+' '+(k-x)+'L'+u+' '+(k-u),1);
        }
        n.remove();
      }
      nodes[10].setAttribute('d','M-85 0H85');
      const pitch=nodes[10].cloneNode(false);pitch.setAttribute('d','M-78 -160H78M-78 160H78');nodes[10].after(pitch);pens.push(pitch);
    }else{
      // Clip the hatching against the bore/shaft circle and the keyway.
      for(const [n,sign,step,slot] of [[nodes[1],-1,8,-75],[nodes[3],1,9,-116.5]]){
        n.setAttribute('fill','none');
        n.setAttribute('d','M-30 -95.394A100 100 0 1 0 30 -95.394V'+slot+'H-30Z');
        pens.push(n);
        if(sign===1){
          const c=svg.ownerDocument.createElementNS(svg.namespaceURI,'circle');
          c.setAttribute('r',173);n.before(c);pens.push(c);
        }
        for(let k=-step*32;k<=step*32;k+=step){
          const cuts=[-30,30,k-sign*slot];
          for(const r of [100,173]){
            const t=r*r/2-k*k/4;
            if(t>0)cuts.push(k/2-Math.sqrt(t),k/2+Math.sqrt(t));
          }
          cuts.sort((a,b)=>a-b);
          let start=null;
          for(let i=1;i<=cuts.length;i++){
            const x=(cuts[i-1]+cuts[i])/2,y=sign*(k-x),r=Math.hypot(x,y);
            const draw=sign<0?r<100&&(Math.abs(x)>30||y>slot):r<173&&r>100&&(Math.abs(x)>30||y<slot||y>0);
            if(draw&&start===null)start=cuts[i-1];
            if(!draw&&start!==null){
              const end=cuts[i-1];
              if(end-start>.1)pen(n,'M'+start+' '+sign*(k-start)+'L'+end+' '+sign*(k-end),sign);
              start=null;
            }
          }
        }
      }
      pens.push(nodes[7],nodes[8],nodes[9],nodes[11]);
    }
    return select(pens);
  }
  if(id==='7-2-1-2')return select([nodes[1],...nodes.slice(11)]);
  if(id==='7-2-1-1'){
    const p=nodes[3],d=p.getAttribute('d'),dims=p.cloneNode(false);
    p.setAttribute('d',d.slice(0,d.indexOf('M86 304')));
    dims.setAttribute('d',d.slice(d.indexOf('M86 304')));p.after(dims);
    return select([nodes[1],dims,...nodes.slice(5)]);
  }
  if(id==='7-4-3-2'||id==='7-4-2'){
    const pens=[];
    function add(ref,d,hatch=false){
      const p=ref.cloneNode(false);p.setAttribute('d',d);p.setAttribute('fill','none');
      if(hatch){
        p.setAttribute('stroke','#5a8d87');p.setAttribute('stroke-width','1');
        p.setAttribute('data-hatch',hatch);
      }
      ref.before(p);pens.push(p);
    }
    if(id==='7-4-3-2'){
      // Existing keyway walls are visible; only the exposed key top is new.
      add(nodes[6],'M-80 -80V-92H80V-80');
      nodes[6].remove();
      add(nodes[10],'M-30 -95.394V-115H30V-95.394');
      for(let k=-144;k< -45;k+=9){
        const x=Math.max(-30,k+75),u=Math.min(30,k+115);
        if(u>x)add(nodes[10],'M'+x+' '+(k-x)+'L'+u+' '+(k-u),'向右上');
      }
      nodes[10].remove();pens.push(nodes[12]);
    }else{
      // Keep the given two parts, stopping every stroke at the taper.
      nodes[2].setAttribute('d','M99 60V251H485.9M484.5 111H310Q290 111 290 91V60M532.1 111H610Q638 111 638 140V251H530.7');
      nodes[3].setAttribute('d','M99 446V251M487.3 391H310Q290 391 290 411V446M638 251V360Q638 391 610 391H529.3');
      nodes[2].setAttribute('fill','none');nodes[3].setAttribute('fill','none');
      nodes[4].setAttribute('fill','none');
      for(const sign of [1,-1]){
        // The given hatching is left in place; continue it only in the stripped band.
        const y0=sign===1?111:251,y1=y0+140,step=sign===1?9:8;
        for(const side of [-1,1]){
          const a=side<0?440:508.3,b=side<0?508.3:578;
          for(let k=-80;k<=1050;k+=step){
            const cut=(508.3+side*(23.8-0.01*(sign*k-111)))/(1-side*.01*sign);
            const x=Math.max(a,Math.min(k-sign*y0,k-sign*y1),side>0?cut:a);
            const u=Math.min(b,Math.max(k-sign*y0,k-sign*y1),side<0?cut:b);
            if(u-x>.1)add(nodes[4],'M'+x+' '+sign*(k-x)+'L'+u+' '+sign*(k-u),sign>0?'向右上':'向右下');
          }
        }
      }
      for(const [i,d] of [[2,'M99 60V251H440V111H310Q290 111 290 91V60 M578 111H610Q638 111 638 140V251H578Z'],[3,'M99 446V251H440V391H310Q290 391 290 411V446 M578 251H638V360Q638 391 610 391H578Z']]){
        const fixed=nodes[i].cloneNode(false);fixed.setAttribute('stroke','none');fixed.setAttribute('fill',i===2?'url(#h)':'url(#h2)');fixed.setAttribute('d',d);nodes[i].before(fixed);
      }
      pens.push(nodes[4],nodes[1],...nodes.slice(6));
    }
    return select(pens);
  }
  if(id==='7-4-1'){
    const p=nodes[6],d=p.getAttribute('d'),pin=p.cloneNode(false),start=d.lastIndexOf('M');
    p.setAttribute('d',d.slice(0,start).replace('H450V321H75','H450M450 321H75').replace('H495Z','H495'));pin.setAttribute('d',d.slice(start).replace('V389','M495 389').replace('450 389Z','450 389M450 171V321M495 171V321'));p.after(pin);
    return select([nodes[1],pin,nodes[10]]);
  }
  if(id==='7-5-2'){
    const pens=[];
    function path(d,style={}){
      const p=svg.ownerDocument.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);
      for(const [k,v] of Object.entries(style))p.setAttribute(k,v);
      nodes[17].parentNode.append(p);return p;
    }
    for(const i of [17,18,19,20,22,23,24]){
      nodes[i].dataset.fixedEdges='1';nodes[i].setAttribute('stroke','none');pens.push(nodes[i]);
    }
    nodes[21].remove();nodes[25].remove();
    nodes[27].setAttribute('d','M-88 0H88M-88 180H88M-88 270H88M-60 -110H60M-60 110H60');
    path('M-68 -70H68V70H-68ZM-68 -59H68M-68 -45H68M-68 45H68M-65 210V330M65 210V330M-65 230H65M-65 310H65');
    for(const s of [-1,1]){
      const g=path('M-55 155V140H-27Q-15 140 -15 132V82Q-15 70 -27 70M55 155V140H27Q15 140 15 132V82Q15 70 27 70M-15 90H15M-15 130H15');
      g.setAttribute('transform','scale(1 '+s+')');
    }
    pens.push(path('M-55 -155V-190H55V-155M-55 -167.5H55M-55 155V190H55V155M-55 167.5H55'),
      path('M-65 210V170H-55M55 170H65V210M-65 192.5H65M-65 330V370H65V330M-65 347.5H65'),
      path('M-88 -180H88M-88 360H88',{'stroke-dasharray':'15 4 2 4',stroke:'#657e8a','stroke-width':1}),nodes[26]);
    return select(pens,'保留两轮端视图、孔、腹板和公共节线，按端视图补全轴向剖视。');
  }
  if(id==='7-5-1-3'){
    nodes.slice(12).forEach(n=>n.remove());
    return select(gearDimensions(svg),'已画好的齿轮保持不动。孔径和齿宽需量纸本，键槽尺寸按孔径查表。');
  }
  if(id==='7-5-1-2')nodes.slice(12).forEach(n=>n.remove());
  if(id.startsWith('8-4-4-')){nodes.at(-1).remove();for(const n of nodes.slice(20))if(n.localName==='rect')n.setAttribute('fill','none');return select(nodes.slice(20,-1))}
  if(ranges[id]){
    const targets=ranges[id].split(' ').flatMap(r=>{
      const [a,b]=r.split('-');return nodes.slice(+a,b===''?nodes.length:Number(b??a)+1);
    });
    return select(targets);
  }
  if(id.startsWith('11-1-'))return select(nodes,'先定中心和孔位，浅画辅助线。每次转折提笔换向，最后擦除辅助线。');
  return select(nodes,id.startsWith('11-')?'演示模型的投影图，三维形体可在模型页查看。':'按本题要求绘制参考图，橙色标出正在画的线。');
}


// CAD print coordinates. Anchor each branch on the actual endpoints of the given drawing.
function registeredIntersection(item,svg,select){
  const [x,y,w,h,view,count,note]={
    '3-6-1':[5000,28134.56,495000,323547.44,'主视图',1,'在主视图补一条向右凸的相贯线。'],
    '3-6-2':[504000,28134.56,489000,323547.44,'左视图',2,'只在左视图补外、内两条孔口线。'],
    '3-6-3':[5000,354495.456,495000,346055.088,'主视图',2,'只补主视图的两条相贯线。先画外接缝实线，再画内孔口虚线。'],
    '3-6-4':[504000,354495.456,489000,346055.088,'主视图',4,'只补主视图的两条对角实线和两段内部虚线。']
  }[item.id];
  const paths=[...svg.querySelectorAll(`g[aria-label="${view}"] path[stroke="#00776c"]`)];
  if(paths.length!==count||item.image!=='assets/workbook/'+item.id+'.svg')throw Error('Missing original projection');
  const original=document.createElementNS(svg.namespaceURI,'image');
  const unit=500;
  svg.setAttribute('viewBox',`0 0 ${w/unit} ${h/unit}`);
  original.setAttribute('href',item.image);
  original.setAttribute('width',w/unit);original.setAttribute('height',h/unit);
  for(const p of paths){
    const hidden=p.hasAttribute('stroke-dasharray');
    function register(a,b){
      if(item.id==='3-6-1')return [53776+(a-103.369)*376.4,91184+(b-132.688)*88074/234];
      if(item.id==='3-6-2')return [741236+(a-690.024)*69725/196.952,hidden?97561+(b-147.561)*354:71873+(b-75)*354];
      if(item.id==='3-6-4')return [595431+(a-284.032)*335.26,470584+(b-263.245)*335.26];
      const [x0,span,y0,left,right,top,dy]=hidden?[178.633,144.497,206.901,77274,133054,439989,0]:[133.477,234.808,140.356,59843,150485,414301,67];
      const t=(a-x0)/span;
      return [left+(right-left)*t,top+dy*t+(b-y0)*386.08];
    }
    p.setAttribute('d',p.getAttribute('d').replace(/([\d.]+) ([\d.]+)/g,(_,a,b)=>{
      const [u,v]=register(+a,+b);
      return [(u-x)/unit,(v-y)/unit].join(' ');
    }));
    p.setAttribute('fill','none');p.setAttribute('stroke-width',hidden?2.5:3.4);
    if(hidden)p.setAttribute('stroke-dasharray','8 5');
  }
  svg.replaceChildren(original,...paths);
  return select(paths,'教材原图 · '+note);
}


// Dimensioning exercise. Keep unknown paper measurements symbolic.
function gearDimensions(svg){
  const result=[];
  const add=(tag,attrs,parent=svg)=>{
    const node=document.createElementNS(svg.namespaceURI,tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);return node;
  };
  const marker=add('marker',{id:'paper-gear-arrow',viewBox:'0 0 10 6',refX:10,refY:3,markerWidth:8,markerHeight:5,orient:'auto-start-reverse'},svg.querySelector('defs'));
  add('path',{d:'M0 0L10 3L0 6Z',fill:'#00746b'},marker);
  function dimension(title,d,ext,x,y,action){
    const style={stroke:'#00746b','stroke-width':1.6,fill:'none'};
    const arrow='url(#paper-gear-arrow)';
    for(const line of ext)result.push(add('path',{...style,d:line}));
    result.push(add('path',{...style,d,'marker-start':arrow,'marker-end':arrow}));
    const label=add('text',{x,y,fill:'#006358','font-size':18,'text-anchor':'middle',stroke:'white','stroke-width':5,'paint-order':'stroke'});
    label.textContent=title;result.push(label);
    for(const n of result)if(!n.dataset.dimension){n.dataset.dimension=title;n.dataset.action=action}
  }
  dimension('Ø44','M95.58 175L400.42 351',[],345,308,'沿通过圆心的直径画尺寸线，两端箭头指向齿顶圆。齿顶直径为 2 × (20 + 2) = 44 mm。');
  dimension('键槽宽 b','M224 68H272',['M224 160V61','M272 160V61'],248,61,'从键槽两侧引出尺寸界线，水平标注槽宽 b。数值按实测孔径对应的平键规格填写。');
  dimension('Ød','M191.43 319.57L304.57 206.43',[],211,287,'用实测的轮毂孔径替换 d。直径线应通过圆心。');
  dimension('d + t₂','M470 160.6V343',['M272 160.6H478','M248 343H478'],503,244,'由孔的对侧母线量到键槽底，标出孔径加毂槽深度。');
  dimension('齿宽 B','M628 470H748',['M628 439V478','M748 439V478'],688,462,'在轴向剖视图的两端面之间标注齿宽 B，数值从纸质原图量得。');
  return result;
}

