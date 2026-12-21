'use strict';

// Preserve the source's local coordinate systems, clips, hatch patterns and line styles.
// Only use the workbook's own SVGs. Imported photos and user drawings never enter this player.
async function loadDiagramLesson(item) {
  const file=item.answer.image;
  if(!/^assets\/[\w./-]+\.svg$/.test(file)) throw Error('Unknown worksheet diagram');
  const response=await fetch(file+'?v=30');
  if(!response.ok) throw Error('Missing diagram');
  const source=new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement;
  if(source.localName!=='svg') throw Error('Invalid diagram');
  const ns='http://www.w3.org/2000/svg';
  const allowed=new Set(['svg','g','path','rect','circle','ellipse','text','defs','clipPath','marker','pattern','title']);
  for(const node of [source,...source.querySelectorAll('*')]){
    if(!allowed.has(node.localName)||node.namespaceURI!==ns)throw Error('Invalid element');
    for(const {name,value} of [...node.attributes]){
      if(/^on|href/i.test(name)||/url\((?!#)/i.test(value))throw Error('Invalid reference');
      if(name==='id')node.setAttribute(name,'paper-ref-'+value);
      if(value.includes('url(#'))node.setAttribute(name,value.replaceAll('url(#','url(#paper-ref-'));
    }
  }
  const make=tag=>document.createElementNS(ns,tag);
  const aids=/^(2-|3-1-)/.test(item.id)?[...source.querySelectorAll('path[stroke="#8aa2aa"],path[stroke="#8fa6ac"]')].map(node=>({node,parent:node.parentNode})):[];
  const task=paperTask(item,source);
  const underlay=source.querySelector('image');
  if(underlay && window.Image.prototype.decode){
    const image=new Image();
    image.src=underlay.getAttribute('href');
    await image.decode();
  }
  const [,,W,H]=source.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number);
  const scale=610/Math.max(W,H);
  const svg=document.adoptNode(source);
  svg.removeAttribute('width');svg.removeAttribute('height');
  svg.setAttribute('x',12);svg.setAttribute('y',12);
  svg.style.width=W*scale+'px';svg.style.height=H*scale+'px';
  svg.setAttribute('width',W*scale);svg.setAttribute('height',H*scale);
  svg.setAttribute('overflow','visible');
  const inherit=(node,attr)=>{
    for(let n=node;n&&n!==svg.parentNode;n=n.parentElement) if(n.hasAttribute(attr))return n.getAttribute(attr);
    return '';
  };
  const attr=(node,props)=>{for(const k in props)node.setAttribute(k,props[k]);return node};
  // Preserve short chords of a smooth projection, but lift at corners.
  function segments(d,starts=new Set()) {
    const tokens=d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g)||[];
    const out=[];
    let x=0,y=0,x0=0,y0,cmd,i=0,prev;
    while(i<tokens.length){
      if(/^[a-z]$/i.test(tokens[i]))cmd=tokens[i++];
      if(!cmd)return [d];
      const c=cmd.toUpperCase(),len={M:2,L:2,H:1,V:1,A:7,C:6,Q:4,T:2,Z:0}[c];
      if(len==null)return [d];
      const a=tokens.slice(i,i+=len).map(Number);
      if(a.length!==len||a.some(isNaN))return [d];
      const rel=cmd!==c, u=c==='Z'?x0:c==='V'?x:a[c==='H'?0:len-2]+(rel?x:0),
        v=c==='Z'?y0:c==='H'?y:a[len-1]+(rel?y:0);
      if(c==='M'){
        starts.add(out.length);x0=u;y0=v;cmd=rel?'l':'L';prev=null;
       }else if(c==='T'&&/[QqTt]/.test(out.at(-1)||'')){
        out[out.length-1]+=cmd+a.join(' ');prev=null;
      }else if('ACQT'.includes(c)){
        out.push('M'+x+' '+y+cmd+a.join(' '));prev=null;
      }else if(u!==x||v!==y){
        const dx=u-x,dy=v-y,r=Math.hypot(dx,dy);
        const smooth=prev&&(prev.dx*dx+prev.dy*dy)>0.981*prev.r*r;
        if(smooth)out[out.length-1]+='L'+u+' '+v;
        else out.push('M'+x+' '+y+'L'+u+' '+v);
        prev={dx,dy,r};
      }
      if(c==='Z')cmd=null;
      x=u;y=v;
    }
    return out.length?out:[d];
  }
  const scopes=new WeakMap();
  function uniqueLines(pieces,node,layer){
    if(node.hasAttribute('marker-end')||node.hasAttribute('marker-start'))return pieces;
    const parent=node.parentNode;
    if(!scopes.has(parent))scopes.set(parent,new Map());
    const map=scopes.get(parent),result=[];
    const pen=JSON.stringify([node.getAttribute('transform'),layer===0?'axis':'edge']);
    for(const d of pieces){
      const m=/^M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)$/.exec(d);
      if(!m){
        const coords=d.slice(1).split('L');
        const key=pen+(/^[M0-9.L -]+$/.test(d)?[coords.join('/'),coords.reverse().join('/')].sort()[0]:d);
        if(!map.has(key))result.push(d);
        map.set(key,true);continue
      }
      const [x,y,u,v]=m.slice(1).map(Number),h=y===v;
      if(!h&&x!==u){
        const k=pen+[x+' '+y,u+' '+v].sort().join('/');
        if(!map.has(k))result.push(d);
        map.set(k,true);continue;
      }
      const k=pen+(h?'h'+y:'v'+x),a=h?x:y,b=h?u:v;
      let spans=[[Math.min(a,b),Math.max(a,b)]];
      const taken=map.get(k)||[];
      for(const [lo,hi] of taken)spans=spans.flatMap(([l,r])=>[[l,Math.min(r,lo)],[Math.max(l,hi),r]].filter(([p,q])=>q>p));
      map.set(k,taken.concat(spans));
      for(let [p,q] of spans){
        if(a>b)[p,q]=[q,p];
        result.push(h?'M'+p+' '+y+'L'+q+' '+y:'M'+x+' '+p+'L'+x+' '+q);
      }
    }
    return result;
  }

  // Intersect parallel pencil passes with solid sections in their own drawing coordinates.
  const workshop=["6-4-1","6-4-2","6-5-3","6-5-4","6-6-1","6-6-2","6-6-3","6-7-1","6-7-2","6-8-1","6-8-2","6-8-3","6-9-1","6-9-2","6-9-3","6-10-1-1","6-10-1-2","6-10-2","6-11-1","8-2-3-1","8-2-3-2","8-5-1","8-6-1","8-7-1","8-8-6","8-9-1","8-10-9","8-12-6","8-14-10","9-2-1","9-3-1","9-4-1","9-6-1","9-8-9","9-9-6","9-11-8","9-12-5","10-1-1","10-1-2","10-1-3","10-1-4","10-2-1","10-2-2","10-2-3","10-2-4","10-3-1","10-3-2","10-4-1","10-4-2","10-5-1","10-6-1","11-4-3"].includes(item.id);
  if(workshop||item.id==="9-13-8"||/^7-(2-2-|3-|5-[234])/.test(item.id)||item.id.startsWith("6-3-")){
    for(const n of [...task.targets]){
      const m=/^url\(#paper-ref-(h2?|hatch|counter-hatch|section|reverse)\)$/.exec(n.getAttribute('fill'));
      if(!m)continue;
      if(workshop&&n.localName!=="path")continue;
      const pattern=svg.querySelector('#paper-ref-'+m[1]),sample=pattern.querySelector('path');
      const step=+pattern.getAttribute('width'),sign=['h2','counter-hatch','reverse'].includes(m[1])?-1:1;
      const circle=n.localName==='circle',x=+n.getAttribute('cx'),y=+n.getAttribute('cy'),r=+n.getAttribute('r');
      if(item.id.startsWith('6-3-')||workshop&&(!inherit(n,'stroke')||inherit(n,'stroke')==='none'))n.dataset.fixedEdges='1';
      const edges=circle?[]:segments(n.getAttribute('d')).flatMap(d=>{
        const [a,b,c,e,u,v]=d.slice(1).split(/[ LQ]/).map(Number);
        // Keep semicircular section boundaries in the hatch clipping polygon.
        if(d.includes('A')){
          const [x0,y0,rx,ry,rotation,large,sweep,x1,y1]=d.slice(1).trim().split(/[ A,]+/).map(Number);
          if(rx===ry && Math.abs(Math.hypot(x1-x0,y1-y0)-2*rx)<1e-5){
            const angle=Math.atan2(y0-y1,x0-x1);
            const point=i=>{
              const t=angle+(sweep?1:-1)*Math.PI*i/80;
              return [(x0+x1)/2+rx*Math.cos(t),(y0+y1)/2+ry*Math.sin(t)];
            };
            return Array.from({length:80},(_,i)=>[...point(i),...point(i+1)]);
          }
        }
        if(!d.includes('Q')){
          const coords=d.slice(1).split('L').map(pt=>pt.split(' ').map(Number));
          return coords.slice(1).map((pt,j)=>[...coords[j],...pt]);
        }
        const at=t=>[(1-t)**2*a+2*t*(1-t)*c+t*t*u,(1-t)**2*b+2*t*(1-t)*e+t*t*v];
        return Array.from({length:16},(_,i)=>[...at(i/16),...at((i+1)/16)]);
      });
      const levels=circle?[x+sign*y-r*Math.SQRT2,x+sign*y+r*Math.SQRT2]:edges.map(([u,v])=>u+sign*v);
      n.setAttribute('fill','none');
      if(item.id==='7-5-3'&&n.getAttribute('d')==='M0 -19H16V-15H0Z'){
        const left=n.closest('g[transform^="translate"]').getAttribute('transform')==='translate(0 0)';
        n.setAttribute('d',left?'M0 -15H1M0 -15V-19H16V-18':'M0 -18V-19H16V-15H13');
      }
      if(item.id==='7-5-2'&&n.dataset.fixedEdges)n.removeAttribute('d');
      for(let k=Math.ceil(Math.min(...levels)/step)*step;k<Math.max(...levels);k+=step){
        let hits=[];
        const winding=[];
        if(circle){
          const delta=(k-x-sign*y)/2,a=Math.sqrt(Math.max(0,r*r/2-delta*delta));
          hits.push(x+delta-a,x+delta+a);
        }else for(const [a,b,c,d] of edges){
          const i=a+sign*b,j=c+sign*d;
          if((i<=k)!==(j<=k)){
            const at=a+(c-a)*(k-i)/(j-i);
            hits.push(at);winding.push([at,j>i?1:-1]);
          }
        }
        if(n.getAttribute('fill-rule')==='nonzero'){
          let total=0;hits=[];
          for(const [at,dir] of winding.sort((a,b)=>a[0]-b[0])){
            if(!total||!(total+dir))hits.push(at);
            total+=dir;
          }
        }
        hits.sort((a,b)=>a-b);
        for(let j=1;j<hits.length;j+=2){
          const a=hits[j-1],b=hits[j];if(b-a<step*.03)continue;
          // A hatch exactly on the countersink slope is already covered by the outline.
          if(edges.some(([x,y,u,v])=>x+sign*y===k&&u+sign*v===k&&Math.min(x,u)<=a&&Math.max(x,u)>=b))continue;
          const line=make('path');
          line.setAttribute('d','M'+a+' '+sign*(k-a)+'L'+b+' '+sign*(k-b));
          line.setAttribute('stroke',sample.getAttribute('stroke'));line.setAttribute('stroke-width',sample.getAttribute('stroke-width'));
          if(workshop&&n.hasAttribute('transform'))line.setAttribute('transform',n.getAttribute('transform'));line.dataset.hatch=sign>0?'向右上':'向右下';n.before(line);task.targets.add(line);
        }
      }
      if(n.dataset.fixedEdges){task.targets.delete(n);n.remove()}
    }
  }
  const layers=[[],[],[],[],[],[],[]];
  const nodes=[...svg.querySelectorAll('path,circle,ellipse,rect,text')].filter(n=>!n.closest('defs,marker,pattern,clipPath'));
  const captions=['定位基准与中心线','画主要轮廓','补圆弧与孔位','补不可见轮廓','补细部与剖面','尺寸与引线','标记与文字'];
  const instructions=[
    ['先核对中心和投影方向，沿高亮位置轻画定位线。','对正同一特征在不同视图中的位置，长画相交。'],
    ['找准高亮线的两个端点，沿示范方向落笔，转折处换尺。','以题给尺寸确定边界，注意轮廓相接处。'],
    ['先找圆心、半径或曲线控制点，依次连好弧段。','核对同心关系和相切位置，避免在接头处折断。'],
    ['沿提示的位置分段画虚线，在棱边交接处留意线段的起止。','先从观察方向判断遮挡。重合时优先保留可见轮廓。'],
    ['补齐该处的细实线。遇到剖面，按材料边界控制线段的起止。','孔腔留白，同一零件的同一剖面保持方向与间距一致。'],
    ['核对所指部位，沿示范方向补上引线、尺寸线或箭头。','尺寸以题意和原图标注为准，不能直接量屏幕。'],
    ['在对应位置写上点名、尺寸或说明，逐项核对。','留出字高和间隔，避免文字与图线混在一起。']
  ];
  function classify(n,d) {
    const fill=inherit(n,'fill'), dash=inherit(n,'stroke-dasharray'), stroke=inherit(n,'stroke');
    if(n.dataset.sweep&&!dash)return 2;
    if(n.dataset.dimension)return 5;
    if(n.localName==='text')return 6;
    if(item.id.startsWith('10-')&&stroke==='#536e7d'&&!dash)return 5;
    if(n.hasAttribute('marker-end')||n.hasAttribute('marker-start'))return 5;
    if(fill.startsWith('url('))return 4;
    if(dash && dash!=='none')return dash.split(/[,\s]+/).length>=4?0:3;
    if(n.localName==='circle'||n.localName==='ellipse'||/[AaCcQq]/.test(d)||(!d.slice(1).includes('M')&&(d.match(/L/g)||[]).length>20))return 2;
    if(!stroke||stroke==='none')return 5;
    return 1;
  }
  // Visible outlines take precedence where projected edges coincide.
  const stamps=new WeakMap();
  const priority=n=>inherit(n,'stroke-dasharray')?1:0;
  // A rounded rectangle is eight ruler/compass operations.
  for(const n of nodes.slice()){
    if(!task.targets.has(n)||n.localName!=='rect'||inherit(n,'fill')!=='none'||!inherit(n,'stroke'))continue;
    const [x,y,w,h,r]=['x','y','width','height','rx'].map(k=>Number(n.getAttribute(k)));
    const arc=r?'A'+r+' '+r+' 0 0 1 ':'L';
    const p=make('path');
    for(const a of n.attributes)if(!['x','y','width','height','rx','ry'].includes(a.name))p.setAttribute(a.name,a.value);
    p.setAttribute('d','M'+(x+r)+' '+y+'H'+(x+w-r)+arc+(x+w)+' '+(y+r)+'V'+(y+h-r)+arc+(x+w-r)+' '+(y+h)+'H'+(x+r)+arc+x+' '+(y+h-r)+'V'+(y+r)+arc+(x+r)+' '+y+'Z');
    nodes[nodes.indexOf(n)]=p;task.targets.add(p);n.replaceWith(p);
  }
  const compounds=[];
  for(const node of [...nodes].sort((a,b)=>priority(a)-priority(b))){
    if(!task.targets.has(node))continue;
    if(node.localName==='circle'||node.localName==='text'){
      const parent=node.parentNode;
      if(!stamps.has(parent))stamps.set(parent,new Set());
      const seen=stamps.get(parent);
      if(seen.has(node.outerHTML)){node.remove();continue}
      seen.add(node.outerHTML);
    }
    const d=node.getAttribute('d')?.trim()||'';
    if(node.localName==='path'&&!d)continue;
    if(node.localName==='rect'&&['white','#fff','#ffffff'].includes(inherit(node,'fill'))&&!inherit(node,'stroke'))continue;
    if(workshop&&node.getAttribute('fill')==='#fbfdfd')node.setAttribute('fill','none');
    const layer=classify(node,d);
    const view=node.closest('g[aria-label]')?.getAttribute('aria-label')||node.closest('g[transform]')?.querySelector('text')?.textContent?.replace(/补画\s*·\s*/,'')||'';
    const fill=inherit(node,'fill');
    let pieces=[d];const offsets=new Map();
    if(d && !node.dataset.sweep && layer!==4 && (layer!==5||item.id.startsWith('10-')) && (!fill||fill==='none') && !node.hasAttribute('marker-end') && !node.hasAttribute('marker-start')){
      const starts=new Set(),raw=segments(d,starts);
      if(inherit(node,'stroke-dasharray')){
        let carry=0,lastEnd='';
        for(const [i,part] of raw.entries()){
          if(starts.has(i))carry=0;
          const arc=part.match(/^M([-\d.]+) ([-\d.]+)A([\d.]+) ([\d.]+) 0 ([01]) [01] ([-\d.]+) ([-\d.]+)$/);
          if(arc&&arc[3]===arc[4]){
            offsets.set(part,carry);
            const [,x,y,r,,large,u,v]=arc.map(Number);
            const angle=2*Math.asin(Math.min(1,Math.hypot(x-u,y-v)/(2*r)));
            carry+=r*(large?2*Math.PI-angle:angle);lastEnd=u+' '+v;continue;
          }
          const [start,...ends]=part.slice(1).split('L');
          if(!ends.length||start!==lastEnd)carry=0;
          offsets.set(part,carry);
          lastEnd=start;
          for(const end of ends){
            const [x,y]=lastEnd.split(' ').map(Number),[u,v]=end.split(' ').map(Number);
            carry+=Math.hypot(u-x,v-y);lastEnd=end;
          }
        }
      }
      pieces=node.dataset.hatch?raw:uniqueLines(raw,node,layer);
      if(workshop){
        const clip=node.closest('g[clip-path]')?.getAttribute('clip-path')||'';
        const side=/outer-half|below-split/.test(clip)?-1:/cut-half|above-split/.test(clip)?1:0;
        if(side)pieces=pieces.flatMap(part=>{
          if(!/^M[-.0-9 L]+$/.test(part))return [part];
          const p=part.slice(1).split('L').map(pt=>pt.split(' ').map(Number)),out=[];
          for(let i=1;i<p.length;i++){
            let [x,y]=p[i-1],[u,v]=p[i];
            if(Math.max(x*side,u*side)<=0)continue;
            if(x*side<0){y+=(v-y)*x/(x-u);x=0}
            if(u*side<0){v+=(y-v)*u/(u-x);u=0}
            if(x!==u||y!==v)out.push('M'+x+' '+y+'L'+u+' '+v);
          }
          return out
        });
      }
    }
    // Separate disjoint strokes without changing the winding rule of filled regions.
    if(!workshop && pieces.length===1 && (!fill||fill==='none') && !node.dataset.sweep &&
      !node.hasAttribute('marker-end') && !node.hasAttribute('marker-start') && /^M.+M/.test(d))
      pieces=d.split(/(?=M)/);
    if(item.id==='11-4-3' && d==='M-116 28V19M120 28V19')pieces=d.split(/(?=M)/);
    if(item.id==='6-1-3' && d==='M-51 0H0M0 0L-15 -4V4Z')pieces=['M-51 0H0','M0 0L-15 -4V4Z'];
    const compound=!workshop&&item.id.startsWith('9-') && node.getAttribute('fill-rule')==='evenodd' && fill==='#fbfdfd' && /^M.+M/.test(d);
    if(compound)pieces=[...new Set(segments(d))];
    if(!pieces.length){node.remove();continue}
    const bundle=document.createDocumentFragment();
    for(const piece of pieces){
      const n=pieces.length===1?node:node.cloneNode(false);
      if(compound)n.setAttribute('fill','none');
      if(offsets.get(piece))n.setAttribute('stroke-dashoffset',offsets.get(piece));
      if(piece){n.setAttribute('d',piece);if(pieces.length!==1)bundle.append(n)}
      const k=layer===2 && /^M[^a-zA-Z]+L[^a-zA-Z]+$/.test(piece)?1:layer;
      if (!piece && n.localName==='path') continue;
      const line=piece.match(/^M(-?[\d.]+)[ ,]+(-?[\d.]+)L(-?[\d.]+)[ ,]+(-?[\d.]+)$/);
      let label=n.localName==='circle'?'圆':n.localName==='ellipse'?'椭圆':k===2?'曲线':'图线';
      if(line) label=+line[1]===+line[3]?'竖线':+line[2]===+line[4]?'水平线':'斜线';
      if(k===6)label=n.textContent.trim().slice(0,16);
      layers[k].push({node:n,label,view,canDraw:n.getAttribute('stroke-width')!=='0' && n.localName!=='text' && !fill.startsWith('url(') && !!inherit(node,'stroke') && inherit(node,'stroke')!=='none'});
      if(pieces.length!==1)layers[k].at(-1).canDraw=true;
    }
    if(compound && pieces.length>1){
      // Restore the exact even-odd mask after all outline strokes are in place.
      compounds.push({node,parts:[...bundle.children]});
      node.style.visibility='hidden';node.before(bundle);
    }else if(pieces.length!==1)node.replaceWith(bundle);
  }
  const steps=[],batches=[],checks=item.answer.checks||[];
  // Highly tessellated model projections can have thousands of tiny chord segments.
  // Keep them in short groups and reveal the actual segments successively.
  function supportViews(){
    const all=layers.flat().sort((a,b)=>a.node.compareDocumentPosition(b.node)&4?-1:1);
    const axis=all.filter(s=>layers[0].includes(s)),part=all.filter(s=>s.node.dataset.feature);
    const dims=all.filter(s=>!part.includes(s)&&!axis.includes(s));
    const third=item.id==='5-8-3';
    function pencil(s,group,title,action,tool='直尺、铅笔'){
      steps.push({group,title,action,tool,reason:checks[group.startsWith('俯')?1:0],stroke:batches.length});
      batches.push([s]);
    }
    for(const s of axis)pencil(s,'定位','中心线 · '+s.label,'细点画线通过孔心，长画相交，两端伸出轮廓。');
    for(const view of ['主视图','俯视图','左视图']){
      for(const s of part.filter(s=>s.view===view)){
        const n=s.node,d=n.getAttribute('d')||'',f=n.dataset.feature;
        const curve=f.includes('相贯'),round=n.localName==='circle'||d.includes('A'),dash=n.hasAttribute('stroke-dasharray');
        const name=dash?'虚线':curve?'相贯线':round?(d?'圆弧':'圆'):'实线';
        pencil(s,view,name+' · '+f,curve?'按孔与筒壁的交点平顺连接，注意内壁交线被遮挡。':round?(d?'以相切处为起止点，按标注半径画弧。':'以轴线交点为圆心，用标注直径的一半画圆。'):dash?'此段被遮挡，只画到轮廓或交线处，不能盖住实线。':'沿投影对正端点，画到转角提笔。',curve?'曲线板、铅笔':round?'圆规、铅笔':'三角板、铅笔');
      }
    }
    for(let i=0;i<dims.length;i++){
      const s=dims[i],n=s.node,label=dims.slice(i).find(t=>t.node.localName==='text')?.node.textContent||'';
      const name=n.localName==='text'?'写入':n.getAttribute('fill')==='#08665f'?'箭头':n.getAttribute('stroke-width')==='1.35'?'引线':'尺寸及界线';
      pencil(s,'标注尺寸',name+' · '+label,name==='写入'?'按实际尺寸标写，文字避开图线。':name==='箭头'?'尖端落在尺寸界线或所指轮廓上。':'从对应轮廓引出，逐段画细实线。');
    }
    if(batches.length!==all.length)throw Error('Unplaced projection stroke '+item.id);
  }
  function chains(paths){
 const at=new Map(),unused=new Set(paths),p=n=>n.node.getAttribute('d').slice(1).split('L');
 for(const n of paths)for(const a of p(n)){if(!at.has(a))at.set(a,[]);at.get(a).push(n)}
 const vec=(a,b)=>b.split(' ').map((v,i)=>v-a.split(' ')[i]);
 const len=v=>Math.hypot(...v),dot=(a,b)=>(a[0]*b[0]+a[1]*b[1])/len(a)/len(b);
 const runs=[];
 for(const n of paths){
   if(!unused.delete(n))continue;
   const points=p(n),taken=[n];
   for(let end=0;end<2;end++){
     while(true){
       const a=points.at(-1),v=vec(points.at(-2),a);
       const options=at.get(a).filter(m=>unused.has(m)).map(m=>{
         const b=p(m).find(x=>x!==a),w=vec(a,b),score=dot(v,w);
         return {m,b,score,ratio:Math.max(len(w)/len(v),len(v)/len(w))};
       }).filter(o=>o.score>.90&&(o.ratio<4||o.score>.99995)).sort((x,y)=>y.score-x.score);
       if(!options.length)break;
       const {m,b}=options[0];unused.delete(m);taken.push(m);points.push(b);
       if(b===points[0])break;
     }
     points.reverse();
   }
   const vals=points.map(a=>a.split(' ').map(Number)),xs=vals.map(p=>p[0]),ys=vals.map(p=>p[1]);
   const l=Math.min(...xs),r=Math.max(...xs),u=Math.min(...ys),b=Math.max(...ys);
   runs.push({n,taken,points,x:(l+r)/2,y:(u+b)/2,w:r-l,h:b-u,closed:points[0]===points.at(-1)});
 }
 return runs
}
  function drawWorkshop(){
    // A CAD exporter can split one continuous run into thousands of chords.
    const buckets=new Map(),skip=new Set();
    for(const [k,layer] of layers.entries())for(const pen of layer){
      const n=pen.node,d=n.getAttribute('d')||'';
      if(k===0||k===3||k>3||n.dataset.hatch||!pen.canDraw||!/^M[-.0-9]+ [-.0-9]+L[-.0-9]+ [-.0-9]+$/.test(d))continue;
      if(!buckets.has(n.parentNode))buckets.set(n.parentNode,new Map());
      const map=buckets.get(n.parentNode),key=[k,n.getAttribute('transform'),inherit(n,'stroke'),inherit(n,'stroke-width'),inherit(n,'stroke-dasharray')].join('/');
      if(!map.has(key))map.set(key,[]);
      map.get(key).push(pen);
    }
    for(const map of buckets.values())for(const lines of map.values()){
      for(const run of chains(lines)){
        if(run.taken.length<2)continue;
        run.n.node.setAttribute('d','M'+run.points.join('L'));
        for(const other of run.taken.slice(1)){skip.add(other);other.node.remove()}
        const [x,y]=run.points[0].split(' ').map(Number);
        if(run.w&&run.h&&run.points.some(pt=>{
          const [a,b]=pt.split(' ').map(Number);
          return Math.abs((a-x)*(run.y-y)-(b-y)*(run.x-x))>.01
        }))run.n.label=run.closed?'闭合曲线':'圆弧或过渡线';
      }
    }
    const main={
      '6-4-1':'主视全剖、左视半剖与俯视','6-4-2':'轴孔半剖与左视全剖','6-5-3':'立筒、底板与纵肋','6-5-4':'台阶孔与底部横孔',
      '6-6-1':'耳孔与竖向阶梯孔局部剖','6-6-2':'顶孔与侧接管局部剖','6-6-3':'B—B 斜剖转正',
      '6-7-1':'阶梯剖过安装孔及长槽','6-7-2':'阶梯剖过不同排的孔',
      '6-8-1':'绕公共轴展开两臂','6-8-2':'转正斜肋后投影','6-8-3':'转正连接耳并投影',
      '6-9-1':'连杆倒 T 形断面','6-9-2':'按轴向次序画三个断面','6-9-3':'径向孔与键槽断面',
      '6-10-1-1':'立筒、底座与安装沉孔','6-10-1-2':'台阶孔、底座与凸台','6-10-2':'壳体主剖与相贯孔','6-11-1':'底板、吊耳与立筒',
      '8-5-1':'叉架槽口、轴孔与肋','8-6-1':'箱体轴孔与安装底座','8-7-1':'阀体及相交通道','8-14-10':'G—G 主缸与侧腔',
      '9-2-1':'千斤顶底座与升降组件','9-3-1':'旋塞阀体、塞芯与压盖','9-4-1':'回油阀阀座与弹簧','9-6-1':'手压阀阀杆与杠杆',
      '9-8-9':'件 1、件 2 分别投影','9-9-6':'阀体内腔与安装耳','9-11-8':'件 2、件 5 的配合部位','9-12-5':'轴套、螺杆与导杆',
      '10-1-1':'从 B 点定位折线','10-1-2':'椭圆与圆角方框','10-1-3':'开口、圆头和孔','10-1-4':'六角孔与公切轮廓',
      '10-2-1':'六等分槽口','10-2-2':'分度齿与四个弧槽','10-2-3':'相切曲线和长孔','10-2-4':'倾斜孔组和窗口',
      '10-3-1':'双孔支座三视图','10-3-2':'肋板与四孔底座三视图','10-4-1':'轴孔和横孔','10-4-2':'三个投影与剖切边界',
      '10-5-1':'端盖轴向剖视与端面','10-6-1':'螺钉与连接板','11-4-3':'箱体主剖及局部视图'
    }[item.id]||'标注尺寸';
    const ordered=[];
    for(const [k,list] of layers.entries())for(const s of list){
      if(skip.has(s))continue;
      const n=s.node,d=n.getAttribute('d')||'',h=n.dataset.hatch;
      const axis=k===0,hidden=k===3,text=k===6,dimension=item.id.startsWith('8-2-3-')||k===5||n.dataset.dimension;
      const curve=['circle','ellipse'].includes(n.localName)||/[AaQqCc]/.test(d)||/曲线|过渡线/.test(s.label);
      const name=h?'剖面线':axis?'中心线':hidden?'不可见边':dimension&&!text?'尺寸线或引线':text?'标写':curve?'曲线':'轮廓';
      const label=h?'沿材料画至边界':s.label;
      const action=h?'三角板沿直尺平移，'+h+'画这一条剖面线，遇到孔壁即提笔。':text?'在留空处写入 '+n.textContent+'。':n.dataset.action||(
        axis?'按孔心和对称位置画细点画线，交点处用长画相交。':
        hidden?'沿投影对应的隐藏棱边画虚线，遇到可见边即断开。':
        dimension?'从定位点引出，沿标注方向画至图示端点。':
        curve?(n.localName==='circle'?'针脚对准孔心，按图示半径画一周。':'按定位点和切点画至弧段末端，在交接处提笔。'):
        '沿尺画'+label+'，到交点或转角提笔。');
      const phase=item.id.startsWith('8-2-3-')?5:h?4:axis?0:hidden?3:text?6:dimension?5:1;
      ordered.push({phase,s,group:[captions[0],main,main,captions[3],'分区画剖面线',captions[5],captions[6]][phase],title:name+' · '+label,action,tool:h?'45° 三角板、直尺':text?'铅笔、字规':curve?'圆规、曲线板':'直尺、三角板'});
    }
    ordered.sort((a,b)=>a.phase-b.phase||(a.s.node.compareDocumentPosition(b.s.node)&4?-1:1));
    for(const {phase,s,...step} of ordered){
      steps.push({...step,reason:checks[phase===3||phase===4?1:0]||item.prompt,stroke:batches.length});
      batches.push([s]);
    }
  }
  function projectedParts(){
    const paths=layers.flat(),runs=chains(paths);
    const groups={
      '11-2-1':[
        ['底座','50 63 72 73 77 45 86 57 56 64 71 89 87 88'],
        ['立壁与顶面','8 40 0 3 34 12 18 23 31 47 41 65 74 85'],
        ['底座安装孔','58 59 60 61 62 66 67 68 69 70 78-84'],
        ['侧壁长孔','46 48 75 55 76 49'],
        ['左端凸台','9 28 29 10'],['六孔分布','30 52 54 53 51 11'],
        ['顶台','2 4 33 14 20 26 44 39 13 19 21 27 43 38'],
        ['方口与孔组','17 6 32 16 22 24 35 36 1 7 42 5 37 25 15']
      ],
      '11-2-2':[['端盖外缘与厚度','0 1'],['六孔及可见孔壁','2 3 7 6 12 13 10 11 8 9 4 5']],
      '11-2-3':[['上表面及四角','3 11 13 5 7 16 9 1'],['端盖厚度','0 15 4 10 12'],['四角通孔','6 14 8 2']],
      '11-2-4':[['六角头顶面','0 1 2 4 8 9'],['六角头侧棱','3 6 10 12 5 7 11'],['杆部及末端倒角','13 14 15 16 18 17']],
      '11-3-1':[
        ['底座与安装孔','197 317 341 342 346 192 355 279 310 311 318 340 356-358 312-316 335-339 347-354'],
        ['箱体与长孔','24 22 23 25 42 187 188 3 170 46 135 194 319 320 343 198 199 193 195 345 275 344 196'],
        ['定位左端盖','92 58 109 274 63 220'],
        ['左端盖紧固件','97 93-96 98 103-108 110-133 237-247 256-273 250 249 251-255 276-278 297-309 332-334 232 231 233-236 248 280-296 321-331 205 200-204 206-219 221-230 65 59-62 64 66-91 99-102'],
        ['定位上端盖','0 168 2 171 1 169 30-32 184-186 44 189 56 43 191 57 45 190 134'],
        ['上端盖紧固件','8 7 4-6 9-21 136-153 173 172 174-183 48 47 49-55 154-167 27 26 28 29 33-41']
      ],
      '11-3-2':[
        ['固定箱体底座','246 260 261 290 262 293 247 259 270-272 254-258 263-269'],
        ['箱体与长孔','42 43 104 105 48 97 152 278 283 252 289 292 287 284 291 286 288 285'],
        ['顶台与安装面','51 100 44-46 102 103 50 99 276 150 151 277 281 282 49 52 96 98 148 149 279 280 273 274 47 101 275 60'],
        ['左端凸台','146 147 145 155 156 166 251 153 154'],
        ['左端盖沿轴分离','127 133 179 185 204 241 243 248 157-165 181 182 184 186 205-211 249 250 253'],
        ['左侧螺栓沿孔轴排列','106-126 128-132 134-144 167-178 180 183 187-203 212-240 242 244 245'],
        ['上端盖竖直分离','2 84 3 85 0 40 41 93-95 1 90 33 57'],
        ['顶部螺栓向上分离','21-32 61-66 73-83 86-89 91 92 34-39 53-56 58 59 67-72 4-20']
      ]
    }[item.id];
    const used=new Set();
    for(const [group,order] of groups){
      let count=0;
      for(const token of order.split(' ')){
        const [a,b=a]=token.split('-').map(Number);
        for(let i=a;i<=b;i++){
          if(!runs[i]||used.has(i))throw Error('Invalid projection edge '+item.id+' '+i);
          used.add(i);
          const {n,points,taken,closed,w,h}=runs[i];
          for(const edge of taken.slice(1))edge.node.remove();
          n.node.setAttribute('d','M'+points.join('L'));
          const curve=points.length>2;
          const label=closed?'闭合轮廓':curve?'可见弧段':w<.03?'竖棱':h<.03?'水平棱':'斜棱';
          const action=closed?'先定投影范围，沿可见外缘平顺闭合。':curve?'对准端点，顺着投影画到相切或遮挡处。':'沿轴测方向用尺连到交点，换方向先提笔。';
          steps.push({group,title:group+' · '+label+' '+(++count),tool:curve?'曲线板、铅笔':'直尺、铅笔',action,reason:checks[0],stroke:batches.length});
          batches.push([n]);
        }
      }
    }
    if(used.size!==runs.length)throw Error(item.id+' missing edges '+runs.map((_,i)=>i).filter(i=>!used.has(i)));
  }
  function sketchPlan(){
    const strokes=layers.flat(),byNode=new Map(strokes.map(s=>[s.node,s]));
    const ordered=[...svg.querySelectorAll('path,circle,ellipse')].map(n=>byNode.get(n)).filter(Boolean);
    const axis=ordered.filter(s=>layers[0].includes(s));
    const outline=ordered.filter(s=>s.node.localName==='path'&&!axis.includes(s));
    const holes=ordered.filter(s=>s.node.localName!=='path'&&!axis.includes(s));
    const guides=[];
    function pen(stroke,group,title,action,tool='直尺、铅笔'){
      const erase=tool==='橡皮';
      steps.push({group,title,action,reason:erase?'保留正式的中心线、分度圆和全部轮廓。':checks[0],tool,stroke:batches.length,ms:0});
      batches.push([erase?{...stroke,erase:true}:stroke]);
    }
    function guide(d,action){
      const node=attr(document.createElementNS(ns,'path'),{d,fill:'none',stroke:'#88949d','stroke-width':'.24'});
      outline[0].node.before(node);
      const s={node,canDraw:true,temporary:true};
      guides.push(s);pen(s,'轻画辅助线','辅助线 '+guides.length,action);
    }
    const disk=item.id==='11-1-4';
    axis.sort((a,b)=>Number(b.node.getAttribute('d')?.startsWith('M-74')||false)-Number(a.node.getAttribute('d')?.startsWith('M-74')||false));
    for(const s of axis){
      const round=s.node.localName==='circle';
      pen(s,'定中心与孔位',round?'分度圆':'中心线 · '+s.label,round?'圆规针尖固定在中心，轻画分度圆，保留细点画线。':'用细点画线定中心，长画相交，两端略伸出轮廓。',round?'圆规':'直尺、铅笔');
    }
    if(disk){
      guide('M-23 -23L23 23','用 45° 三角板过圆心作对角线，交分度圆于两个孔心。');
      guide('M-23 23L23 -23','换向画第二条 45° 线，与正交轴一起得到八等分点。');
      guide('M-73 -7H-27','从水平中心线上移 7 mm，轻画四个矩形孔的上界。');
      guide('M-73 7H-27','向下量 7 mm 定下界，检查两线间距 14 mm。');
    }else{
      const pairs={'11-1-1':['M70 -1H80','M70 -3V19'],'11-1-2':['M-23 -18H23','M-23 18H23'],'11-1-3':['M-40 -40L40 40','M-40 40L40 -40']};
      for(const d of pairs[item.id])guide(d,item.id==='11-1-2'?'对齐这一排的孔心和圆角中心。':item.id==='11-1-3'?'平分相邻耳部的夹角，检查相切圆弧的对称性。':'轻画定位线，确定圆心与端部的位置。');
    }
    function circle(s,i){
      const r=+s.node.getAttribute('r'),ellipse=s.node.localName==='ellipse';
      const title=ellipse?'中心椭圆':(disk?(r===11?'中心孔':r===3?'分度孔':'耳孔'):'圆孔')+' Ø'+2*r;
      pen(s,'绘制孔与内轮廓',title+' · '+(i+1),ellipse?'以长、短轴的端点为控制点，用椭圆板连接。':'在对应的交点定圆心，取半径 '+r+' mm，保持开度画圆。',ellipse?'椭圆板':'圆规');
    }
    holes.forEach(circle);
    const boundary=disk?outline.slice(0,18):outline;
    function edge(s,i){
      const d=s.node.getAttribute('d'),r=d.match(/A([\d.]+)/)?.[1];
      const title=r?'圆弧 R'+r:s.label;
      pen(s,'画外形与连接边',title+' · '+(i+1),r?'找准圆心，取 R'+r+'，只画到两个连接点，留出相接部分。':
        disk&&s.label==='斜线'?'在端角两边各量 2 mm，连接两点画 C2 倒角。':'从定位点起笔，沿尺画到下一处转折或圆弧端点，提笔换向。',r?'圆规':'直尺、三角板');
    }
    boundary.forEach(edge);
    if(disk)outline.slice(18).forEach((s,i)=>pen(s,'画四个矩形孔','第 '+(1+Math.floor(i/4))+' 孔 · '+['上边','右边','下边','左边'][i%4],
      ['孔宽 5 mm，首孔距左端 5 mm，以后各孔净距 5 mm。','沿三角板向下画 14 mm 到下界。','向左量 5 mm 画下边。','向上闭合矩形，提笔检查四角。'][i%4]));
    guides.forEach((s,i)=>pen(s,'擦除辅助线','擦去辅助线 '+(i+1),'沿浅色辅助线轻擦，交点处避开正式图线。','橡皮'));
  }
  // Indices refer to surviving worksheet edges in document order, after overlap removal.
  const front='5沿底面画全宽 3定左端高度 4水平封顶 6封右端面 0对齐底板上缘 ';
  // Per-question drawing order. Numbers refer to the split paths in drawing order.
  const practice={
    '8-8-6':'轴颈:1保留孔口的外弧|径向盲孔:2左孔壁 5右孔壁 3钻尖左边 4钻尖右边|剖面:H|标记:0断面名称',
    '8-9-1':'定位:0水平轴 1竖直轴 12分布圆|法兰与内孔:2法兰 11内孔|开槽轴段:3上弧 7下弧 4右槽上沿 5右槽底 6右槽下沿 8左槽下沿 9左槽底 10左槽上沿|孔心:26上孔 29右上横 30右上竖 33右下横 34右下竖 15下孔 18左下横 19左下竖 22左上横 23左上竖|小径:24上孔 27右上 31右下 13下孔 16左下 20左上|大径:25上孔 28右上 32右下 14下孔 17左下 21左上|标记:35说明',
    '8-10-9':'法兰定位:0横轴 1纵轴 6分布圆|同心圆:2外圆 3定位外圆 4凹台 5中心孔|孔心:8右孔 10右下横 11右下纵 13左下横 14左下纵 16左孔 18左上横 19左上纵 21右上横 22右上纵|均布孔:7右孔 9右下孔 12左下孔 15左孔 17左上孔 20右上孔|横孔:24孔轴 23孔口|标记:25说明',
    '8-11-2':'辨认移出断面:0图样类型',
    '8-12-6':'大套筒:0引线 1落点 2名称|小套筒:3引线 4落点 5名称|夹紧凸台:6引线 7落点 8名称',
    '8-12-7':'长度基准:0引线 1落点 2名称|高度基准:3引线 4落点 5名称|宽度基准:6引线 7落点 8名称',
    '8-14-7':'长度基准:0引线 1落点 2名称|宽度基准:3引线 4落点 5名称|高度基准:6引线 7落点 8名称',
    '8-3-1':'A面:0引线 1水平段 2台肩引线 3短边 4长边 5标注横线 6不去除材料圆圈 7数值|B面:8引线 9水平段 10短边 11长边 12标注横线 13去除材料横线 14数值|C面:15短边 16长边 17标注横线 18去除材料横线 19数值|D面:20引线 21水平段 22短边 23长边 24标注横线 25去除材料横线 26数值|E面:27引线 28水平段 29短边 30长边 31标注横线 32去除材料横线 33数值|F面:34引线 35短边 36长边 37标注横线 38去除材料横线 39数值|G面:40引线 41水平段 42短边 43长边 44标注横线 45去除材料横线 46数值|H面:47短边 48长边 49标注横线 50去除材料横线 51数值|其余:52统一标记',
    '8-3-2-1':'套孔:0基本尺寸 1上偏差 2下偏差|轴:3基本尺寸 4上偏差 5下偏差',
    '8-3-2-2':'座孔:0基本尺寸 1上偏差 2下偏差|套外圆:3基本尺寸 4上偏差 5下偏差',
    '8-4-3':'内配合:0直径线 1上箭头 2下箭头 3引线 4水平段 5基本尺寸 6孔代号 7分隔线 8轴代号|外配合:9直径线 10上箭头 11下箭头 12引线 13水平段 14基本尺寸 15孔代号 16分隔线 17轴代号',
    '8-4-4-1':'外圆表面:10竖引线 11箭头 9水平段|圆柱度:0上边 2下边 3左边 1右边 4分格 6圆 7左斜线 8右斜线 5公差值',
    '8-4-4-2':'基准:0延长线 1三角形 2连接线 3上边 5下边 6左边 4右边 7代号|同轴度:19竖引线 20箭头 18水平段 8上边 10下边 11左边 9右边 12第一分格 14第二分格 16同心圆一 17同心圆二 13公差值 15基准代号',
    '8-4-4-3':'基准:0延长线 1三角形 2连接线 3上边 5下边 6左边 4右边 7代号|垂直度:18端面引线 19箭头 8上边 10下边 11左边 9右边 12第一分格 14第二分格 16水平线 17垂线 13公差值 15基准代号',

    '9-13-8':'定位:0螺母轴线 1端面横轴 2端面竖轴|轴向全剖:11上孔壁 20下孔壁 21左端孔内投影 22右端孔内投影 3左上端 12左下端 4上倒角 13下倒角 5上大径 14下大径 6上终止 15下终止 29上小径 30下小径 7上退刀槽 16下退刀槽 8上肩 17下肩 9上槽底 18下槽底 10上端 19下端 23上缘左侧 25上缘右侧 24上缘 26下缘左侧 28下缘右侧 27下缘|B向:31让轴孔 32上槽左 33上槽底 34上槽右 35右上弧 36右槽上 37右槽底 38右槽下 39右下弧 40下槽右 41下槽底 42下槽左 43左下弧 44左槽下 45左槽底 46左槽上 47左上弧|剖面:H',
    '6-3-1':'定位:16上孔轴 15下孔轴|后板:8后边 9顶面 11前边 10底边|凸台:12顶边 14前端|通孔:2上孔上壁 3上孔下壁 0下孔上壁 1下孔下壁|沉孔与槽:13沉孔底面 4下壁 5上壁 6槽底 7槽端|剖面:H',
    '6-3-2':'定位:22横孔轴 21竖孔轴|外轮廓:17后边 19上边 20前肩 16底面 18前边|后部开口:0后槽 1后壁 2上槽底|前台:10后段 12前段 9槽底曲线|竖孔:11左上壁 13右上壁 7左下壁 8右下壁|横孔:3上后段 4上前段 15上交线 5下后段 6下前段 14下交线|剖面:H',
    '6-3-3':'定位:22轴线|下套:6左端 7上壁 8下壁 9上肩 10下肩 11上平台 12底面 16右端 17右台肩|轴孔:1下孔壁 0上孔壁 2键槽顶|连接部:18左柱 19右柱 20左肩 15右肩|叉口:21左端 13右端 14顶面 3分界 5左槽 4右槽|剖面:H',
    '6-3-4':'定位:14水平分界轴|安装耳:2右侧 1上端 0上左 3下端 4下左|外形:8上圆弧 5凸台上边 6左端 7凸台下边 9下圆弧|剖开内腔:10轴孔下壁 11内圆弧 12耳孔上壁 13耳孔下壁|剖面:H',
    '7-2-2-3':'定位:54螺杆轴线|上板:3左接合面 7右接合面 1左顶面 5右顶面 4左边 6右边 2光孔左壁 8光孔右壁|螺纹盲孔:21左边 19右边 20底面 9左孔口 18右孔口 10左大径 17右大径 12左钻孔 15右钻孔 13左钻尖 14右钻尖 24左螺纹余量 27右螺纹余量 25左终止 26右终止|螺柱:42左杆 46右杆 51接合面终止线 49左倒角 47右倒角 11左端 48端面 16右端 22左小径 23右小径 43顶左角 44顶端 45顶右角 50上终止线 52上左小径 53上右小径|垫圈:29左下 33右下 30左端 32右端 28左上 31右上|螺母:34左边 37右边 35左角 38右角 36左顶 39右顶 40左棱 41右棱|俯视:69横轴 70纵轴 55上沿 57下沿 58左沿 56右沿 59垫圈圆 64六角上边 65右上 60右下 61下边 62左下 63左上 66倒角圆 67螺纹大径圆 68小径四分之三圆弧|剖面:H|标写:0名称 71厚度 72俯视说明',
    '7-3-1':'定位:54螺杆轴线|上板:3左接合面 7右接合面 1左顶面 5右顶面 4左边 6右边 2光孔左壁 8光孔右壁|螺纹盲孔:21左边 19右边 20底面 9左孔口 18右孔口 10左大径 17右大径 12左钻孔 15右钻孔 13左钻尖 14右钻尖 24左螺纹余量 27右螺纹余量 25左终止 26右终止|螺柱:42左杆 46右杆 51接合面终止线 49左倒角 47右倒角 11左端 48端面 16右端 22左小径 23右小径 43顶左角 44顶端 45顶右角 50上终止线 52上左小径 53上右小径|垫圈:29左下 33右下 30左端 32右端 28左上 31右上|螺母:34左边 37右边 35左角 38右角 36左顶 39右顶 40左棱 41右棱|俯视:69横轴 70纵轴 55上沿 57下沿 58左沿 56右沿 59垫圈圆 64六角上边 65右上 60右下 61下边 62左下 63左上 66倒角圆 67螺纹大径圆 68小径四分之三圆弧|剖面:H|标写:0名称 71厚度 72俯视说明',
    '7-2-2-1':'定位:43螺杆轴线|上板:3左接合面 7右接合面 1左顶面 5右顶面 4左边 6右边 2光孔左壁 8光孔右壁|下板:11左边 12右边 10左底 13右底 9左孔壁 14右孔壁|螺栓:15头部支承面 18左侧 16右侧 17底面 19左棱 20右棱 35左杆 39右杆 36左倒角 37顶端 38右倒角 40螺纹终止 41左小径 42右小径|垫圈:22左下 26右下 23左端 25右端 21左上 24右上|螺母:27左边 30右边 28左角 31右角 29左顶 32右顶 33左棱 34右棱|俯视:58横轴 59纵轴 44上沿 46下沿 47左沿 45右沿 48垫圈圆 53六角上边 54右上 49右下 50下边 51左下 52左上 55倒角圆 56螺纹大径圆 57小径四分之三圆弧|剖面:H|标写:0名称 60厚度 61俯视说明',
    '7-3-2':'定位:43螺杆轴线|上板:3左接合面 7右接合面 1左顶面 5右顶面 4左边 6右边 2光孔左壁 8光孔右壁|下板:11左边 12右边 10左底 13右底 9左孔壁 14右孔壁|螺栓:15头部支承面 18左侧 16右侧 17底面 19左棱 20右棱 35左杆 39右杆 36左倒角 37顶端 38右倒角 40螺纹终止 41左小径 42右小径|垫圈:22左下 26右下 23左端 25右端 21左上 24右上|螺母:27左边 30右边 28左角 31右角 29左顶 32右顶 33左棱 34右棱|俯视:58横轴 59纵轴 44上沿 46下沿 47左沿 45右沿 48垫圈圆 53六角上边 54右上 49右下 50下边 51左下 52左上 55倒角圆 56螺纹大径圆 57小径四分之三圆弧|剖面:H|标写:0名称 60厚度 61俯视说明',
    '7-3-3':'定位:43螺钉轴线|上件:4左接合面 9右接合面 5左边 10右边 1左顶 6右顶 2左锥面 7右锥面 3左光孔 8右光孔|下件:23左边 21右边 22底面 11左孔口 20右孔口 12左大径 19右大径 14左孔壁 17右孔壁 15钻尖左 16钻尖右|沉头:24左锥面续线 30右锥面续线 25顶左 29顶右 26槽左 28槽右 27槽底|螺杆:31左杆 35右杆 32左倒角 34右倒角 13左端 18右端 33底端 36螺纹终止 39左小径 40右小径 41左余量 42右余量 37左终止 38右终止|俯视:51横轴 52纵轴 44上沿 46下沿 47左沿 45右沿 48外圆 49槽上边 50槽下边|剖面:H|标写:0名称 53支承说明',
    '7-2-2-2':'定位:47螺钉轴线|上件:5左接合面 11右接合面 6左边 12右边 1左顶 7右顶 2左沉孔 8右沉孔 3左台肩 9右台肩 4左光孔 10右光孔|下件:25左边 23右边 24底面 13左孔口 22右孔口 14左大径 21右大径 16左孔壁 19右孔壁 17钻尖左 18钻尖右|圆柱头:26左支承 34右支承 27左边 33右边 28顶左 32顶右 29槽左 31槽右 30槽底|螺杆:35左杆 39右杆 36左倒角 38右倒角 15左端 20右端 37底端 40螺纹终止 43左小径 44右小径 45左余量 46右余量 41左终止 42右终止|俯视:56横轴 57纵轴 48上沿 50下沿 51左沿 49右沿 52外圆 53头部圆 54槽上边 55槽下边|剖面:H|标写:0名称 58支承说明',
    '7-5-2':'节线:18上节线 19下节线|大轮:1上左端 3上右端 2上齿顶 4上齿根 5下左端 7下右端 6下齿顶 8下齿根|小轮:9左上 12右上 10左齿顶 11右齿顶 0遮挡齿顶 13上齿根 14左下 16右下 15下齿顶 17下齿根|剖面:H',
    '7-5-3':'定位:18左轴承中心 37右轴承中心|左内圈:5上左 7上右 6上滚道 4上接触 14下左 16下右 15下滚道 13下接触|左外圈:0上外 2上内 3上左 1上右 9下外 11下内 12下左 10下右 8上钢球 17下钢球|右内圈:23上左 25上右 24上滚道 26上接触 32下左 34下右 33下滚道 35下接触|右外圈:19上外 21上内 22上左 20上右 28下外 30下内 31下左 29下右 27上钢球 36下钢球|剖面:H|尺寸:38左界 39右界 40宽度 41宽度值 42上界 43下界 44直径 45直径值 46左代号 47右代号',
    '7-5-4':'定位:0弹簧轴线|上排截面:21左端圆 24支承圆 26第二圆 28第三圆 30第四圆 32第五圆 34第六圆 36第七圆 38右端圆|下排截面:23左端圆 25第二圆 27第三圆 29第四圆 31第五圆 33第六圆 35第七圆 37支承圆 22右端圆|端部:1左端 3左并紧 2右端 4右并紧|右旋公切线:6左切线 5右切线 8左切线 7右切线 10左切线 9右切线 12左切线 11右切线 14左切线 13右切线 16左切线 15右切线 18左切线 17右切线 20左切线 19右切线|剖面:H|尺寸:39左界 40右界 41自由长度 42长度值 43上界 44下界 45外径 46外径值 47左心 48右心 49节距 50节距值 51簧丝引线 52水平段 53线径',

    '7-2-1-1':'定径:22螺纹 23杆径|紧固端:3左界 4右界 6尺寸线 15左箭头上 16左箭头下 17右箭头上 18右箭头下 21长度|旋入端与公称长度:1左界 2分界 5尺寸线 7左箭头上 8左箭头下 9中左上 10中左下 19旋入端 11中右上 12中右下 13右上 14右下 20公称长度|代号:0螺柱标记',
    '7-2-1-2':'半剖主视:4左界 5右界 6高度尺寸 1高度 7从大径引线 2公称直径|端视:8左界 9右界 10对边尺寸 3对边宽 11顶角引线 12底角引线 13对角尺寸 14对角下限|代号:0螺母标记',
    '7-4-1':'圆柱销:7左母线 8右母线 1左上倒角 2上端面 3右上倒角 4右下倒角 5下端面 6左下倒角|标注:9直径 0销标记',
    '7-4-2':'圆锥销:3小端 1大端 4左母线 2右母线|补剖面:H|标注:6小端直径 5大端直径 7锥度 0销标记',
    '7-4-3-1':'轴端:0轴外圆 1右槽壁 2槽底 3左槽壁|轮毂:4外圆 5孔口圆弧 6右槽壁 7槽顶 8左槽壁|俯视:11槽后缘 13槽前缘 12右端半圆 14左端半圆|剖面:H|标注:9轴槽尺寸 10毂槽尺寸 15键槽尺寸',
    '7-4-3-2':'纵剖:0左端 2右端 1键上缘|横断面:3左侧面 5右侧面 4键顶留隙|剖面:H|标注:6平键标记',
    '7-5-1-2':'端面:1分度圆 0齿顶圆 2齿根圆|轴向剖视:9上分度线 10下分度线 3上齿顶 4下齿顶 5上齿根 8下齿根 6键槽底 7孔壁|剖面:H',
    '7-5-1-3':'端面:0齿顶直径 1齿顶标注 6实测孔径 7孔径 2键槽左界 3键槽右界 4键槽宽度 5宽度 8槽底界线 9对侧界线 10跨径尺寸 11跨径|轴向:12左界 13右界 14齿宽尺寸 15齿宽',

    '7-1-1-1':'主视螺纹:2终止线 0上侧小径 1下侧小径|端面:3大径整圆 4小径四分之三圆|有效长度:5端面界线 6终止界线 7尺寸线 8写数值',
    '7-1-1-2':'孔口和钻孔:0上倒角 5下倒角 1上孔壁 4下孔壁 2钻尖上边 3钻尖下边|螺纹:6上侧大径 8下侧大径 7终止线|端面:9小径整圆 10大径四分之三圆|有效长度:11端面界线 12螺纹界线 13尺寸线 14标长度|钻孔深度:15延长端面界线 16孔深界线 17尺寸线 18标深度',
    '7-1-2':'外螺纹:13上外缘 17下外缘 11上旋合边 4下旋合边 14上倒角 16下倒角 15端面 18终止线 21上小径 22下小径|剖开孔座:12上端面 0顶边 1右侧边 2底边 3下端面 10上台阶 5下台阶 9上孔壁 6下孔壁 8上钻尖 7下钻尖 23上大径 24下大径 19上终止线 20下终止线|剖面:H|旋合长度:25座面界线 26端面界线 27尺寸线 28标长度',
    '7-1-5-1':'定位:17孔轴 18端面水平轴 19端面竖轴|剖开盲孔:10左边 9下边 8右边 0左顶边 7右顶边 1左倒角 6右倒角 2左孔壁 5右孔壁 3钻尖左边 4钻尖右边 11左大径 12右大径 13左终止线 14右终止线|端面:15小径整圆 16大径四分之三圆|剖面:H',
    '7-1-5-2':'定位:22孔轴 23剖面横轴 24剖面纵轴|空心螺杆:0上外缘 4下外缘 2上孔壁 6下孔壁 3左上端面 7左下端面 1右上端面 5右下端面 20上终止线 21下终止线 16上小径 17下小径|套筒:8上外壁 12下外壁 11左上端面 15左下端面 9右上端面 13右下端面 10上内壁 14下内壁 18上大径 19下大径|断面:25套筒外圆 26旋合大径 27通孔 28外螺纹小径|剖面:H|标记:30上方代号 31下方代号 29断面名称'
  };
  if(item.id.startsWith('7-1-4-'))practice[item.id]='引出标记:0从大径引出 1水平折线 2填写螺纹代号';
  function drawPractice(spec){
    const all=layers.flat().sort((a,b)=>a.node.compareDocumentPosition(b.node)&4?-1:1);
    const main=all.filter(s=>!s.node.dataset.hatch),seen=new Set();
    // The right-hand correction blanks already contain the fastener heads.
    const supplied={
      '7-2-2-1':[43,44,45,46,47,58,59,15,16,17,18,19,20,27,28,29,30,31,32,33,34,21,24,10,13],
      '7-2-2-2':[47,48,49,50,51,56,57,1,7,24],
      '7-2-2-3':[54,55,56,57,58,69,70,34,35,36,37,38,39,40,41,28,31,1,5,20],
      '7-3-1':[54,55,56,57,58,69,70,1,5,3,7],
      '7-3-2':[43,44,45,46,47,58,59,1,5,3,7,10,13],
      '7-3-3':[43,44,45,46,47,51,52,1,6,4,9]
    }[item.id];
    if(supplied)task.note='沿题给中心线和已有轮廓补画，主视画在左侧，俯视移到右侧展示。';
    for(const part of spec.split('|')){
      const [group,order]=part.split(':');
      function paint(s,title){
        if(!s||seen.has(s))throw Error('Check stroke '+item.id+' '+title);
        seen.add(s);
        const n=s.node,d=n.getAttribute('d')||'',dash=n.getAttribute('stroke-dasharray');
        const round=n.localName==='circle'||d.includes('A'),text=n.localName==='text',hatch=n.dataset.hatch;
        const detail=item.id.startsWith('7-')&&!item.id.startsWith('7-1-');
        const special=/^7-(2-2-|3-|5-[234])/.test(item.id);
        const section=item.id.startsWith('6-3-')||item.id==='9-13-8';
        const endView=/^8-(8-6|9-1|10-9)$/.test(item.id);
        const mark=item.id.startsWith('8-')&&!endView;
        const type=endView&&!text&&!hatch?(dash?'点画线':round?(d?'圆弧':'圆'):'轮廓线'):mark&&!text?(round?title:'细实线'):section&&!hatch?(dash?'中心线':round?(d?'圆弧':'圆'):n.dataset.sweep?'相贯线':title.includes('小径')?'细实线':'实线'):special&&!text&&!hatch?(round?title:dash?(dash.split(/\s+/).length>2?'中心线':'虚线'):group==='尺寸'?'尺寸线':+n.getAttribute('stroke-width')===1.1?'细实线':'轮廓线'):text?'标写':detail&&!hatch?(round?title:dash?'点画线':group==='圆柱销'||group==='圆锥销'||['纵剖','横断面','轴端','轮毂','俯视','轴向剖视'].includes(group)?'轮廓线':'尺寸线'):hatch?'剖面线':round?(d.includes('A')?'圆弧':'圆'):dash?(dash.split(/\s+/).length>2?'中心线':'虚线'):+n.getAttribute('stroke-width')>=.6?'粗实线':'细实线';
        const action=title==='落点'?'在引线与指定部位相接处点实，随即提笔。':title==='引线'?'从文字下方向指定部位画一条细实线。':text?'写入 '+n.textContent+'，与图线留出间隔。':hatch?'沿直尺平移三角板，'+hatch+'画到材料边界，孔内留空。':endView?(group==='大径'?'同心画大径细圆弧，右上方留四分之一缺口。':round?title+'，从对应轴线交点定心，按图示半径画至端点。':title+'，沿尺画至指定端点后提笔。'):mark?(round?'按符号中心和半径画小圆。':title.includes('箭头')||title==='三角形'?'对准被测部位，描实标记。':title+'，用直尺画到折点即停。'):section?(n.dataset.sweep?'按投影确定交点，沿曲线板平顺连接。':round?(d?'对准圆心，按投影半径画弧至交点。':'取端面中心，按让轴孔半径画整圆。'):title+'，沿尺画到交点即提笔。'):round&&special?(title.includes('四分')?'以轴线交点为圆心，画小径细圆弧，留出四分之一。':item.id==='7-5-4'?'沿中径定位，按节距错开圆心，取半径 2.5 画截面圆。':item.id==='7-5-3'?'在两滚道中间定心，圆与两滚道相切。':'针脚落在中心线交点，按投影半径画圆。'):round&&detail?(title.includes('半圆')?'圆规取半径 6，从一侧切点画到另一侧切点。':title+'，以轴线交点为圆心，按对应半径画到槽边或闭合。'):round?(d.includes('A')?'从右端起画约四分之三圈细圆弧，留出右上缺口。':'针脚落在两轴交点，按给定半径画完整粗实线圆。'):title+'，用'+type+'画至指定端点即提笔。';
        steps.push({group,title:type===title?title:type+' · '+(text?n.textContent:title),action,tool:text||title==='落点'?'铅笔':n.dataset.sweep?'曲线板、铅笔':round?'圆规、铅笔':'三角板、铅笔',reason:checks[group==='端面'?1:0]||checks[0],stroke:batches.length});
        batches.push([s]);
      }
      if(order==='H')all.filter(s=>s.node.dataset.hatch).forEach((s,i)=>paint(s,'第 '+(i+1)+' 条'));
      else for(const token of order.split(' ')){const [,i,name]=token.match(/^(\d+)(.+)$/);if(supplied?.includes(+i))seen.add(main[i]);else paint(main[i],name)}
    }
    if(seen.size!==all.length)throw Error('Unassigned '+item.id+' '+seen.size+'/'+all.length);
  }
  const orders={
    '4-2-1':'0顶面短端 2左长边 4内凹短边 3横臂前沿 10横臂端面上沿 11横臂后沿 9后侧内肩 5右长边 1左端竖棱 7左肩竖棱 13前端竖棱 12右端竖棱 6左底边 8横臂底边 14右底边',
    '4-2-2':'12底板前沿 1左圆角 0左侧边 22右圆角 23右侧边 10左板厚 16右板厚 11左下圆角 18底板下沿 21右下圆角 19右下沿 2左安装孔椭圆 20右安装孔椭圆 8后缘短边 17后缘右段 13立耳根部 15立耳厚度 7立耳左边 14立耳右边 4耳顶前弧 9后侧竖棱 5耳顶切线 3耳顶后弧 6立耳孔椭圆',
    '4-2-3':'13立壁根部 1底板左沿 20底板右沿 0同心圆头外弧 4圆头处板厚 3下缘圆弧 19底边 2通孔口椭圆 5孔内可见下缘 11左竖棱 18右竖棱 9立壁上沿 6左侧深度 17右侧深度 14背面竖棱 8槽口左肩 16槽口右肩 7燕尾左壁上沿 10燕尾槽底上沿 15燕尾右壁上沿 12槽内可见竖边',
    '4-2-4':'20前端底边 18左端高度 19右端高度 17前端上沿 22底面斜边 27后底边 26转折竖棱 21斜面前缘 25斜面短边 15左坡边 16坡顶交线 0高台左边 23高台右边 24后竖棱 1左肩 2左槽壁 7槽底 8右槽壁 9右肩 3左外深度 6左内深度 4左台后边 10槽后竖边 5槽底深度 11槽后短边 12右内深度 13右外深度 14右台后边',
    '4-3-1':'19正面底边 13正面左边 23正面右边 14左台面 17左槽壁 18槽底 22右槽壁 24右台面 12左侧深度 15左槽上沿 16左槽下沿 21右槽上沿 20右侧深度 3后墙左脚 2槽后左边 6后槽底 7后墙右脚 0后墙左边 8后墙右边 5后墙顶边 1顶部左深度 9顶部右深度 4后沿 10后立边 11底面深度',
    '4-3-2':'1左端外圆弧 3同心通孔 6上切边 7下切边 9上端面 17下端面 8右侧半圆缺口 0左侧厚度 2左后圆弧 5后上切边 11上端厚度 10上端后棱 12缺口上缘深度 13缺口内弧 14缺口下缘深度 15下端后棱 16下端厚度 4通孔内缘',
    '4-3-3':'25底边 24左端高度 22底台上缘 27前立边 5上层前沿 17右端高度 6上层下沿 28右立边 21底台深度 23底台后沿 29底面侧棱 7后立边 26左凹角 3后墙左边 1左顶边 2左缺口深度 0顶板左厚度 4顶板后沿 19右端上侧棱 18右端下侧棱 20右端竖棱 16缺口前沿 15缺口左壁上沿 8缺口内竖边 9后顶边 14后板右边 10后板下沿 12后板上厚度 11后板下厚度 13后侧竖棱',
    '4-3-4':'19圆筒正面外圆 21同心内孔 22孔壁可见弧 20左上切线 24右下切线 18筒身后缘上弧 23后缘右弧 15立板左沿 17立板右沿 0左顶边 6右顶边 9槽左侧 14槽右侧 11槽底半圆 2左侧槽深 5右侧槽深 4槽后上沿 8内侧竖边 10槽内底弧 12小孔外缘 13小孔内缘 1左侧板厚 7右侧板厚 3顶板后沿 16后竖棱',

    '3-2-1':'3左棱至截点 6右棱至截点 1后棱至截点 4前棱至截点 0连接左后截边 2连接左前截边 7连接右前截边 5封闭右后截边 8侧视底边 9左侧棱 15右侧棱 10截面左上边 12截面右上边 11截面左下边 13截面右下边 14中间棱至下截点',
    '3-2-2':'3定左截点 8定右截点 1定后截点 4定前截点 0左后截边 2左前截边 5前截点至台阶 7台阶直边 6封闭后截边 9侧视底边 11左外棱 15右外棱 10台阶等高线 13上峰左边 12上峰右边 14中间棱至台阶',
    '3-2-3':'2侧视底边 7左边界 15右边界 4左斜肩 12右斜肩 5左台阶 11右台阶 3顶边 9肩部通长交线 6左下棱 13右下棱 8左斜截边 10截面底边 14右斜截边 0左后棱 1右后棱',
    '3-2-4':'2俯视后沿 3前沿 5左端面 4右端面 7后肩 11前肩 6后斜边 10前斜边 9台面左缘 8台面后缘 12台面前缘 0后侧遮挡棱 1前侧遮挡棱',
    '3-3-1':'1侧视底边 0左极限素线 2右极限素线 3过两端和最高最低点闭合椭圆',
    '3-3-2':'0左端截弦 2右端投影 3后轮廓 6前轮廓 5后侧截弧 8前侧截弧 1截面分界弦 4后侧平直段 7前侧平直段',
    '3-3-3':'2左肩内棱 4右肩内棱 3连接两肩底端 0左后方棱线 1右后方棱线',
    '3-3-4':'15底边 14左下轮廓 16右下轮廓 17右下短边 18右槽直边 19右上短边 20右上轮廓 21右肩 22右顶边 23顶面 24左顶边 25左肩 26左上轮廓 27左侧相交弧 4左槽内壁 5左槽底 8右槽内壁 9右槽底 2左孔壁下段 3左孔壁上段 6右孔壁下段 7右孔壁上段 10左下孔缘 12左上孔缘 0内侧相交弧 11右下孔缘 13右上孔缘 1内孔右边',
    '3-4-1':'0按极值点连俯视截线 1左侧素线 2右侧素线 3连接两切点及上下极点',
    '3-4-2':'0从底圆两交点作弦 1沿对称点连截线 2左外素线 3右外素线 4由底端经最高点至另一底端',
    '3-4-3':'2作两截面的分界线 0左侧大半圆 1右侧小半圆',
    '3-4-4':'1底圆截弦 2截面前弧 3截面后弧 4上部后素线投影 5上部前素线投影 0补遮挡弦 6左外素线 7右外素线 8水平截面 9左边至锥顶 10锥顶至右边 11左侧截弧 12右侧截弧',
    '3-5-1':'9左截弦 11右截弦 10连接上侧球面截弧 8连接下侧球面截弧 1侧视底径 2左下球面 4右下球面 3左截面平边 5右截面平边 7球体外弧 6内部截弧 0被遮挡的截面底边',
    '3-5-2':'2定右端折棱 1后侧直边 3前侧直边 0沿左端半圆连接两切点 4补齐右侧弧段',
    '3-5-3':'8尖端后斜边 2尖端前斜边 7后外缘 3前外缘 6右后端 4右前端 5球头外弧 9后端短棱 12前端短棱 11后截边 14前截边 15锥面与平面的交线 10接后侧截点 13接前侧截点 16球头内弧 0锥体接缝 1球头接缝',
    '3-5-4':'2侧视底边 10左侧边 3右侧边 9左肩 4右肩 8左立边 5右立边 7左锥边 6右锥边 13左下切边 17右下切边 12下截弦 11下部截弧 14左内肩 18右内肩 15左内立边 19右内立边 16左顶短边 20右顶短边 21上部截弧 0下层遮挡边 1上层遮挡边',

    '5-5-1':'1定横孔轴 11画底边 12画后壁上段 13画顶边 14画开口直边 15画前壁下段 16画后壁下段 17连接后侧相贯线 18接前侧开口曲线 2画内壁上段 3连接内壁交线 4接下段 5画前内壁下段 6转入孔口交线 7接开口内边 9补后孔上缘 8补后孔下缘 10补前孔下缘',
    '5-5-2':'0传递耳孔轴高 1对正拱心 10定底面全深 11立后端 7画后肩 5立后板边 12封顶 6立前板边 8接前肩 9封前端 4补耳孔上壁 3补耳孔下壁 2补内拱最高处',
    '5-5-4':'0定圆筒轴 1定底孔轴 12画底边 10立后端 11画底板上缘 13封前端 7画筒后缘 14画筒顶边 15封筒前端 9接筒下缘 8立撑板前缘 6补内孔上壁 5补内孔下壁 2画底槽顶面 3补底孔后壁 4补底孔前壁',
    '5-5-5':'1定横孔轴 9画底面 10立后缘 11画后顶边 12连接顶面孔口 13画前顶边 14接前缘上段 15连接前面孔口 16接前缘下段 17画接合边 18画上部交线 4补竖孔后壁 8补竖孔前壁上段 5补竖孔前壁下段 7补横孔上壁 6补横孔下壁 3由轴交点接向右上角 2由轴交点接向右下角',
    '5-5-6':'0对正纵轴 7画后边 9画右边 8画前边 6封左边 2对正立板前缘 1定窄槽左壁 4定窄槽右壁 10画过渡横边 3画宽槽左壁 5画宽槽右壁',
    '5-6-7':'0传递孔轴 16画后边 18画右端 19画前边 17封左端 6画后折边 7画前折边 8定后肩 10定前肩 14定圆台端面 15封槽左端 12画槽后边 13画槽前边 9连接后斜边 11连接前斜边 1画大孔后壁 2画大孔前壁 5画孔肩 3接小孔后壁 4接小孔前壁',
    '5-6-9':'0对正纵轴 17画后边 12立右边 10画前边 11封左边 6定后板左端 7定后板右端 14接后板前缘 13画左外缘 16画右外缘 15封中部横边 5画前部横边 8定槽左界 9定槽右界 3补左撑边 4补右撑边 1画孔左壁 2画孔右壁',
    '5-6-10':'0定横孔轴 1定竖孔轴 6画底边 7画后端 8画后顶边 9接拱顶孔口曲线 10画前顶边 11立前端 12对正宽窄分界 13画前台阶 14接后台阶 3画横孔上壁 2画横孔下壁 4画竖孔后壁 5画竖孔前壁',
    '5-6-11':'0定竖轴 1定横轴 10画底边 11立后边 13画顶边 12封前边 8画近耳后界 9画近耳前界 3画背耳上缘 2画背耳下缘 5画中段上界 4画中段下界 6接后竖边 7接前竖边',
    '5-6-12':'0定竖孔轴 1定拱心高度 9定底面全深 10立后缘 11画后板顶 12画后板前缘 16画底座上缘 13画削平顶面 14接前端 15立前板后缘 17定凸台后缘 18接后肩 19描外相贯线 20接拱顶直边 5补竖孔后壁 6补竖孔前壁 2补内拱后段 3描内相贯线 4补内拱前段 7补底孔后壁 8补底孔前壁',
    '5-1-1':front+'1对正左肋内侧 2对正右肋内侧',
    '5-1-2':front+'1画中肋左界 2画中肋右界',
    '5-1-3':'5定底面全深 6向上立后缘 4画平顶至折点 2连接斜肩两端 3从斜肩落至底面 1画后板前缘 0连接底板上缘',
    '5-1-4':'0定底面全深 1向上立后缘 2画板顶至切点 3画前端至切点 4画后板前缘 5画底板上缘 6连接两切点画四分之一圆',
    '5-1-5':front+'1立左肋边至降高处 2立右肋边至同高 7连接短肋顶边',
    '5-1-6':front+'1画直肋左边 2画直肋右边',
    '5-1-7':'2定底面全深 3向上立后缘 6画后板顶边 7下落至台阶 5延伸台面到前端 4封前端面 1补被挡后板前缘 0补槽底交线',
    '5-1-8':'7画底面全宽 5立左边 6画板顶 8立右边 0画底板上缘 1画左肋短顶边 2左肋内侧落到底板 3画右肋短顶边 4右肋内侧接顶边',
    '5-5-3':'0从主视传递耳孔轴高 1从俯视引安装孔轴 12定底面全深 10向上立后边 11封立板顶边 7落至底板上面 13画底板上缘 15封前端 6画底部错台 9对正斜肩上端 14画斜肩前缘 8画斜肩下界 5补耳孔上壁 4补耳孔下壁 2补安装孔后壁 3补安装孔前壁',
    '5-3-1':'2对正主视孔轴 6对正左视孔轴 3补斜撑起始边 7延长俯视右段 0补主视孔左壁 1补主视孔右壁 4补左视孔后壁 5补左视孔前壁',
    '5-3-2':'0补主视斜切棱 2补左视斜切棱 1补主视凹口 3补左视槽后壁 4连接槽底 5补槽前壁',
    '5-3-3':'3补俯视左折边 4补俯视右折边 0投槽底至左视 1补内壁竖边 2转向补底板上缘',
    '5-3-4':'0定主视对称轴 9向下对正俯视轴 3定槽底左界 4定槽底右界 5连接左斜边 6封槽底短边 7连接右斜边 8补凹口右界 1投槽底至斜面 2补凹口顶面',
    '5-3-5':'0画槽左界 1连接槽后边 2画槽右界 3向右延伸遮挡棱',
    '5-3-6':'9定俯视对称轴 1画左视底板上缘 6连接托槽端点 0补主视被挡底边 2传递内弧最低点 3补托槽转折 4传递外弧最低点 5补底座凹口顶边 7补俯视凹口左壁 8补俯视凹口右壁',
    '6-2-1':'0连接中央沉台上边 1连接沉台底边 4补沉台后方竖棱 2补左侧环形台阶 3补右侧环形台阶',
    '6-2-2':'0补沉台后缘 1补键槽后棱 2补右端大台阶 3补小台阶',
    '6-2-3':'0画左沉孔台阶 1画右沉孔台阶 2画左视槽内转折',
    '6-2-4':'0补左端短边 1补槽左肩 3画槽左壁 4画槽右壁 2补槽右肩'
  };
  function planeDrawing(){
    const all=layers.flat().sort((a,b)=>a.node.compareDocumentPosition(b.node)&4?-1:1);
    const dims=all.filter(s=>s.node.closest('[data-ch1-dims]')||
      (s.node.getAttribute('stroke')==='#385255'||s.node.localName==='text'));
    const axes=all.filter(s=>layers[0].includes(s)&&!dims.includes(s));
    const profile=all.filter(s=>!axes.includes(s)&&!dims.includes(s));
    function pen(s,title,group,action){
      const arc=s.node.localName==='circle'||/A/.test(s.node.getAttribute('d')||'');
      steps.push({group,title,action,reason:checks[0]||item.prompt,stroke:batches.length,
        tool:s.node.localName==='text'?'铅笔、字规':arc?'圆规、铅笔':'直尺、三角板和铅笔'});
      batches.push([s]);
    }
    for(const s of axes)pen(s,'定位 · '+(s.node.getAttribute('d').includes('A')?'槽中心弧':s.label),'定轴与孔心','按题给尺寸定位。用细点画线，长画在孔心相交。');
    const names={
      '1-2-3-1':'定底边40 立左边20 画顶边10 向下画阶梯 按1∶7接斜边 立右边8',
      '1-2-3-2':'定左边40 画顶边22 画上端短边 接上端R2 画上斜边1∶10 接上内圆角R4 画腹板内边 接下内圆角R4 画下斜边1∶10 接下端R2 画下端短边 封底边22',
      '1-2-3-3':'画尖头上边30° 画尖头下边30° 连接尖头端面 画圆柱上边 画圆柱下边 连接圆柱端面 延长上肩 延长下肩 画上锥边1∶10 画下锥边1∶10 封右端面',
      '1-3-3':'左外圆Ø20 左孔Ø10 右外圆Ø25 右孔Ø15 外切连接弧R15 内切连接弧R27',
      '1-3-4':'画底边34 画左肩R13 画右肩R13 接上拱R30 接左侧R18 接右侧R18 画左槽端R6 画右槽端R6 连槽底公切线 接槽顶R18'
    };
    const order={
      '1-2-3-1':[4,5,0,1,2,3],
      '1-2-3-2':[11,0,1,2,3,4,5,6,7,8,9,10],
      '1-2-3-3':[0,8,9,1,7,10,2,6,3,5,4],
      '1-3-3':[0,2,1,3,4,5],
      '1-3-4':[3,5,1,0,4,2,9,7,8,6]
    };
    const seq=order[item.id]||profile.map((_,i)=>i).sort((i,j)=>{
      const rank=s=>s.node.localName==='circle'?0:layers[3].includes(s)?2:1;
      return rank(profile[i])-rank(profile[j]);
    });
    if(profile.length!==seq.length)throw Error(item.id+' profile count '+profile.length);
    for(const [i,k] of seq.entries()){
      const s=profile[k],n=s.node,arc=(n.getAttribute('d')||'').match(/A([\d.]+)/);
      const hidden=layers[3].includes(s);
      const title=names[item.id]?.split(' ')[i]||
        (hidden?'虚线 · ':'')+(arc?'圆弧 R'+arc[1]:n.localName==='circle'?'画圆 Ø'+2*Number(n.getAttribute('r')):s.label);
      pen(s,title,hidden?'补隐藏槽壁':'描画轮廓',title+'。'+(arc?'针脚落在相应圆心，转到切点停笔。':n.localName==='circle'?'先核对孔心和半径，再转一周。':'沿尺画到交点即提笔，再调整方向。'));
    }
    for(const s of dims){
      const n=s.node,t=n.localName==='text'?'标写 '+n.textContent:
        n.hasAttribute('marker-start')&&n.hasAttribute('marker-end')?'画尺寸线及两端箭头':
        n.hasAttribute('marker-start')?'从标注位置引出指引线':'画标注辅助线';
      pen(s,t,'标注尺寸',t+'。尺寸数字写在尺寸线附近，与轮廓留出间距。');
    }
  }
  if(/^(1-2-3-[123]|1-3-[34]|1-5-[23])$/.test(item.id))planeDrawing();
  else if(practice[item.id])drawPractice(practice[item.id]);
  else if(workshop)drawWorkshop();
  else if(orders[item.id]){
    const strokes=layers.flat().sort((a,b)=>a.node.compareDocumentPosition(b.node)&4?-1:1);
    const used=new Set();
    if(/^5-5-[15]$/.test(item.id)){
      // The empty side view already contains its vertical centre line.
      const axis=strokes[0];
      if(!axis.node.getAttribute('stroke-dasharray')||axis.label!=='竖线')throw Error('Missing given axis');
      used.add(axis);
    }
    for(const token of orders[item.id].split(' ')){
      const [,idx,title]=token.match(/^(\d+)(.+)$/),s=strokes[idx];
      if(!s||used.has(s))throw Error('Invalid lesson edge '+item.id);
      used.add(s);
      if(item.id.startsWith('3-')&&(s.node.getAttribute('d').match(/L/g)||[]).length>3)s.node.dataset.sweep='1';
      const style=s.node.getAttribute('stroke-dasharray'),arc=s.node.getAttribute('d').includes('A');
      const kind=arc?'圆弧':!style?s.node.dataset.sweep?'曲线':'实线':style.split(/\s+/).length===4?'中心线':'虚线';
      const axisTask=item.id.startsWith('4-'),oblique=item.id.startsWith('4-3-');
      const action=axisTask?title+'。'+(s.node.dataset.sweep?(oblique?'以正面实长定半径，圆规画到切点或遮挡边为止。':'在所在平面上定长短轴和切点，沿椭圆模板描出可见弧段。'):(oblique?'正面取实长，沿斜轴的深度取一半，到转角处提笔。':'按两端的轴向尺寸定位，沿尺连至转角即停。')):arc?'以刚画的后板前缘与底板上缘交点为圆心，量到板顶切点，顺时针画到前端切点。':
        s.node.dataset.sweep?title+'。沿投影所得的交点顺滑连接，'+(style?'被遮挡部分分段留空。':'到轮廓交接点停笔。'):title+'。'+({中心线:'用细点画线，长画通过中心，两端略伸出轮廓。',虚线:'用细虚线，沿示范方向画到交接处即停。',实线:'按投影确定两端，沿尺画这一段，到转折处提笔。'})[kind];
      steps.push({group:s.view||'按投影补线',title:kind+' · '+title,tool:arc||oblique&&s.node.dataset.sweep?'圆规':s.node.dataset.sweep?(axisTask?'椭圆模板、铅笔':'曲线板、铅笔'):'三角板、铅笔',action,reason:checks[kind==='虚线'?1:0]||checks[0]||item.prompt,stroke:batches.length});
      batches.push([s]);
    }
    if(used.size!==strokes.length)throw Error('Unassigned edge '+item.id);
  }else if(item.id.startsWith('11-1-'))sketchPlan();
  else if(/^6-1-/.test(item.id)){
    const all=layers.flat().sort((a,b)=>a.node.compareDocumentPosition(b.node)&4?-1:1);
    const labels=all.filter(s=>s.node.localName==='text');
    function write(s,title,action,group,tool='三角板、铅笔'){
      steps.push({title,action,group,tool,reason:checks[1]||checks[0],stroke:batches.length});
      batches.push([s]);
    }
    if(item.id==='6-1-3'){
      for(let i=0;i<3;i++){
        const group='标注 '+['A','B','C'][i]+' 向';
        write(all[i*3],'画投射方向','对准观察方向画箭杆。',group);
        write(all[i*3+1],'补箭头','尖端指向被观察的部位。',group);
        for(const t of [all[i*3+2],all[9+i]])write(t,'标写 '+t.node.textContent,'投射箭头旁与对应视图上方的字母保持一致。',group,'铅笔');
      }
    }else{
      const views=[...new Set(all.map(s=>s.view).filter(Boolean))];
      for(const [i,group] of views.entries()){
        for(const s of all.filter(s=>s.view===group)){
          const n=s.node,f=n.dataset.feature,arc=n.getAttribute('d')?.includes('A'),hole=n.localName==='circle';
          const kind=f==='中心线'?'细点画线':n.hasAttribute('stroke-dasharray')?'虚线':arc?'圆弧':hole?'圆':'实线';
          write(s,group+' · '+f+' · '+kind,arc?'用圆规从切点转到另一处切点，提笔换尺。':hole?'在中心线交点落针，按孔半径画一周。':kind==='虚线'?'从本方向看这条边被遮挡，遇到重合实线即停。':kind==='细点画线'?'过孔心轻画，长画相交。':'沿投影方向量取端点，直线到转角停笔。',group,arc||hole?'圆规、铅笔':'直尺、铅笔');
        }
        write(labels[i],'标写 '+labels[i].node.textContent,'在对应视图上方标明观察方向。',group,'铅笔');
      }
    }
    if(batches.length!==all.length)throw Error('Unassigned basic view '+item.id);
  }
  else if(/^5-8-[34]$/.test(item.id))supportViews();
  else if(/^11-[23]-/.test(item.id))projectedParts();
  else
  layers.forEach((list,k)=>{
    const size=Math.max(1,Math.ceil(list.length/(k===1?48:k===6?7:18)));
    for(let i=0;i<list.length;i+=size){
      const batch=list.slice(i,i+size);
      const label=batch.length===1?batch[0].label:'第 '+(1+i/size)+' 组';
      const [action,reason]=instructions[k];
      const name=k===6?'标记':k===0?'定位':k===3?'虚线':k===4?'细部':k===5?'标注':'描画';
      const hint=i===0?checks[Math.min(k===3?1:0,checks.length-1)]:null;
      steps.push({group:captions[k],title:(batch[0].view?batch[0].view+' · ':'')+name+' · '+label,action,reason:hint||reason,
        stroke:steps.length,tool:k===2?'圆规、曲线板和铅笔':k===6?'铅笔、字规':'直尺、三角板和铅笔',
        ms:0});
      const first=batch[0].node;
      if(first.dataset.dimension)Object.assign(steps.at(-1),{
        group:'补标尺寸',title:first.dataset.dimension+' · '+(first.localName==='text'?'写尺寸':first.hasAttribute('marker-end')?'画尺寸线':'画尺寸界线'),
        action:first.dataset.action,reason:'直接在原视图标注。字母代替需要在纸上量取或查表的数值。',tool:'直尺、铅笔'
      });
      if(item.id==='3-6-1')Object.assign(steps.at(-1),{
        group:'补主视图相贯线',title:'向右凸的可见曲线',action:checks[2],reason:checks[1],tool:'曲线板、铅笔'
      });
      if(item.id==='3-6-2')Object.assign(steps.at(-1),{
        group:'补左视图孔口线',title:k===3?'内孔口 · 虚线':'外孔口 · 实线',
        action:k===3?'连接两侧水平虚线，画出较深的下凹虚线。':'从顶边断口一端画到另一端，中间向下凹，画实线。',
        reason:checks[k===3?1:0],tool:'曲线板、铅笔'
      });
      if(item.id==='3-6-4')Object.assign(steps.at(-1),{
        group:'补主视图相贯线',title:k===3?(i?'上支虚线':'下支虚线'):(i?'左下至右上的对角线':'左上至右下的对角线'),
        action:k===3?(i?'从左上孔壁转角向右下弯，再回到右上转角。':'连接下方两处孔壁转角，中间向上拱。'):(i?'从左下凹角经过中心连至右上凹角。':'从左上凹角经过中心连至右下凹角。'),
        reason:checks[k===3?1:0],tool:k===3?'曲线板、铅笔':'45° 三角板、铅笔'
      });
      if(item.id==='3-6-3')Object.assign(steps.at(-1),{
        group:'补全正面投影',title:k===3?'内孔口 · 虚线':'外接缝 · 实线',
        action:checks[k===3?2:1],reason:checks[0],tool:'曲线板、铅笔'
      });
      batches.push(batch);
    }
  });
  // Construction marks have independent lifetimes. Never erase the worksheet.
  const guides=[];
  function guide(parent,d,title,action,tool='直尺、三角板和铅笔'){
    const node=attr(make('path'),{d,fill:'none',stroke:'#78949c','stroke-width':1.25/scale,'data-guide':'true'});
    parent.append(node);
    guides.push({node,canDraw:true,temporary:true,title,action,tool});
  }
  const construction={
    '10-1-1':[['M0 -22H36','D 点高度 22'],['M33 0V-25','D 点横距 33'],['M54 -9H80','F 点高度 9']],
    '10-1-2':[['M-22.5 -22.5L22.5 22.5','方框第一条对角线'],['M-22.5 22.5L22.5 -22.5','方框第二条对角线']],
    '10-1-3':[['M0 -7H-4','左槽口上缘延长线'],['M0 7H-4','左槽口下缘延长线']],
    '10-2-1':[['M-16 -27.713L16 27.713','第一对槽的中心方向'],['M-16 27.713L16 -27.713','第二对槽的中心方向']],
    '10-2-2':[['M0 0L29.445 -17','首槽 30° 起始半径'],['M0 0L14.369 -30.815','首槽 65° 终止半径']],
    '10-2-3':[['M0 -70L44 -49.198','右腰 R38 与上圆的连心线'],['M0 -70L-44 -49.198','左腰 R38 与上圆的连心线']],
    '10-2-4':[['M9.397 -33.42L19.658 -5.229','首列孔心垂线'],['M28.191 -40.261L38.451 -12.07','第二列孔心垂线'],['M46.985 -47.101L57.245 -18.91','第三列孔心垂线']],
    '5-8-3':[['M110 424V600','底板左界对正'],['M664.4 424V600','底板右界对正'],['M282.2 144V930','外圆左切线'],['M492.2 144V930','外圆右切线'],['M668 353.8H813','底板上表面平齐']],
    '5-8-4':[['M114 455V665','叉口端面对正'],['M634 455V770','圆筒右侧对正'],['M434 145V770','圆筒左切线'],['M640 392H884','底板上表面平齐']],
    '11-2-1':[['M120.4 3V210','箱体中线'],['M75 87V177','圆凸台竖向直径'],['M42 113L108 151','圆凸台横向直径'],['M137 141L189 111','长孔中心线']],
    '11-2-2':[['M51 4V96','端盖竖向直径'],['M10 36L92 68','端盖横向直径'],['M24 41L78 62','上左与下右孔心'],['M24 73L78 30','下左与上右孔心']],
    '11-2-3':[['M69 3V83','纵向对角线'],['M4 43H134','横向对角线']],
    '11-2-4':[['M17 4V50','螺栓轴线'],['M6 11H28','头部中心水平线']],
    '11-3-1':[['M120.4 3V210','箱体中线'],['M92 122L28 159','左端盖装入方向'],['M75 29V61','左上紧固轴线'],['M166 29V61','右上紧固轴线']],
    '11-3-2':[['M97 181L26 222','左盖分离轴线'],['M137.5 3V156','顶盖分离轴线'],['M92 28V111','左列孔心对齐'],['M183 28V111','右列孔心对齐']]
  };
  for(const [d,title] of construction[item.id]||[])guide(svg,d,title,'先轻画'+title+'，用于对齐投影，完成轮廓后擦除。');
  const compass='圆规、铅笔';
  if(item.id==='10-1-4'){
    for(const [x,r,label] of [[0,19/Math.sqrt(3),'对边距 19'],[68,20,'对角距 40']]){
      guide(svg,'M'+x+' '+(-r)+'A'+r+' '+r+' 0 1 1 '+x+' '+r+'A'+r+' '+r+' 0 1 1 '+x+' '+(-r),'作六角孔辅助圆',label+'，以孔心为圆心，半径取 '+r.toFixed(2)+'，从正上方开始六等分。',compass);
    }
  }
  if(item.id==='1-2-2'){
    const g=svg.querySelector('ellipse').parentNode;
    for(const r of [25,15])guide(g,'M'+r+' 0A'+r+' '+r+' 0 1 1 -'+r+' 0A'+r+' '+r+' 0 1 1 '+r+' 0','画半径 '+r+' mm 的辅助圆','以两轴交点为圆心，用'+(r===25?'长':'短')+'半轴作半径画圆。',compass);
    for(const angle of [30,60,120,150]){
      const t=angle*Math.PI/180,x=25*Math.cos(t),y=25*Math.sin(t);
      guide(g,'M'+x+' '+y+'L'+(-x)+' '+(-y),'过圆心作 '+angle+'° 分度线','用三角板过圆心作直径，同时分割两个辅助圆。');
    }
    for(const angle of [30,60]){
      const t=angle*Math.PI/180,x=25*Math.cos(t),y=15*Math.sin(t);
      for(const sign of [1,-1]){
        guide(g,'M'+(sign*x)+' '+(-25*Math.sin(t))+'V'+25*Math.sin(t),'从大圆分点引竖线','平行短轴连接上下对应的大圆分点。');
        guide(g,'M'+(-x)+' '+(sign*y)+'H'+x,'从小圆分点引水平线','通过小圆分点作长轴的平行线，与对应竖线相交，得到椭圆上的点。');
      }
    }
    const old=layers[2][0].node;
    const ends=[[25,0],[0,15],[-25,0],[0,-15],[25,0]];
    batches.length=steps.length=0;
    for(let i=0;i<4;i++){
      const node=attr(make('path'),{d:'M'+ends[i]+'A25 15 0 0 1 '+ends[i+1],stroke:'#086d62','stroke-width':.9,fill:'none'});
      old.before(node);batches.push([{node,canDraw:true}]);
      steps.push({group:'光滑连接',title:'描'+['右下','左下','左上','右上'][i]+'段椭圆',action:'沿两处分点与轴端点分段描曲线，接头顺着上一段的切向。',tool:'曲线板、铅笔',reason:'长轴端点处切线竖直，短轴端点处切线水平。'});
    }
    old.remove();
  }
  if(/^1-2-1-/.test(item.id)){
    const g=svg.querySelector('circle').parentNode,five=item.id.endsWith('1');
    if(five){
      guide(g,'M10 -2V2','平分右半径','从圆心向右量取半径的一半，轻标中点。');
      guide(g,'M0 -20A22.36068 22.36068 0 0 0 -12.36068 0','截取辅助弧','以刚标出的中点为圆心，过上端点画弧，交水平轴于圆心左侧。',compass);
    }
    const count=five?5:6,r=40*Math.sin(Math.PI/count);
    for(let i=1;i<count;i++){
      const a=(i-1)*2*Math.PI/count-(five?Math.PI/2:0),b=a+2*Math.PI/count;
      const x=20*Math.cos(a),y=20*Math.sin(a),t=Math.atan2(20*Math.sin(b)-y,20*Math.cos(b)-x);
      const p=u=>[x+r*Math.cos(u),y+r*Math.sin(u)].join(' ');
      guide(g,'M'+p(t-.09)+'A'+r+' '+r+' 0 0 1 '+p(t+.09),'截取第 '+(i+1)+' 个顶点',i===1?(five?'取上端点到辅助弧与水平轴交点的距离为边长，从上端点起截弧。':'以半径为边长，从右端点开始截弧。'):'圆规开度不变，针脚移至上一顶点，在圆周上截取下一点。',compass);
    }
  }
  const pointTransfer=/^2-(1-[3456]|2-1-[1-6]|2-[234]|3-[234]|4-[24])$/.test(item.id);
  if(aids.length&&!pointTransfer&&!item.id.startsWith('3-1-')){
    for(const n of nodes)if(!task.targets.has(n)&&n.localName==='path')uniqueLines(segments(n.getAttribute('d')||''),n,1);
    for(const {node,parent} of aids){
      if(svg.contains(node)||!svg.contains(parent))continue;
      parent.append(node);
      for(const d of uniqueLines(segments(node.getAttribute('d')),node,1)){
        const [x,y,u,v]=d.slice(1).split(/[ L]/).map(Number);
        const title=x===u?'竖向对正':y===v?'水平引线':Math.abs(Math.abs(x-u)-Math.abs(y-v))<.01?'作 45° 转向线':'连接辅助线';
        guide(parent,d,title,x===u?'通过已知点轻引竖线，使上下两图长对正。':y===v?'从已知点水平引出，核对对应投影的位置。':'按图示方向轻画，取交点后保留到连线完成。');
      }
      node.remove();
    }
  }
  const timeline=[];
  function add(stroke,title,action,tool,group){
    timeline.push({batch:[stroke],step:{title,action,tool,group,reason:checks[0]||item.prompt}});
  }
  function addGuide(g){add(g,g.title,g.action,g.tool,'轻画辅助线')}
if(item.id.startsWith('3-1-')){
    const list=layers.flat().sort((a,b)=>a.node.compareDocumentPosition(b.node)&4?-1:1);
    const line=(i,title,action=title+'，沿尺画至轮廓交点。',tool='三角板、铅笔')=>add(list[i],title,action,tool,'完成投影');
    function mark(i,action){
      const label=list[i+1].node.textContent;
      add(list[i],'定位 '+label,action,'铅笔','求表面点');
      add(list[i+1],'写 '+label,'在点旁标写 '+label+'，不可见的投影用括号标记。','铅笔','求表面点');
    }
    function light(i,title,d,tool){
      guide(aids[i].parent,d||aids[i].node.getAttribute('d'),title,title+'，轻画到交点。',tool);
      addGuide(guides.at(-1));
    }
    const k=+item.id.at(-1);
    if(k===1||k===3){
      line(0,k===1?'画左视上沿':'画俯视后沿');line(1,k===1?'画左视底边':'画俯视前沿');
      line(2,'定左端');line(3,'定右端');if(k===1)line(4,'画中央竖棱');
    }else{
      line(k===2?2:0,'画左视底边');line(k===2?0:1,'连接左端与顶点');line(k===2?1:2,'连接顶点与右端');
    }
    if(k===3){
      light(1,'从 a′ 向右取等高点');mark(7,'在端圆右下方取交点。');
      light(0,'由 a′ 向下投影');mark(5,'从端圆换取深度，点在下半圆柱面，俯视不可见。');
      light(5,'将 b′c′ 向右延长到端圆');mark(13,'沿轴向观察，B 遮住 C，两点共用一个记号。');
      light(2,'沿左端面向下对正','M28 130L28 165.93');mark(9,'取端视交点的深度，落在左端边上。');
      light(4,'从 c′ 向下对正');mark(11,'深度与 b 相同。');line(4,'沿轴向连接 bc');
    }else{
      const offset=k===1?0:2,first=k===1?6:5;
      if(k===2){
        light(0,'自锥顶过 a 延长到底边');light(1,'将底边交点与主视锥顶连接','M94.46 25L117.22 144.8');
      }else if(k===4){
        light(1,'以底圆圆心为中心将 a 旋到水平半径','M110.96 246.71A33.54 33.54 0 0 0 117.26 227.14','圆规');
        light(0,'把半径端点向上投到右素线','M117.26 227.14L117.26 91.47');light(0,'从素线交点向左取等高线','M117.26 91.47L110.96 91.47');
      }
      light(offset,k===1?'从 a′ 向下引线':'从 a 向上引线',k===1?null:k===2?'M102.22 225.47L102.22 65.85':'M110.96 246.71L110.96 91.47');
      mark(first,checks[0]);light(offset+1,'传递 A 的高度');mark(first+2,'按俯视深度确定侧面投影，核对可见性。');
      light(offset+2,'由 b′ 向下引线');mark(first+4,k===2?'在左前面按高度比例缩小底边，取与竖线的交点。':checks[1]);
      light(offset+4,'由 c′ 向下引线');mark(first+6,k===4?'取以底圆圆心为中心、过 b 的圆与前半轴交点。':checks[1]);
      if(k===4)line(3,'画 bc 四分之一圆弧','针脚落在底圆圆心，以到 b 的距离为半径，从 b 画至 c。','圆规');
      if(k===2)line(3,'连接俯视 bc');
      light(offset+3,'传递 B 的高度');mark(first+8,'从俯视读出 b 的深度，在等高线上点出。');
      if(k===1)light(5,'传递 C 的高度');
      mark(first+10,k===2?'由 c 的深度在底边取点。':k===4?'与 b″ 同高，取 c 的深度。':'将 c 的深度转入左视图。');
      line(k===1?5:4,'连接侧视 b″c″');
    }
  }else if(pointTransfer){
    const all=layers.flat(),used=new Set();
    const points={};
    for(const n of svg.querySelectorAll('circle')){
      const label=n.nextElementSibling.textContent;
      points[label]=[+n.getAttribute('cx'),+n.getAttribute('cy')];
    }
    const g=svg;
    for(const n of nodes)if(!task.targets.has(n)&&n.localName==='path'&&svg.contains(n))
      uniqueLines(segments(n.getAttribute('d')||''),n,1);
    const project=(a,b,why)=>{
      for(const d of uniqueLines(['M'+a.join(' ')+'L'+b.join(' ')],{parentNode:g,getAttribute:()=>null,hasAttribute:()=>false},1)){
        guide(g,d,a[0]===b[0]?'竖向对正':'水平传递',why);
        addGuide(guides.at(-1));
      }
    };
    function mark(label,why){
      const text=all.find(s=>s.node.localName==='text'&&s.node.textContent===label);
      const point=all.find(s=>s.node===text.node.previousElementSibling);
      add(point,'定位 '+label,why,'铅笔','确定投影点');
      add(text,'标出 '+label,'将点名写在交点旁，重影时把不可见的点名放在括号里。','铅笔','标注点名');
      used.add(point);used.add(text);
    }
    function side(letter,label=letter+'″'){
      const h=points[letter],f=points[letter+'′'],s=points[label],t=[s[0],h[1]];
      project(f,s,'过正面投影向右引水平线，传递高度。');
      project(h,t,'由水平投影向右作水平线，交 45° 转向线。');
      project(t,s,'由转向点向上作竖线，与等高线相交。');
      mark(label,checks[0]);
    }
const edge=(title,action,layer=1)=>{
      const s=layers[layer].find(s=>!used.has(s));
      if(!s)throw Error(item.id+' missing '+title);
      used.add(s);add(s,title,action,layer===2?'圆规、铅笔':'三角板、铅笔','按条件作线');
    };
    const P=points;
    if(item.id==='2-2-2'){
      for(const name of ['a','b']){
        const h=P[name],v=P[name+'′'];
        mark(name+'′','从原点向左量 '+(-v[0])+'，向上量 '+(-v[1])+'。');
        project(v,h,'沿同一竖线由 OX 向下量 '+h[1]+'。');
        mark(name,'水平投影的纵向距离取自深度坐标。');side(name);
      }
      for(const suffix of ['′','','″']){
        const label='c'+suffix;
        mark(label,'在两端点之间靠近 B 的四等分点标出 '+label+'。');
        edge('连 a'+suffix+' 至 '+label,'沿两端点所定方向描前三份。');
        edge('连 '+label+' 至 b'+suffix,'沿同一直尺描余下一份。');
      }
    }else if(item.id==='2-2-3'){
      project(P['a′'],[P['a′'][0],P['b′'][1]],'由 a′ 竖直向上作角度基准。');
      edge('向右量 30°','从竖向基准向右取 γ 角。',2);
      edge('按实长画 a′b′','沿刚确定的方向量取 20 mm。');mark('b′',checks[0]);
      project(P['b′'],P.b,'下引到 a 的水平线。');
      edge('过 a 作水平线至 b','正平线两端深度相同。');mark('b',checks[1]);
      project(P['b′'],P['b″'],'向右传递高度。');
      edge('由 a″ 向上画至 b″','侧面投影垂直于深度轴。');mark('b″',checks[1]);
    }else if(item.id==='2-2-4'){
      edge('自 a′ 水平画到 b′c′','水平线两端等高。');mark('d′','取正面交点。');
      mark('d','BC 是侧平线，按 b′d′ 与 b′c′ 之比在 bc 上同向分点。');
      edge('连接 ad','连接水平投影的两端点。');
    }else if(item.id==='2-3-2'){
      mark('e′(f′)','先取正面两直线交点。');
      project(P['e′(f′)'],P['e″'],'向右引等高线，与两条侧面投影相交。');
      mark('e″','取侧视 AB 上的点。');mark('f″','取侧视 CD 上的点。');
      mark('m″(n″)','侧面交点由更靠左的 M 遮住 N。');
      project(P['m″(n″)'],P['m′'],'向左引等高线，分别交两条正面投影。');
      mark('m′','取 CD 上的点。');mark('n′','取 AB 上的点。');
    }else if(item.id==='2-3-3'){
      const suffix=all.find(s=>s.node.textContent==='(m)');
      add(suffix,'在已知点旁补 (m)','AB 垂直于水平面，M 的水平投影与 A、B 重合。','铅笔','标注重影点');
      used.add(suffix);
      edge('过 m 作 mn 平行于 cd','画到 ef 即停。');mark('n','取与 ef 的交点。');
      project(P.n,P['n′'],'由 n 向上引线与 e′f′ 相交。');mark('n′','正面交点必须在 e′f′ 上。');
      edge('连接 m′n′','按 c′d′ 的方向，连接 a′b′ 上的交点和 n′。');mark('m′',checks[1]);
    }else if(item.id==='2-3-4'){
      edge('距 OX 下方 15 mm 画 ef','保持与 OX 平行，从 cd 画到 ab。');
      for(const name of ['e','f']){
        mark(name,name==='e'?'取与 cd 的交点。':'取与 ab 的交点。');
        project(P[name],P[name+'′'],'过交点竖直向上，交对应的正面投影。');mark(name+'′',checks[0]);
      }
      edge('连接 e′f′','两点连线在正面反映实长。');
    }else if(item.id==='2-4-2'){
      for(const name of 'abc')side(name);
      for(const name of ['a″b″','b″c″','c″a″'])edge('连接 '+name,'连接已求端点，检查 a″ 处为直角。');
      project(P.a,P.e,'延长 ad 到 bc。');mark('e','记录 bc 上的分点。');
      mark('e′','把 be 与 bc 的比例移到 b′c′ 上。');
      project(P['a′'],P['e′'],'过 a′、e′ 引辅助线。');
      project(P.d,P['d′'],'从 d 向上引线与 a′e′ 相交。');mark('d′',checks[1]);side('d');
    }else if(item.id==='2-4-4'){
      project(P.a,P.e,'向左延长 da。');project(P.b,P.e,'向左延长 cb。');mark('e','取两条延长线的交点。');
      project(P.e,P['e′'],'由 e 向上作联系线。');project(P['a′'],P['e′'],'延长 d′a′。');mark('e′','取交点 e′。');
      project(P['e′'],P['c′'],'BC 平行于 H 面，过 e′ 引水平线。');
      for(const name of ['b','c']){
        project(P[name],P[name+'′'],'由水平投影向上引竖线。');mark(name+'′','取与水平辅助线的交点。');
      }
      for(const name of ['a′b′','b′c′','c′d′'])edge('连接 '+name,'在交点处换向，不重复描已给的 d′a′。');
    }else if(item.id==='2-1-3'){
      project(points.a,points['a′'],'过 a 向上作竖线。');
      project(points['a″'],points['a′'],'由 a″ 向左引等高线。');mark('a′','高度取自侧视，横向位置取自俯视。');
      side('b');
      const t=[points['c″'][0],points.c[1]];
      project(points['c′'],points.c,'由 c′ 下引竖线。');project(points['c″'],t,'由 c″ 下引至转向线。');project(t,points.c,'向左转回俯视。');mark('c','两条引线的交点就是 c。');
    }else if(item.id==='2-1-4'){
      project(points['a′'],points.a,'由 a′ 沿竖线向下量 20 mm。');mark('a',checks[0]);side('a');
      project(points.b,points['b′'],'由 b 向上引竖线，到 OX 上方 15 mm。');mark('b′',checks[0]);side('b');
    }else if(item.id==='2-1-5'){
      const f=points['c′(a′)'],s=points['b″(a″)'];
      project(points.c,f,'从 c 通过 a 向上引线。');project(s,f,'由题给侧面重影点向左传递高度。');mark('c′(a′)',checks[0]);
      project(f,points['b′'],'向左量取 15 mm。');mark('b′',checks[1]);
      project(points['b′'],points.b,'由 b′ 向下作竖线。');project(points.a,points.b,'从 a 引水平线。');mark('b',checks[1]);
      const t=[points['c″'][0],points.c[1]];
      project(points.c,t,'将 c 的深度引至转向线。');project(t,points['c″'],'向上转入侧面。');project(s,points['c″'],'向右传递高度。');mark('c″',checks[2]);
    }else if(item.id==='2-1-6'){
      const t=[points['a″'][0],points.a[1]];
      project(points.a,t,'由 a 向右引至题给的 45° 线。');
      for(const s of layers[1]){add(s,'转移深度与高度','先从转向点竖直引线，再沿 a′ 的高度对齐。','三角板','确定交点');used.add(s)}
      mark('a″',checks[0]);
    }else if(item.id==='2-2-1-4'){
      for(const name of ['g','h']){
        const h=points[name],s=points[name+'″'],t=[s[0],h[1]];
        project(points[name+'′'],h,'由正面投影向下作竖向联系线。');project(s,t,'将侧面深度传到转向线。');project(t,h,'向左引水平线取交点。');mark(name,checks[0]);
      }
    }else if(item.id==='2-2-1-5'){
      const f=points['l′(k′)'];project(points.k,f,'k、l 共用同一条竖向联系线。');project(points['k″'],f,'从 k″ 向左传递两点的共同高度。');mark('l′(k′)',checks[0]);
    }else if(item.id==='2-2-1-3')side('e','e″(f″)');
    else for(const name of ({'2-2-1-1':'ab','2-2-1-2':'cd','2-2-1-6':'mn'})[item.id])side(name);
    for(const s of all.filter(s=>!used.has(s))){
      const line=s.node.localName!=='text';
      const join=line&&item.id.startsWith('2-2-');
      add(s,join?'连接两个端点':line?'标出水平间距':'标写 '+s.node.textContent,
        join?'沿尺连接刚求出的投影点，线段止于两点。':checks[0],line?'三角板、铅笔':'铅笔',join?'完成直线投影':'补充标记');
    }
  }else if(/^1-3-[34]$/.test(item.id)){
    const parent=svg.querySelector('g[stroke-linecap]');
    const twin=item.id==='1-3-3';
    const x=35-Math.sqrt(31*31-20*20);
    function locate(a,b,r,side,name){
      const u=(a*a-b*b+4*r*r)/(4*r),v=side*Math.sqrt(a*a-u*u);
      for(const [cx,radius] of [[twin?0:-r,a],[twin?2*r:r,b]]){
        const theta=Math.atan2(v,(twin?u:u-r)-cx);
        const pt=t=>[cx+radius*Math.cos(t),radius*Math.sin(t)].join(' ');
        guide(parent,'M'+pt(theta-.09)+'A'+radius+' '+radius+' 0 0 1 '+pt(theta+.09),
          '定位'+name+' · '+(cx<=0?'左':'右')+'辅助弧','以'+(cx<=0?'左':'右')+'侧圆心为针脚，取半径 '+Number(radius.toFixed(2))+'，轻画一段交弧。',compass);
      }
    }
    for(let i=0;i<steps.length;i++){
      const title=steps[i].title,start=guides.length;
      if(title==='外切连接弧R15')locate(25,27.5,14,-1,'R15');
      if(title==='内切连接弧R27')locate(17,14.5,14,-1,'R27');
      if(title==='接上拱R30')locate(17,17,x,1,'R30');
      if(title==='接槽顶R18')locate(24,24,12,-1,'槽顶R18');
      guides.slice(start).forEach(addGuide);
      timeline.push({step:steps[i],batch:batches[i]});
    }
  }else if(item.id==='2-1-2'){
    const points=layers[2],names=layers[6],lines=layers[3];
    function mark(i,action){
      const label=names[i].node.textContent;
      add(points[i],'定位 '+label,action,'铅笔','按坐标定位');
      add(names[i],'写 '+label,'在点旁标好投影名称，不要压住投影线。','铅笔','按坐标定位');
    }
    function project(i,action){add(lines[i],'引投影联系线',action,'三角板、铅笔','三面投影对正')}
    mark(0,'从 O 向左量 12、向上量 20，得 a′。C 在 A 正前方，正面投影重合，只点一次。');
    project(0,'过 a′ 向下引线，a 和 c 共用这条竖线。');
    mark(5,'从 X 轴向下量 13，得 a。');
    project(2,'由 a′ 向右引出高度线，a″ 和 c″ 共用这一高度。');
    project(4,'从 a 引水平线到 45° 转向线。');project(5,'从交点向上投射到高度线。');
    mark(1,'取两线交点，侧面投影离 Z 轴 13。');
    mark(3,'从 a′ 向左 10、向下 15，得到 b′。');
    project(1,'过 b′ 作竖线。');mark(6,'B 比 A 靠前 10，在 X 轴下方 23 处点出 b。');
    project(3,'从 b′ 向右引水平线。');project(6,'从 b 水平引至转向线。');project(7,'由转向线交点向上引线。');
    mark(4,'取交点 b″，核对高度为 5。');
    mark(7,'从 a 向下量 15，得到 c。');project(8,'从 c 水平引至转向线。');project(9,'向上引至 a″ 所在的高度线。');
    mark(2,'在 a″ 右方 15 处点出 c″。');
  }else if(item.id==='2-4-3'){
    const paths=aids.map(a=>a.node.getAttribute('d'));
    const locate=(name)=>{
      for(const i of [layers[2],layers[6]]){
        const s=i.find(s=>s.node.textContent===name||s.node.nextElementSibling?.textContent===name);
        add(s,'标出 '+name,'在交点处'+(i===layers[2]?'轻点定位。':'标注点名。'),'铅笔','求对角线交点');
      }
    };
    for(const i of [0,1,2,3,4,8]){
      const g=guides.find(g=>g.node.getAttribute('d')===paths[i]);
      g.title=['连接 ad','连接 bc','连接 b′c′','从 k 向上投射','过 a′、k′ 延长','延长 d 的投影线'][i===8?5:i];
      g.action=['在水平投影中连接 a、d。','连接 b、c，与 ad 相交。','对角线 BC 的正面投影通过 b′、c′。','与 b′c′ 相交，确定 k′。','平面四边形的两条对角线交于同一点，d′ 必在 a′k′ 延长线上。','由 d 引竖线，与 a′k′ 延长线相交。'][i===8?5:i];
      addGuide(g);
      if(i===1||i===3||i===8)locate(i===1?'k':i===3?'k′':'d′');
    }
    for(const g of guides)if(!timeline.some(t=>t.batch[0]===g))g.node.remove();
    for(const [i,s] of layers[1].entries())add(s,i?'连接 d′c′':'连接 b′d′','沿两端点描实线，画到交点即停。','直尺、铅笔','补齐正面投影');
  }else{
    guides.forEach(addGuide);
    const entries=batches.map((batch,i)=>({batch,step:steps[i]}));
    const point=n=>n.localName==='circle'&&n.getAttribute('stroke-width')==='0';
    if(/^[23]-/.test(item.id))entries.sort((a,b)=>Number(point(b.batch[0].node))-Number(point(a.batch[0].node)));
    for(const entry of entries){
      if(point(entry.batch[0].node))Object.assign(entry.step,{title:'标出投影点',tool:'铅笔',action:'在对应投影线的交点轻点定位。'});
      timeline.push(entry);
    }
  }
  for(const {batch:[s]} of timeline.slice().reverse())if(s.temporary&&guides.includes(s))
    add({...s,erase:true},'擦除 · '+s.title,'只擦去这道辅助痕迹，保留题给线和正式图线。','橡皮','清理辅助线');
  steps.length=batches.length=0;
  timeline.forEach(({step,batch},i)=>{step.stroke=i;steps.push(step);batches.push(batch)});
  if(!batches.length)throw Error('No drawing geometry');
  steps.push({group:'核对成图',title:'对照本题参考图',action:'逐项检查线型、遮挡和图中标记。',reason:checks.at(-1)||item.prompt,finish:true,ms:2300});
  let last=-1,active=[],tracer,dot,focus;

    // Separate SVG groups can place the same segment on the page. Keep both
    // styles in the final diagram, but move the pencil over that edge once.
    if(svg.getScreenCTM && ['9-8-9','9-9-6','9-11-8','9-12-5','9-2-1','9-3-1','9-4-1','9-6-1','6-4-2','6-9-2','6-10-1-1','6-11-1','8-5-1'].includes(item.id)){
      const staging=make('svg');
      staging.style.cssText='position:fixed;visibility:hidden;pointer-events:none';
      staging.append(svg);document.body.append(staging);
      try{
      const inverse=staging.getScreenCTM().inverse();
      const edges=new Map();
      for(let i=0;i<batches.length;i++){
        const batch=batches[i];
        batches[i]=batch.filter(s=>{
          const n=s.node,d=n.getAttribute('d')||'';
          if(!s.canDraw||s.temporary||s.erase||!/^M[-.0-9 ,L]+$/.test(d))return true;
          const matrix=inverse.multiply(n.getScreenCTM()),len=n.getTotalLength();
          if(len*Math.hypot(matrix.a,matrix.b)<.2)return true;
          const point=f=>{
            const p=n.getPointAtLength(len*f).matrixTransform(matrix);
            return [p.x.toFixed(2),p.y.toFixed(2)].join(',');
          };
          const a=n.getPointAtLength(0),b=n.getPointAtLength(len);
          const curve=len-Math.hypot(a.x-b.x,a.y-b.y)>.001;
          const key=[point(0),point(1)].sort().join('/')+'|'+point(.5)+'|'+
            (curve?[point(.25),point(.75)].sort().join('/')+len.toFixed(3):'')+'|'+inherit(n,'stroke-dasharray');
          const prior=edges.get(key);
          if(!prior){edges.set(key,s);return true}
          (prior.copies??=[]).push(n);n.style.visibility='hidden';return false;
        });
        if(!batches[i].length){batches.splice(i,1);steps.splice(i--,1)}
      }
      batches.forEach((_,i)=>steps[i].stroke=i);
      }finally{staging.remove();svg.remove()}
    }
  function mount(board){
    board.append(svg);
    const inverse=board.getScreenCTM?.()?.inverse();
    batches.forEach((batch,index)=>{
      let distance=0;
      for(const s of batch){
        const n=s.node;
        n.style.visibility='hidden';
        const transform=inverse?.multiply(n.getScreenCTM());
        s.scale=transform?Math.hypot(transform.a,transform.b)||scale:scale;
        s.length=s.canDraw?n.getTotalLength():0;
        s.start=distance;
        // A compass completes one revolution even for a large circle.
        const travel=s.length*s.scale;
        const closedPath=n.localName==='path' && travel>480 &&
          /^M[-.0-9 ,L]+$/.test(n.getAttribute('d')) && (()=>{
            const a=n.getPointAtLength(0),b=n.getPointAtLength(s.length);
            return Math.hypot(a.x-b.x,a.y-b.y)*s.scale<.1;
          })();
        const round=closedPath||n.localName==='circle'||n.localName==='ellipse';
        const units=round||(/^11-[23]-/.test(item.id)&&n.localName==='path'&&n.getAttribute('d').split('L').length>10)?Math.min(480,travel):travel;
        distance+=s.canDraw?Math.max(2,units):52;
        s.end=distance;
        s.dash=inherit(n,'stroke-dasharray').trim().split(/[,\s]+/).map(Number);
      }
      steps[index].ms=Math.max(workshop&&batch[0].canDraw?320:/^11-[23]-/.test(item.id)&&distance<12?280:850,distance*(batch[0].erase?5:item.id.startsWith("3-6-")?20:12));
    });
  }
  function resetTrace(){
    tracer?.remove();dot?.remove();tracer=dot=focus=null;
  }
  function frame(index,progress) {
    if(index!==last){
      resetTrace();
      for(let i=0;i<batches.length;i++)for(const s of batches[i]){
        if(s.erase){
          if(i<=index)s.node.style.display='none';
          else s.node.style.display='';
        }else s.node.style.visibility=i<index?'visible':'hidden';
        for(const copy of s.copies||[])copy.style.visibility=s.node.style.visibility;
      }
      active=batches[index]||[];last=index;
    }
    const distance=progress*(active.at(-1)?.end||0);
    if(!progress||progress===1)resetTrace();
    for(let i=0;i<active.length;i++){
      const s=active[i],n=s.node;
      if(s.erase){
        const f=Math.max(0,Math.min(1,(distance-s.start)/(s.end-s.start)));
        if(f===1){resetTrace();continue}
        if(focus!==s){
          resetTrace();focus=s;
          tracer=attr(n.cloneNode(false),{'stroke-dasharray':'1 1',pathLength:'1'});
          tracer.style.display='';tracer.style.visibility='visible';
          dot=attr(make('rect'),{width:10/s.scale,height:6/s.scale,rx:1/s.scale,fill:'#edb6a5',stroke:'#81483c','stroke-width':.8/s.scale});
          n.after(tracer,dot);
        }
        tracer.setAttribute('stroke-dashoffset',-f);
        const p=n.getPointAtLength(f*s.length);
        attr(dot,{x:p.x-5/s.scale,y:p.y-3/s.scale});
        continue;
      }
      const done=s.end<=distance;
      const fraction=(distance-s.start)/(s.end-s.start);
      n.style.visibility=done||(!s.canDraw && fraction>=0.5)?'visible':'hidden';
      for(const copy of s.copies||[])copy.style.visibility=n.style.visibility;
      if(done||fraction<=0)continue;
      if(!s.canDraw){resetTrace();continue}
      if(focus!==s){
        resetTrace();focus=s;

        tracer=attr(n.cloneNode(false),{fill:'none',stroke:'#bd531e','stroke-width':Math.max(1.8/s.scale,Number(inherit(n,'stroke-width'))||0),'stroke-dasharray':'1 1',pathLength:'1','stroke-linecap':'round'});
        tracer.style.visibility='visible';
        tracer.removeAttribute('marker-start');tracer.removeAttribute('marker-end');
        dot=attr(make('circle'),{r:3.6/s.scale,fill:'#c94f12',stroke:'white','stroke-width':1/s.scale});
        if(n.hasAttribute('transform'))dot.setAttribute('transform',n.getAttribute('transform'));
        n.after(tracer,dot);
        if(s.dash.every(v=>v>0))tracer.removeAttribute('pathLength');
      }
      if(s.dash.every(v=>v>0)){
        // Clip the original dash sequence at the advancing pencil tip.
        const pattern=[];
        const phase=Number(n.getAttribute('stroke-dashoffset'))%s.dash.reduce((a,b)=>a+b,0);
        let left=fraction*s.length+phase;
        tracer.setAttribute('stroke-dashoffset',phase);
        while(left>0){
          const size=Math.min(left,s.dash[pattern.length%s.dash.length]);
          pattern.push(size);left-=size;
        }
        if(pattern.length%2===0)pattern.push(0);
        pattern.push(s.length+1);
        tracer.setAttribute('stroke-dasharray',pattern.join(' '));
      }else tracer.setAttribute('stroke-dashoffset',1-fraction);
      if(s.length>0){
        const point=n.getPointAtLength(s.length*fraction);
        attr(dot,{cx:point.x,cy:point.y});
      } else dot.style.display='none';
    }
    for(const {node,parts} of compounds){
      const complete=parts.every(p=>p.style.visibility==='visible');
      node.style.visibility=complete?'visible':'hidden';
      for(const p of parts)p.style.display=complete?'none':'';
    }
    if(focus&&!focus.erase&&(distance>=focus.end||distance<=focus.start))resetTrace();
  }
  return {note:task.note,title:item.answer.label,viewBox:`0 0 ${W*scale+24} ${H*scale+24}`,viewLabels:[],steps,checks,mount,frame};
}
