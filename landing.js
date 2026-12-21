'use strict';
const supportImage = 'support-wx.jpg';
let exhibitReady=false;
function initExhibit(){
  if(exhibitReady)return;
  exhibitReady=true;
  const item=worksheetById.get('5-7-2');
  const canvas=$('#exhibit canvas');
  $('#exhibit').onclick=$('#turn').onclick=()=>openModelViewer(item);
  if(!window.fetch||!canvas.getContext)return;
  loadModelGeometry(item).then(raw=>{
    const m=prepareModel(raw),ctx=canvas.getContext('2d');
    const image=ctx.createImageData(840,660),depth=new Float32Array(840*660);
    paintModel(m,image,depth,m.yaw,m.pitch,1.18);
    ctx.putImageData(image,0,0);canvas.hidden=false;$('#exhibit img').hidden=true;
  }).catch(()=>{ /* Keep the static cover for offline browsing. */ });
}
document.addEventListener('DOMContentLoaded',()=>{
  $('#directory').innerHTML=chapterNames.map((name,i)=>'<a href="#catalog-chapter-'+(i+1)+'">'+String(i+1).padStart(2,'0')+'　'+name+'</a>').join('');
  $('#chapters').onclick=e=>{
    const panel=$('#directory');panel.hidden=!panel.hidden;
    e.currentTarget.setAttribute('aria-expanded',String(!panel.hidden));
    e.currentTarget.textContent='按章节查找　'+(panel.hidden?'＋':'−');
  };
  for(const button of document.querySelectorAll('[data-pop]'))button.onclick=()=>{
    const kind=button.dataset.pop;
    if(kind==='support'){
      modal('<div class="sheet"><h2>♡ 支持知绘</h2><p>题库、动画和模型免费开放。赞赏完全自愿，不关联 CAD 服务。</p>'+
      '<div class="actions"><button id="wx">微信赞赏</button><button id="ali" hidden>支付宝 · 本地预览</button></div><img class="reward" alt="微信赞赏码"><a id="saveCode" class="button" download>保存图片</a></div>');
      const change=ali=>{
        const src=ali?'support-ali.jpg':supportImage;
        $('.reward').src=$('#saveCode').href=src;
        $('.reward').alt=ali?'支付宝收款码':'微信赞赏码';
        $('#wx').setAttribute('aria-pressed',String(!ali));$('#ali').setAttribute('aria-pressed',String(ali));
      };
      change(false);
      $('#wx').onclick=()=>change(false);
      if(['localhost','127.0.0.1',''].includes(location.hostname)){
        const test=new Image(),btn=$('#ali');test.onload=()=>btn.hidden=false;test.src='support-ali.jpg';btn.onclick=()=>change(true);
      }
      return;
    }
    const service=kind==='service',ref=location.hash.match(/^#exercise-([\d-]+)/)?.[1]?.replace(/-$/,'');
    const options=service?['图纸数字化','图纸检查与修改','绘图辅导','三维建模']:['题目或答案有误','手绘动画','三维模型','页面异常','功能建议'];
    modal('<div class="sheet"><h2>'+(service?'CAD 服务':'反馈问题')+'</h2><p>'+
      (service?'服务筹备中，暂不接单。你可以先整理需求，保存在本机。':'反馈将通过 GitHub 公开提交，请勿填写姓名、联系方式或私密资料。')+'</p><label>类别<select id="kind">'+options.map(x=>'<option>'+x+'</option>').join('')+'</select></label>'+
      '<label>'+(service?'期望格式和交付时间':'关联题号（可选）')+'<input id="ref" maxlength="70" value="'+(service?'':esc(ref))+'"></label>'+
      '<label>'+(service?'需求说明':'具体描述')+'<textarea maxlength="600" rows="4" id="note" placeholder="'+(service?'原图格式、图纸数量、需要处理的部分':'哪一条线、哪一步，或遇到了什么问题？')+'"></textarea></label>'+
      '<div class="actions"><button id="copyBrief">复制'+(service?'需求单':'反馈')+'</button><button id="sendBrief" class="primary">'+(service?'下载需求单':'前往 GitHub 确认')+'</button></div><small id="result" role="status"></small></div>');
    const message=()=>[$('#kind').value,$('#ref').value.trim(),$('#note').value.trim()].filter(Boolean).join('\n');
    $('#copyBrief').onclick=async()=>{
      try{await navigator.clipboard.writeText(message());$('#result').textContent='已复制，尚未发送。'}
      catch{$('#result').innerHTML='<textarea readonly>'+esc(message())+'</textarea>';$('#result textarea').select()}
    };
    $('#sendBrief').onclick=()=>{
      if(!$('#note').value.trim()){$('#result').textContent='请先填写具体说明。';$('#note').focus();return}
      if(!service){
        const params=new URLSearchParams({title:'[知绘] '+$('#kind').value+' '+$('#ref').value.trim(),body:message()});
        window.open('https://github.com/chuanhaoyue/zhihui-cad/issues/new?'+params,'_blank','noopener,noreferrer');return;
      }
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([message()],{type:'text/plain;charset=utf-8'}));a.download='知绘-CAD需求单.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
      $('#result').textContent='已生成需求单，仅保存在本机。';
    };
  };
});
