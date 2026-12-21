'use strict';
const supportImage = 'support-wx.jpg';
const shelfBooks=[{
  id:'mechanical',title:'机械制图与CAD基础习题集（第二版）',cover:'book-9787113322632.jpg',preview:'assets/workbook/3-6-3.svg',
  description:'乔慧丽、王昶 主编 · 中国铁道出版社。配套三维模型、手绘动画和在线自测。'
}];
function showBooks(){
  $('#shelf').innerHTML=shelfBooks.map(book=>'<a class="volume" href="#book-'+esc(book.id)+'"><div class="jacket"><img src="'+esc(book.cover||book.preview)+'" alt="'+esc(book.title)+(book.cover?'封面':'内页示例')+'">'+(book.cover?'':'<small>内页示例</small>')+'</div><div class="bookcopy"><small>工程制图　/　'+chapterNames.length+' 章</small><h2>'+esc(book.title)+'</h2><p>'+esc(book.description)+'</p><strong>打开习题册　→</strong></div></a>').join('');
}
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
    if(kind==='contact'){
      modal('<div class="sheet"><h2>联系作者</h2><p>欢迎交流制图思路、探讨知绘的改进方向，也欢迎商业合作。添加时请备注来意。</p>'+
        ['微信','QQ'].map((label,i)=>'<div class="person"><span>'+label+'</span><b>'+(i?'1452576985':'Sdp370108')+'</b><button>复制'+label+'</button></div>').join('')+
        '<p role="status" id="copied"></p></div>');
      for(const btn of document.querySelectorAll('.person button'))btn.onclick=async()=>{
        const id=btn.previousElementSibling.textContent;
        try{await navigator.clipboard.writeText(id);$('#copied').textContent='已复制 '+id}
        catch{$('#copied').textContent='请长按或选中号码复制 '+id}
      };
      return;
    }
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
      const zoomReward=()=>{
        const large=$('.sheet').classList.toggle('expanded');
        $('#wx').textContent=large?'收起赞赏码':'微信赞赏 · 点击放大';
        $('#wx').setAttribute('aria-expanded',String(large));
      };
      $('#wx').textContent='微信赞赏 · 点击放大';
      $('#wx').onclick=()=>{
        if($('#ali').getAttribute('aria-pressed')==='true'){change(false);return}
        zoomReward();
      };
      $('.reward').onclick=zoomReward;
      $('.reward').onerror=()=>{$('#saveCode').textContent='图片加载失败，点击重试';$('#saveCode').onclick=e=>{e.preventDefault();change(false)}};
      
      if(['localhost','127.0.0.1',''].includes(location.hostname)){
        const test=new Image(),btn=$('#ali');test.onload=()=>btn.hidden=false;test.src='support-ali.jpg';btn.onclick=()=>change(true);
      }
      return;
    }
    const service=kind==='service',ref=location.hash.match(/^#exercise-([\d-]+)/)?.[1]?.replace(/-$/,'');
    const options=service?['图纸数字化','图纸检查与修改','绘图辅导','三维建模']:['题目或答案有误','希望上传更多习题册','手绘动画','三维模型','页面异常','功能建议'];
    modal('<div class="sheet"><h2>'+(service?'CAD 服务':'反馈问题')+'</h2><p>'+
      (service?'服务筹备中，暂不接单。你可以先整理需求，保存在本机。':'反馈将通过 GitHub 公开提交，请勿填写姓名、联系方式或私密资料。')+'</p><label>类别<select id="kind">'+options.map(x=>'<option>'+x+'</option>').join('')+'</select></label>'+
      '<label><span id="reflabel">'+(service?'期望格式和交付时间':'关联题号（可选）')+'</span><input id="ref" maxlength="70" value="'+(service?'':esc(ref))+'"></label>'+
      '<label>'+(service?'需求说明':'具体描述')+'<textarea maxlength="600" rows="4" id="note" placeholder="'+(service?'原图格式、图纸数量、需要处理的部分':'哪一条线、哪一步，或遇到了什么问题？')+'"></textarea></label>'+
      '<div class="actions"><button id="copyBrief">复制'+(service?'需求单':'反馈')+'</button><button id="sendBrief" class="primary">'+(service?'下载需求单':'前往 GitHub 确认')+'</button></div><small id="result" role="status"></small></div>');
    if(!service){
      const sync=()=>{
        const wanted=$('#kind').value==='希望上传更多习题册';
        $('#reflabel').textContent=wanted?'书名与版次':'关联题号（可选）';
        $('#ref').value=wanted?'':ref||'';
        $('#note').placeholder=wanted?'出版社、ISBN 或希望优先收录的章节':'请描述需要改进的地方';
      };
      $('#kind').onchange=sync;
      if(kind==='suggest'){$('#kind').selectedIndex=1;sync()}
    }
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

