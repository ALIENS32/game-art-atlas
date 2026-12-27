const $=x=>document.getElementById(x), allShots=games.flatMap(g=>g.shots), photoMap=new Map(allShots.map(s=>[s.code,s])), gameOf=c=>games[Number(c.slice(0,-1))-1], groups=[...new Set(games.map(g=>g.group))], topics=['配色','光影','构图','材质','角色','界面','特效','氛围'], key='game-art-atlas-96-v1';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 4.9a5.6 5.6 0 0 0-8 .1L12 5.7l-.7-.7a5.6 5.6 0 0 0-8 7.9L12 21l8.7-8.2a5.6 5.6 0 0 0-.1-7.9Z"/></svg>';
let saved={},lib=false,group='',current='',sequence=[],selected={},visible=[],toastTimer;
const empty=()=>({like:false,tags:[],note:''}), pick=c=>saved[c]||empty(), liked=()=>allShots.filter(s=>pick(s.code).like), patch=(c,obj)=>{saved[c]={...pick(c),...obj};persist()};
function validated(obj){const ret={};for(let s of allShots){let v=obj?.[s.code];if(v&&typeof v.like==='boolean'&&typeof v.note==='string'&&Array.isArray(v.tags))ret[s.code]={like:v.like,tags:topics.filter(t=>v.tags.includes(t)),note:v.note.slice(0,1200)}}return ret}
try{saved=validated(JSON.parse(localStorage.getItem(key)||'{}'));localStorage.setItem(key,JSON.stringify(saved))}catch{$('warn').hidden=false}
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{$('warn').hidden=false}counts()}
function flash(msg){let el=$('toast');(document.querySelector('dialog[open]')||document.body).append(el);el.textContent=msg;el.classList.add('open');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('open'),1800)}

const img=c=>'images/'+c+'.webp', thumb=c=>'thumbs/'+c+'.webp';
async function bytes(c){
 const response=await fetch(img(c));
 if(!response.ok)throw Error(c+' HTTP '+response.status);
 const data=new Uint8Array(await response.arrayBuffer());
 if(String.fromCharCode(...data.slice(8,12))!=='WEBP')throw Error(c+' image');
 return data;
}
let packing=false;
const io=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting){let el=e.target;el.src=thumb(el.dataset.src);io.unobserve(el)}},{rootMargin:'600px'});
function counts(){let n=liked().length;$('qty').textContent=n;$('pack').disabled=packing||!n;$('copy').disabled=!n;$('selection').hidden=true}

$('evidence').textContent='共 480 款游戏。美术奖项、提名、荣誉提及、玩家票选和媒体评论均单独标明。另有 '+games.filter(g=>g.kind==='选例').length+' 款为编辑选例，按视觉手法补充，未归入奖项。';
function tabs(){$('groupAt').innerHTML='<option value="">全部风格</option>'+styles.map(z=>'<option '+(z.title===group?'selected':'')+'>'+z.title+'</option>').join('')}
$('groupAt').onchange=e=>{group=e.target.value;render()};
function card(s,multi){
 let c=s.code,g=gameOf(c),v=pick(c);
 let marks=multi?'<div class="marks">'+g.shots.map((p,i)=>'<button title="'+p.label+'" class="'+(p.code===c?'chosen ':'')+(pick(p.code).like?'yes':'')+'" data-next="'+p.code+'" aria-label="切换到 '+p.code+' '+p.label+'">'+p.code.at(-1)+'</button>').join('')+'</div>':'';
 return '<article data-code="'+c+'"><button class="photo" data-open="'+c+'"><img alt="'+c+' '+g.name+' · '+s.label+'" data-src="'+c+'"></button><div class="meta"><div class="main"><span class="num">'+c+'</span><button data-open="'+c+'">'+g.name+'</button></div><button title="'+(v.like?'取消收藏':'收藏本图')+'" class="mark" aria-label="收藏 '+c+'" aria-pressed="'+v.like+'" data-save="'+c+'">'+heart+'</button></div><div class="caption"><div class="by">'+g.style+' <span class="sep">/</span> '+s.label+(lib&&v.tags.length?' <span class="note">'+v.tags.join(' · ')+'</span>':'')+'</div>'+marks+'</div>'+(lib&&v.note?'<p class="noteLine">'+esc(v.note)+'</p>':'')+'</article>'
}
function render(){
 counts();tabs();let q=$('find').value.toLowerCase().trim(),kind=$('level').value,type=$('type').value;
 let multi=!lib&&!$('all').checked&&!type&&!/^\d{2,3}[abc]$/.test(q);
 let list=games.filter(g=>(!group||g.group===group)&&(!kind||g.kind===kind)).flatMap(g=>{
  if(/^\d{2,3}[abc]?$/.test(q))return g.shots.filter(s=>(g.id===q||s.code.toLowerCase()===q)&&(!lib||pick(s.code).like)&&(!type||s.tag===type));let match=[g.topic,g.extra,g.name,g.style,g.en,g.group,g.dev,g.aspect,g.id,g.credit,g.study,g.action].join(' ').toLowerCase().includes(q);
  return g.shots.filter(s=>(!type||s.tag===type)&&(!lib||pick(s.code).like)&&(match||[s.label,s.tag,s.code,...s.moods,s.ui,pick(s.code).note,...pick(s.code).tags].join(' ').toLowerCase().includes(q)))
 });
 visible=list.map(s=>s.code);let ng=new Set(visible.map(c=>c.slice(0,-1))).size;
 $('allLabel').hidden=lib||!!type;$('number').textContent=ng+' 款游戏　/　'+list.length+' 张图'+(lib?'　·　已收藏':'');
 $('clear').hidden=!q&&!type&&!group&&!kind&&!$('all').checked;
 let use=multi?games.map(g=>list.find(s=>s.code===selected[g.id])||list.find(s=>s.code.slice(0,-1)===g.id)).filter(Boolean):list;
 io.disconnect();$('grid').innerHTML=use.map(s=>card(s,multi)).join('')||'<div class="empty"><strong>'+(lib&&!liked().length?'还没有收藏':'没有匹配的画面')+'</strong><p>'+(lib&&!liked().length?'在图片下方点心形，或从已有收藏导入。':'试试更短的关键词，或清除当前分类。')+'</p><button class="btn" id="retry">'+(lib&&!liked().length?'去选图':'清除筛选')+'</button></div>';
 $('grid').querySelectorAll('img').forEach(el=>io.observe(el));
 if($('retry'))$('retry').onclick=()=>lib&&!liked().length?go('games'):reset();
}
function reset(){group='';$('find').value=$('type').value=$('level').value='';$('all').checked=false;selected={};render()}

function mode(v){lib=v;$('bar').hidden=!lib;$('heading').textContent=v?'我的收藏':'游戏索引';$('intro').textContent=v?'收藏保存在当前浏览器。可导入旧版收藏，或把选图、笔记和来源打包带走。':'每款精选 3 张画面。点击图片看分析，切换 A / B / C 浏览同款游戏的不同画面。';reset()}
$('manual').onclick=()=>$('guide').showModal();$('clear').onclick=reset;
$('find').oninput=render;for(let id of ['type','level','all'])$(id).onchange=render;
$('grid').onclick=e=>{let b=e.target.closest('button');if(!b)return;let {open,save,next}=b.dataset;if(open)show(open);if(save){let like=!pick(save).like;patch(save,{like});if(lib)render();else{b.setAttribute('aria-pressed',like);b.title=like?'取消收藏':'收藏本图';b.closest('article').querySelector('.chosen')?.classList.toggle('yes',like)}flash((like?'已收藏 ':'已移除 ')+save)}if(next){selected[next.slice(0,-1)]=next;let a=b.closest('article');a.outerHTML=card(photoMap.get(next),true);let el=$('grid').querySelector('[data-code="'+next+'"] img');el.src=thumb(next)}};
function show(c,seq){sequence=seq||visible.slice();if(!sequence.includes(c))sequence=allShots.map(s=>s.code);current=c;draw();if(!$('detail').open)$('detail').showModal()}
function flip(d){let i=sequence.indexOf(current);if(i<0){sequence=allShots.map(s=>s.code);i=sequence.indexOf(current)}current=sequence[(i+d+sequence.length)%sequence.length];draw()}
function draw(){
 let c=current,g=gameOf(c),s=photoMap.get(c),v=pick(c),dlg=$('detail'),all=g.shots.every(s=>pick(s.code).like);
 let source=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noreferrer">'+esc(label)+' ↗</a>';
 if(dlg.contains($('toast')))document.body.append($('toast'));dlg.innerHTML='<div class="picture"><div class="arrows"><span>'+c+' &nbsp; '+s.size+'</span><div><button id="bigger">放大</button><a href="'+img(c)+'" download="'+c+'_'+g.name+'.webp">保存图片</a><button class="x" aria-label="关闭">×</button></div></div><button class="view" id="view" aria-label="放大图片"><img src="'+img(c)+'" alt="'+s.label+'"></button><div class="film"><button class="arr" id="prev" aria-label="上一张">←</button>'+g.shots.map(p=>'<button class="frame" data-frame="'+p.code+'" title="'+p.label+'" aria-pressed="'+(p.code===c)+'"><img src="'+thumb(p.code)+'" alt="'+p.label+'"><span>'+p.code+'</span></button>').join('')+'<button class="arr" id="next" aria-label="下一张">→</button></div></div><aside><div class="kicker"><b class="num">'+c+'</b>'+g.style+'　/　'+s.label+'</div><h2>'+g.name+'</h2><div class="sub">'+esc(g.en)+' · '+esc(g.dev)+'</div><div class="actions"><button class="btn '+(v.like?'on':'dark')+'" id="heart">'+(v.like?'♥ 已收藏':'♡ 收藏本图')+'</button><button class="btn" id="set" '+(all?'disabled':'')+'>'+(all?'整组已收':'收藏整组')+'</button></div><div class="pills">'+topics.map(t=>'<button data-topic="'+t+'" aria-pressed="'+v.tags.includes(t)+'">'+t+'</button>').join('')+'</div><textarea id="note" class="notes" maxlength="1200" placeholder="喜欢或想避开的细节，填写后自动收藏" aria-label="收藏备注">'+esc(v.note)+'</textarea><div class="colors"><div class="flex sub"><span>画面取色</span><span id="hex">点击复制色值</span></div><div class="swatches">'+s.colors.map(x=>'<button data-hex="'+x+'" style="background:'+x+'" title="'+x+'" aria-label="复制 '+x+'"></button>').join('')+'</div></div><div class="shotLabels">'+[g.topic,g.extra,atmos[g.sid-1],...s.moods,s.ui].filter(Boolean).join(' · ')+'</div><div class="dlgo"><button data-style="'+g.sid+'">'+g.group+' ↗</button><button data-work="'+g.sid+'">开发提示词 →</button></div><p class="para">'+g.study+'</p><div class="apply"><b>试一试</b>'+g.action+'</div><div class="links">'+(g.kind==='选例'?'编辑选例 · 视觉手法补充':source(g.link,g.credit))+'<br>'+source(g.store,'Steam 商店')+source(s.url,'原始图源')+'</div></aside>';
 dlg.scrollTop=0;
 $('note').oninput=e=>{patch(c,{note:e.target.value,like:true});heartState()};
 $('prev').onclick=()=>flip(-1);$('next').onclick=()=>flip(1);
 $('heart').onclick=()=>{patch(c,{like:!pick(c).like});heartState()};
 $('set').onclick=()=>{g.shots.forEach(p=>patch(p.code,{like:true}));heartState()};
 $('view').onclick=$('bigger').onclick=()=>{let z=$('zoom'),im=z.querySelector('img');im.src=img(c);im.alt=s.label;im.style.width=Math.max(innerWidth*1.55,Number(s.size.split(' ')[0]))+'px';z.showModal();z.scrollTop=0;z.scrollLeft=0};
}
function heartState(){let v=pick(current),a=gameOf(current).shots.every(p=>pick(p.code).like);$('heart').textContent=v.like?'♥ 已收藏':'♡ 收藏本图';$('heart').className='btn '+(v.like?'on':'dark');$('set').disabled=a;$('set').textContent=a?'整组已收':'收藏整组'}
$('detail').onclick=async e=>{let b=e.target.closest('button');if(!b)return;let {frame,topic,hex}=b.dataset;if(frame){current=frame;draw()}if(topic){let tags=new Set(pick(current).tags);tags.has(topic)?tags.delete(topic):tags.add(topic);patch(current,{tags:[...tags],like:true});b.setAttribute('aria-pressed',tags.has(topic));heartState()}if(hex){try{await navigator.clipboard.writeText(hex);$('hex').textContent=hex+' 已复制'}catch{$('hex').textContent=hex}}};
$('detail').onclose=()=>{if(!$('gamepage').hidden)render();if(!$('single').hidden)renderStyle(currentStyle);if($('detail').contains($('toast')))document.body.append($('toast'));$('detail').innerHTML=''};
$('zoom').onclick=()=>$('zoom').close();
$('guide').onclick=e=>{if(e.target.classList.contains('jump')){$('guide').close();show(e.target.textContent,allShots.map(s=>s.code))}};
for(let d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target.classList.contains('x')||(e.target===d&&e.target.id!=='zoom'&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom)))d.close()});
document.addEventListener('keydown',e=>{if(!$('detail').open||$('zoom').open||e.target.tagName==='TEXTAREA'||e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flip(e.key==='ArrowRight'?1:-1)}else if(e.key.toLowerCase()==='f')$('heart').click()});
$('top').onclick=()=>window.scrollTo(0,0);window.addEventListener('scroll',()=>{$('top').hidden=window.scrollY<700},{passive:true});

const labels=['镜头与构图','轮廓与造型','配色与光影','材质与笔触','场景层次','角色与辨识','界面与文字','动效与反馈'];
const phaseNames=['美术规划','场景','角色','界面','动效与反馈','最终审查'];
const engines={
 '自动识别':'先读工程结构和已有渲染方式，优先用现成工具。新项目缺少技术限定时选能呈现核心玩法的最小实现，并交代选择。',
 'HTML5 / Canvas':'将静态背景、动态单位与清晰界面分层。区分逻辑坐标与显示像素，按实际像素密度检查字体、边缘与点击区域，避免每帧重画昂贵的静态纹理。',
 'Three.js / WebGL':'用共享几何和材质组织重复物体，先统一光照与色彩输出再调后处理。镜头遮挡、透明物排序和移动端像素预算分别检查。',
 'Godot':'先看场景树、相机和项目拉伸设置。用共享资源统一界面主题，分离关卡、角色与界面层。按实际项目版本检查分辨率和输入映射。',
 'Unity':'遵循项目已有渲染管线，复用材质、图集和预制体。核对相机、层排序、画布缩放和不同屏幕下的安全区。避免仅为美术效果替换渲染管线。',
 'Unreal Engine':'先查项目的光照、曝光、材质和界面体系。用材质实例组织可变参数，在实机视角核对明暗适应、碰撞和性能。',
 '其他或自研':'沿用指定工具的渲染、资源与构建约定。将视觉参数集中管理，说明接入路径和验证方法。'
};
const fields=[['focusTags','参考条件','如，冷色夜景、极简界面'],['idea','游戏与核心玩法','例如，横版探索，借潮汐穿过遗迹'],['theme','世界观与气氛','例如，被海水淹没的古代观测站'],['camera','镜头与视角','例如，2D 侧视，镜头偏向前进方向'],['platform','目标设备与限制','例如，桌面与手机横屏，照顾低配置设备'],['assets','素材与技术条件','可用图集、字体、模型或其他限制'],['keep','必须保留','例如，移动手感、碰撞框、关卡布局'],['issue','现有画面的问题','例如，角色被背景淹没，攻击预警看不见'],['scope','允许修改的范围','例如，只调整环境、界面和受击反馈']];
let settings={};const formKey='game-art-atlas-form-v2';try{settings=JSON.parse(localStorage.getItem(formKey))||{}}catch{}
if(!Object.keys(engines).includes(settings.engine))settings.engine='自动识别';
let task=0,phase=-1,ws=1;
const phaseTitle=(k,t)=>k===0&&t?'现状诊断':phaseNames[k];
function compose(z,t,k,params){
 const heading=t?'改造已有游戏':'从零开发',ds=z.dims;
 const entries=fields.filter(([key])=>t||!['issue','scope'].includes(key)).filter(([key])=>String(params[key]||'').trim()).map(([key,l])=>l+'｜'+String(params[key]).trim());
 const engine=params.engine||'自动识别';
 const intro=['# '+z.title+' · '+heading+(k<0?'':' · '+phaseTitle(k,t)),
 (t&&k===0?'请担任游戏美术总监。本轮只分析现状并提出可验证的改动计划，保留源文件。':'请担任游戏美术总监与开发者。在当前工程里落实本轮的视觉任务，交付可运行、可检查的原创结果。')+'先阅读项目说明、已有资源和本轮要求。',
 t?'先复现最典型的问题，保留修改前的同机位画面。只改视觉呈现及其必要接入，默认保留玩法、数值、碰撞、输入、镜头控制、存档格式和关卡布局。可复用的资产与代码优先沿用，避免覆盖无关修改。':k>0?'衔接已有的最小可玩场景，只处理本阶段范围，保留其他阶段的决定和已有输入行为。':'在独立的新项目或明确指定的空白区域建立最小可玩场景，先实现一次完整的核心操作和玩家反馈。对已有工作保持隔离。不要用静态效果图或只含菜单的页面代替运行结果。',
 '', '## 项目条件',...entries,
 ...(!t&&k<=0&&!entries.length?['备用玩法｜仅在对话和工程均未指定玩法时，采用这个原创小场景。'+z.seed,'用一次明确的开始操作、可辨认的完成反馈和重新尝试的入口把它做成可玩的短流程。']:[]),'引擎｜'+engine, engines[engine]||engines['自动识别'],
 '项目中已明确的玩法、视角和保留项优先。以下镜头与造型是视觉建议，遇到冲突时转换为适合本项目的表现。缺少非关键资料可说明假设后继续，缺少必要资源时明确列出临时替代项。',
 '', '## 贯穿全程的美术规则',z.desc,
 '配色起点｜'+z.colors.map((h,j)=>z.roles[j]+' '+h).join('，')+'。先在一个代表场景验证可读性，再把色值存为共享参数。根据实际材质、光照和对比度微调，状态还需搭配形状或文字。',
 ...ds.map((s,i)=>'• '+labels[i]+'｜'+s),
 '• 避免｜'+z.avoid+'。','• 原创边界｜创作新的角色、标志、造型和场景布局。使用自制或获准的资源，引用资料仅用于理解设计方法。',
 '• 视觉层级｜让玩家先看见任务目标和当前操作，其次是状态信息，最后是装饰。没有功能的金属描边、常驻发光、奖励红点和多层浮窗应主动删减。',
 '• 制作标准｜先列出能看出这种风格的三个具体部件，如门洞边缘、人物转身或选中光标。为它们制作有针对性的形状、材质或动态反馈。在真实游玩尺寸下检查，避免保留引擎默认控件、通用占位图标或风格不统一的素材。'];
 const todo=t?[
 '从真实操作路径找出最妨碍阅读的三个问题，按影响排序。对照现有相机、配色、材质、动效和 UI，列出保留、替换、删除项。保存相同画幅和状态的基准画面，写明受影响的资源与回退方式。本阶段只诊断。',
 '在同一关卡与相机位置划分前、中、远景。先调整干扰主角的对比和光向，再处理材质、地块接缝与遮挡。画面轮廓改动不得改变通路与碰撞。',
 '在保留角色身份、骨架与命中范围的前提下，优先修改轮廓粘连、姿势和局部色差。对照移动、互动、危险接近时的剪影，核对锚点与脚底。',
 '盘点现有常驻信息、弹窗和菜单，删掉重复装饰，合并样式。保留每项功能、键位和焦点顺序。修复文字对比、界面遮挡与小屏溢出。',
 '找出掩盖预警、目标或读数的特效。缩短余辉、减少叠层，依据原有事件发生时机重做反馈，不改变判定帧、冷却或输入延迟。',
 '沿改造前的同一路线对比，同机位记录正常、最繁忙、暂停或详情三种状态。复核保留项、存档读取、交互热区、最窄画面与性能变化。定位并修复本次改动引入的问题。'
 ]:[
 '确定核心操作、场景尺度和玩家第一眼要看到的目标。做一张主视角灰度构图，列出色彩职责、轮廓语言、字号层级、共享材质与资源清单。先搭能输入、能看到反馈的最小场景。',
 '按构图搭出实际可通行的空间，安排起点、引导物和可抵达目标。先用大块明度区分玩法层，再补近景纹理与远处气氛。沿路线检查遮挡与重复图案。',
 '制作主角或核心操作对象、目标和一个障碍或对手。用尺寸、轮廓和姿态区分职责，设置枢轴和接触面，补齐待机、行动、交互反馈。抽象玩法以节点和状态变化代替角色。',
 '建立最少够用的 HUD、暂停与返回路径。统一图标、标题、正文、数字与焦点的规范。可交互控件具备默认、聚焦、按下和不可用状态，支持实际设备的输入方式。',
 '把引导、行动、成功与失败反馈接到真实玩法事件。依次设计动作准备、接触点、恢复与消散，先保证时机再加装饰。提供减弱震动或闪烁的处理。',
 '运行并走完一次核心操作，覆盖成功与失败路径。检查首屏、最繁忙时刻、菜单、重开和最窄画面。集中修复最明显的三处偏差，列出未解决项目。'
 ];
 const checks=['输出视觉基准与约束清单，把主次关系标在同一个测试视角上。','缩小检查地标和路径，验证装饰没有伪装成可交互物。','关掉光效后，检查最亮与最暗背景中的主体、目标和危险。','用长中文、多位数字与窄屏验证布局，检查键盘或触控焦点。','逐帧检查预警、触发点与残留时间，低特效设置下仍要读得懂。',z.test];
 const links=[[0,2],[0,3,4],[1,5],[6],[7],[]];
 const tasks=(k<0?[0,1,2,3,4,5]:[k]).map(n=>['### '+(n+1)+' / '+phaseTitle(n,t),todo[n],...(k<0?[]:links[n].map(idx=>'落实｜'+ds[idx])),'检查｜'+checks[n]].join('\n'));
 const tail=k<0?'依次完成以上阶段。复用同一份视觉参数，完成每一步后按检查项修正，再进入下一步。':'本轮只做第 '+(k+1)+' 阶段。'+(k?'先读取已有成果和上一阶段的决策。若缺少依赖，明确缺少的内容，避免重置已经确认的部分。':'')+'完成后给出下一步可直接使用的结论和资源位置。';
 return [...intro,'',k<0?'## 开发步骤':'## 本轮任务',tail,...tasks,'','## 交付检查',...(k>=0&&k<5?['全程验收目标｜'+z.test]:[]),'报告改动文件、运行或复现方法、真实检查结果、尚未验证的部分。能运行时记录代表性画面；无法运行时说明原因。'].join('\n').replaceAll('；','，');
}
function saveForm(){try{localStorage.setItem(formKey,JSON.stringify(settings))}catch{flash('当前设置仅保留到关闭网页')}}
const smallWorkshop=matchMedia('(max-width:760px)');
smallWorkshop.onchange=e=>{if($('formPanel'))$('formPanel').open=!e.matches};
function workshop(){
 let z=styles[ws-1],p=$('work');
 const expanded=$('formPanel')?.open??!matchMedia('(max-width:760px)').matches;
 p.innerHTML='<div class="sectionIntro"><div><div class="eyebrow">AI DEVELOPMENT　 /　240 套开发指令</div><h1>提示词工坊</h1></div><p class="sub">选好风格和任务即可复制。项目资料只在本机处理。</p></div><div class="bench"><div class="config"><div class="wsImage"><img src="'+img(z.cover)+'" alt="'+z.title+'"><button data-style="'+ws+'">查看风格分析 ↗</button></div><label for="wsStyle">美术风格</label><input id="wsFind" aria-label="搜索风格编号或名称" type="search" placeholder="在 120 种风格中搜索"><select id="wsStyle">'+styles.map(q=>'<option value="'+q.i+'" '+(q.i===ws?'selected':'')+'>'+pad(q.i)+'　'+q.title+'</option>').join('')+'</select><div id="handoff"></div><div class="switch" id="task">'+['从零开发','改造已有游戏'].map((t,i)=>'<button data-ts="'+i+'" aria-pressed="'+(i===task)+'">'+t+'</button>').join('')+'</div><details id="formPanel" '+(expanded?'open':'')+'><summary><b>定制项目</b> <small>选填</small></summary><div class="flex"><span class="sub" id="modeHint"></span><button id="erase">清空填写</button></div><label for="engine">开发环境</label><select id="engine">'+Object.keys(engines).map(k=>'<option '+(settings.engine===k?'selected':'')+'>'+k+'</option>').join('')+'</select><div id="fields">'+fields.filter(([k])=>task||!['issue','scope'].includes(k)).sort((a,b)=>(task?['focusTags','issue','scope','keep','idea','theme','camera','platform','assets']:fields.map(x=>x[0])).indexOf(a[0])-(task?['focusTags','issue','scope','keep','idea','theme','camera','platform','assets']:fields.map(x=>x[0])).indexOf(b[0])).map(([k,label,h])=>'<label for="f_'+k+'">'+label+'</label><input autocomplete="off" maxlength="460" id="f_'+k+'" data-f="'+k+'" placeholder="'+h+'" value="'+esc(settings[k])+'">').join('')+'</div></details></div><div class="output"><div class="flex previewHeading"><h2>开发指令</h2><span class="flag">生成效果未实测</span></div><div class="steps" id="stepNav">'+[-1,0,1,2,3,4,5].map(i=>'<button data-st="'+i+'" aria-pressed="'+(i===phase)+'">'+(i<0?'完整指令':(i+1)+' '+phaseTitle(i,task))+'</button>').join('')+'</div><div class="line outLine"><span class="sub" id="nchar"></span><div class="buttons"><button id="download" class="btn">下载 .md</button><button class="btn primary" id="copyInput">复制完整指令</button></div></div><textarea id="result" spellcheck="false" aria-label="指令预览" readonly></textarea><p class="sub">把文字交给你的 AI 编程助手。分阶段使用时，建议沿用同一项目与对话。</p></div></div>';
 const hand=selectedText();
 if(hand){
 $('handoff').innerHTML='<div>'+esc(hand)+'</div><button id="useFilters">带入筛选条件 ↘</button>';
 $('useFilters').onclick=()=>{let el=$('f_focusTags');$('formPanel').open=true;if(!el.value.includes(hand)){let merged=[el.value,hand].filter(Boolean).join('。');if(merged.length>460){flash('参考条件已满，可手动精简后带入');return}el.value=merged;el.dispatchEvent(new Event('input',{bubbles:true}))}el.focus();flash('已带入，可继续编辑')};
 }
 $('wsFind').oninput=e=>{let q=e.target.value.toLowerCase().trim(),visible=styles.filter(z=>[z.title,z.group,pad(z.i),z.mode,...gamesIn(z).map(g=>g.name)].join(' ').toLowerCase().includes(q));$('wsStyle').innerHTML=(q?'<option disabled selected value="">'+(visible.length?'选择搜索结果':'未找到，可换个词')+'</option>':'')+visible.map(z=>'<option value="'+z.i+'" '+(!q&&z.i===ws?'selected':'')+'>'+pad(z.i)+'　'+z.title+'</option>').join('')};
 $('wsStyle').onchange=e=>{let n=Number(e.target.value);go('work/'+n)};
 $('task').onclick=e=>{if(e.target.dataset.ts!==undefined){task=Number(e.target.dataset.ts);workshop()}};
 $('stepNav').onclick=e=>{if(e.target.dataset.st!==undefined){phase=Number(e.target.dataset.st);$('stepNav').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.st===phase));refreshText();$('result').scrollTop=0}};
 $('fields').oninput=e=>{settings[e.target.dataset.f]=e.target.value;saveForm();refreshText()};
 $('engine').onchange=e=>{settings.engine=e.target.value;saveForm();refreshText()};
 $('erase').onclick=()=>{if(confirm('清空本机已填写的项目资料？收藏会保留。')){settings={engine:'自动识别'};saveForm();workshop();flash('已清空项目资料')}};
 $('copyInput').onclick=async()=>{await clipboard($('result').value,'已复制'+(phase<0?'完整指令':'本阶段指令'),$('result'))};
 $('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('result').value],{type:'text/markdown;charset=utf-8'}));a.download=z.title+'_'+(task?'改造':'新建')+'_'+(phase<0?'完整':phaseTitle(phase,task))+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
 refreshText();
}
function refreshText(){$('modeHint').textContent=task?'沿用项目现有玩法与约束。':'未填写时，完整指令含备用玩法。';let s=compose(styles[ws-1],task,phase,settings);$('result').value=s;$('nchar').textContent=(phase<0?'全部 6 阶段':'阶段 '+(phase+1)+' / 6')+'　·　'+s.length+' 字符';$('copyInput').textContent=phase<0?'复制完整指令':'复制本阶段'}

// ZIP stored entries, UTF-8 names. Everything stays on the device.
const encoder=new TextEncoder();
const crcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function archive(files){
 const local=[],directory=[];let offset=0,central=0;
 const date=new Date(),ymd=((date.getFullYear()-1980)<<9)|((date.getMonth()+1)<<5)|date.getDate(),time=(date.getHours()<<11)|(date.getMinutes()<<5)|(date.getSeconds()>>1);
 for(let [path,data] of files){
  const name=encoder.encode(path),u=typeof data==='string'?encoder.encode(data):data;
  let crc=-1;for(let i=0;i<u.length;i++)crc=crcTable[(crc^u[i])&255]^(crc>>>8);crc=(crc^-1)>>>0;
  const h=new Uint8Array(30),d=new DataView(h.buffer),put=(o,n)=>d.setUint16(o,n,true),long=(o,n)=>d.setUint32(o,n,true);
  long(0,0x04034b50);put(4,20);put(6,0x800);put(10,time);put(12,ymd);long(14,crc);long(18,u.length);long(22,u.length);put(26,name.length);local.push(h,name,u);
  const ch=new Uint8Array(46),cd=new DataView(ch.buffer);cd.setUint32(0,0x02014b50,true);cd.setUint16(4,20,true);ch.set(h.slice(4),6);cd.setUint32(42,offset,true);directory.push(ch,name);central+=46+name.length;offset+=30+name.length+u.length;
 }
 const end=new Uint8Array(22),dv=new DataView(end.buffer);dv.setUint32(0,0x06054b50,true);dv.setUint16(8,files.length,true);dv.setUint16(10,files.length,true);dv.setUint32(12,central,true);dv.setUint32(16,offset,true);return new Blob([...local,...directory,end],{type:'application/zip'})
}
function listText(){return liked().map(s=>{let v=pick(s.code);return [s.code,gameOf(s.code).name,s.label,v.tags.join('、'),v.note].filter(Boolean).join(' · ')}).join('\n')}
$('copy').onclick=async()=>{let v=listText();try{await navigator.clipboard.writeText(v);flash('已复制选图清单')}catch{let el=$('selection');el.hidden=false;el.value=v;el.focus();el.select()}};
$('restore').onclick=()=>$('file').click();
$('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let j=JSON.parse(await f.text()),v=validated(j.choices);if(j.format!=='GameArtAtlas-1'||!Object.keys(v).length)throw Error();for(let [c,item] of Object.entries(v)){let old=pick(c);patch(c,{like:true,tags:[...new Set([...old.tags,...item.tags])],note:[...new Set([old.note,item.note].filter(Boolean))].join('\n').slice(0,1200)})}reset();flash('已合并收藏')}catch{flash('请选择从本手册导出的「收藏.json」')}finally{e.target.value=''}};
$('pack').onclick=async()=>{
 if(packing)return;packing=true;let btn=$('pack');btn.disabled=true;btn.textContent='正在整理…';await new Promise(r=>setTimeout(r,50));
 try{
  const files=[],items=[],choices={},stats={};let body='',section='';
  
  const selection=liked().sort((a,b)=>gameOf(a.code).sid-gameOf(b.code).sid);
  const notes=Object.fromEntries(selection.map(s=>[s.code,pick(s.code)])),summary=listText();
  let done=0;
  for(let i=0;i<selection.length;i+=6){
   const batch=selection.slice(i,i+6);
   const buffers=await Promise.all(batch.map(s=>bytes(s.code)));
   for(let s of batch){

   let c=s.code,g=gameOf(c),v=notes[c],path='图片/'+g.group+'/'+c+'_'+g.name.replace(/[\\/:*?"<>|#%]/g,'－')+'_'+s.label+'.webp';files.push([path,buffers.shift()]);choices[c]=v;
   items.push({...g,shots:undefined,...s,path,...v});for(let tag of v.tags)stats[tag]=(stats[tag]||0)+1;
   if(g.group!==section){section=g.group;body+='<h2>'+section+'</h2>'}
   body+='<section><a href="'+path+'"><img loading="lazy" src="'+path+'"></a><div><h3>'+c+'　'+g.name+' · '+s.label+'</h3><div>'+v.tags.join('　')+'</div><strong>'+esc(v.note)+'</strong><p>'+g.study+'</p><p>'+g.action+'</p><div>'+s.colors.map(h=>'<span style="border-top:16px solid '+h+'">'+h+'</span>').join('')+'</div><p class="foot">'+esc(g.dev)+'　<a href="'+g.store+'">商店</a>　<a href="'+esc(s.url)+'">图源</a>　<a href="'+esc(g.link)+'">'+g.credit+'</a></p></div></section>';
  }
  btn.textContent='正在整理 '+(++done)+' / '+selection.length;}
  const intro=Object.entries(stats).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' × '+v).join('　');
  files.push(['收藏.json',JSON.stringify({format:'GameArtAtlas-1',choices,items},null,2)],['选图清单.txt','\uFEFF'+summary],['素材库.html','<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>我的美术参考库</title><style>body{max-width:1500px;margin:4% auto;padding:0 4%;background:#f7f6f1;color:#27271f;font:16px/1.75 "Microsoft YaHei",sans-serif}section{display:grid;grid-template-columns:1.4fr 1fr;gap:3%;padding:26px 0;border-top:1px solid #cecbbf}img{width:100%}h2{margin-top:40px}h3{margin:0}a{color:inherit}strong{color:#a8361c;white-space:pre-wrap;overflow-wrap:anywhere}span{display:inline-block;padding:5px;font:13px monospace}.foot{font-size:13px;color:#65655d}@media(max-width:820px){section{display:block}}</style><h1>我的美术参考库</h1>'+items.length+' 张参考图　'+intro+'<p class="foot">个人研究用。截图版权归原权利人，使用前需另行核实授权。</p>'+body+'</html>']);
  const href=URL.createObjectURL(archive(files)),a=document.createElement('a');a.href=href;a.download='游戏美术参考库_'+items.length+'张.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);flash('解压后打开「素材库.html」即可浏览')
 }catch(err){console.error(err);flash('图片下载未完成，请检查网络后重试')}finally{packing=false;counts();btn.textContent='导出素材库 ZIP'}
};

const pad=n=>String(n).padStart(2,'0');
let currentStyle=1, filter='全部', slide=0, lastView='';
const featured=[2,46,28,67,98,36,103,113,96,120,1,23];
const gamesIn=z=>z.games.map(n=>games[n-1]);
const sequenceOf=z=>gamesIn(z).flatMap(g=>g.shots.map(s=>s.code));
const arrow=dir=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" style="transform:rotate('+(dir<0?'180':'0')+'deg)"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
async function clipboard(s,message,area){
 try{await navigator.clipboard.writeText(s);flash(message);return}catch{}
 let el=area||document.createElement('textarea');
 if(!area){el.style='position:fixed;top:0;opacity:0';el.value=s;document.body.append(el)}
 el.focus({preventScroll:true});el.select();let ok=false;
 try{ok=document.execCommand('copy')}catch{}
 if(!area)el.remove();
 flash(ok?message:area?'已选中文字，请手动复制':s);
}
function renderHero(){
 const z=styles[featured[slide]-1],g=gameOf(z.cover);
 $('hero').innerHTML='<img class="banner" src="'+img(z.cover)+'" alt="'+g.name+' · '+photoMap.get(z.cover).label+'"><div class="heroCopy"><div class="tagLine"><i></i>本期精选 <span> / </span> STYLE '+pad(z.i)+'</div><h2>'+z.title+'</h2><p>'+z.desc+'</p><div class="cta"><button class="btn" data-style="'+z.i+'">探索风格 '+arrow(1)+'</button><button class="btn" data-work="'+z.i+'">开发提示词</button></div></div><div class="rotate"><button data-peek="'+z.cover+'">《'+g.name+'》 ↗</button><div><span>'+pad(slide+1)+' <em>/</em> '+pad(featured.length)+'</span><button data-dir="-1" aria-label="上一张精选">'+arrow(-1)+'</button><button data-dir="1" aria-label="下一张精选">'+arrow(1)+'</button></div></div>';
}
const families=['全部','手绘','像素','空间','立体','平面'];
let recent=false;
$('newOnes').onclick=()=>{recent=!recent;renderAtlas()};
const atmos=["诗意","壮阔","神秘","轻快","宁静","压抑","温馨","紧张","宁静","古典","忧郁","压抑","张扬","热烈","诡异","神秘","壮阔","庄严","温馨","紧张","宁静","紧张","诗意","宁静","神秘","热烈","热烈","壮阔","忧郁","紧张","神秘","轻快","压抑","宁静","忧郁","诗意","轻快","宁静","轻快","温馨","轻快","诗意","温馨","轻快","诡异","热烈","张扬","轻快","忧郁","轻快","温馨","壮阔","热烈","壮阔","宁静","轻快","神秘","热烈","紧张","宁静","诡异","神秘","紧张","紧张","热烈","轻快","温馨","张扬","宁静","宁静","忧郁","神秘","古典","古典","紧张","热烈","忧郁","温馨","诡异","轻快","宁静","神秘","温馨","诡异","庄严","庄严","神秘","诗意","神秘","紧张","温馨","热烈","压抑","热烈","宁静","热烈","神秘","紧张","神秘","宁静","古典","古典","诡异","压抑","压抑","神秘","忧郁","宁静","宁静","壮阔","壮阔","壮阔","压抑","热烈","壮阔","古典","壮阔","紧张","紧张","温馨"];
const facets=[
 ['题材',g=>[g.topic,g.extra].filter(Boolean)],
 ['氛围',g=>[atmos[g.sid-1]]],['冷暖',(g,s)=>[s.moods[0]]],['色彩',(g,s)=>[s.moods[1],s.moods[3]].filter(Boolean)],['明暗',(g,s)=>[s.moods[2]]],
 ['表现手法',g=>[styles[g.sid-1].mode]],['画面内容',(g,s)=>[s.tag]],['界面设计',(g,s)=>[s.ui].filter(Boolean)]];
const options=facets.map(([,fn])=>[...new Set(allShots.flatMap(s=>fn(gameOf(s.code),s)))]);
let active=facets.map(()=>new Set()), hits=new Map(),atlasY=0;
const anyChoice=()=>active.some(a=>a.size);
const selectedText=()=>active.map((s,i)=>s.size?facets[i][0]+'（'+Array.from(s).join(' 或 ')+'）':'').filter(Boolean).join(' · ');
function paintFilters(){
 const count=active.reduce((k,s)=>k+s.size,0);
 $('fqty').textContent=count||'';
 $('filterPanel').innerHTML=facets.map(([name],i)=>'<div class="facet"><b>'+name+'</b><div>'+options[i].map((v,j)=>'<button data-facet="'+i+'" data-value="'+j+'" aria-pressed="'+active[i].has(v)+'">'+v+'</button>').join('')+'</div></div>').join('')+'<div class="line sub">同一行任选，跨行同时满足。画面明暗与色彩按单张图估算。<button data-fold="1">收起 ↑</button></div>';
 $('chosenFilters').hidden=!count;
 $('chosenFilters').innerHTML=active.map((s,i)=>Array.from(s).map(v=>'<button data-facet="'+i+'" data-value="'+options[i].indexOf(v)+'">'+v+' ×</button>').join('')).join('')+'<button data-clean="1">清空标签</button>';
}
$('toggleFilter').onclick=()=>{let el=$('filterPanel');el.hidden=!el.hidden;$('toggleFilter').setAttribute('aria-expanded',!el.hidden)};
function matchList(){
 const query=$('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 hits=new Map();
 for(const g of games){
  let z=styles[g.sid-1];if(recent&&z.i<=24)continue;if(filter!=='全部'&&z.group!==filter)continue;
  let text=[pad(z.i),z.title,z.group,z.mode,z.desc,...z.dims,g.name,g.dev,g.en,g.style,g.id,atmos[z.i-1],g.topic,g.extra].join(' ').toLowerCase();
  let photos=g.shots.filter(s=>{
   if(!active.every((set,i)=>!set.size||facets[i][1](g,s).some(v=>set.has(v))))return false;
   const tokens=[text,s.code,s.label,s.tag,...s.moods,s.ui].join(' ').toLowerCase();
   return query.every(q=>/^\d{2,3}[abc]$/.test(q)?q===s.code.toLowerCase():tokens.includes(q))
  });
  if(photos.length)hits.set(g.id,photos.map(s=>s.code));
 }
 return styles.filter(z=>gamesIn(z).some(g=>hits.has(g.id)))
}
function renderAtlas(){
 paintFilters();io.disconnect();$('newOnes').setAttribute('aria-pressed',recent);
 $('cat').innerHTML=families.map(f=>'<button data-family="'+f+'" aria-pressed="'+(filter===f)+'">'+f+'</button>').join('');
 const list=matchList();
 $('total').textContent=list.length+' 种风格　/　'+hits.size+' 款游戏';
 $('styles').innerHTML=list.map(z=>{
   let gs=gamesIn(z).filter(g=>hits.has(g.id)),codes=gs.flatMap(g=>hits.get(g.id)),c=z.i===2?'03A':z.cover,names=gs.map(g=>g.name).join(' · ');
   if(!codes.includes(c))c=codes[0];
   return '<button class="tile" data-style="'+z.i+'"><span class="cover"><img data-src="'+c+'" alt="'+gameOf(c).name+'"><span class="inside">'+pad(z.i)+'</span></span><span class="line"><strong>'+z.title+'</strong><span class="strip">'+z.colors.map(x=>'<i style="background:'+x+'"></i>').join('')+'</span></span><span class="names" title="'+esc(names)+'">'+names+'</span></button>';
 }).join('')||'<div class="empty"><strong>未找到同时符合条件的画面</strong><p>可以移除一项标签，或缩短关键词。</p><button class="btn" data-reset="1">清除筛选</button></div>';
 $('styles').querySelectorAll('img').forEach(el=>io.observe(el));
}
$('search').oninput=renderAtlas;
function renderStyle(n){
 currentStyle=n;
 const z=styles[n-1], g=gameOf(z.cover),gs=gamesIn(z), prev=n===1?styles.length:n-1, next=n===styles.length?1:n+1;
 $('single').innerHTML='<div class="line crumbs"><div><button data-go="atlas">← 风格图鉴</button>　/　'+z.group+'</div><div class="buttons"><button data-style="'+prev+'" aria-label="上一种风格">←</button><span>'+pad(n)+' / 120</span><button data-style="'+next+'" aria-label="下一种风格">→</button></div></div>'+
 '<div class="spot"><button class="mainShot" data-peek="'+z.cover+'"><img src="'+img(z.cover)+'" alt="'+g.name+'"><span>'+z.cover+'　《'+g.name+'》 ↗</span></button><div class="spotCopy"><div class="eyebrow">STYLE　/　'+pad(n)+'</div><h1>'+z.title+'</h1><p>'+z.desc+'</p><div class="little sub">建议配色 · 点击复制色值</div><div class="suggest">'+z.colors.map((h,j)=>'<button data-color="'+h+'" title="复制 '+h+'"><i style="background:'+h+'"></i>'+h+'<span>'+z.roles[j]+'</span></button>').join('')+'</div><button class="btn primary" data-work="'+n+'">使用开发提示词　→</button></div></div>'+
 '<div class="line sectionCap"><h2>代表游戏</h2><button data-subset="'+n+'">查看全部 12 张图 ↗</button></div>'+((anyChoice()||$('search').value.trim())&&gs.some(a=>hits.has(a.id))?'<p class="matchnote">标红的编号符合当前筛选条件 · 点击查看</p>':'')+'<div class="cases">'+gs.map(a=>{
 const on=anyChoice()||$('search').value.trim(),matches=on?hits.get(a.id)||[]:[],c=matches[0]||(g.id===a.id?z.cover:a.id+'A');
 return '<div class="case '+(matches.length?'found':'')+'"><button data-peek="'+c+'"><span class="cover"><img alt="'+a.name+'" src="'+thumb(c)+'"></span><b>'+a.name+'</b></button><div class="sub">'+[a.topic,a.extra,atmos[z.i-1],z.mode].filter(Boolean).join(' · ')+'</div><div class="caseTabs">'+a.shots.map(s=>'<button class="'+(matches.includes(s.code)?'matched ':'')+(pick(s.code).like?'liked':'')+'" data-peek="'+s.code+'" title="'+s.label+'">'+s.code+(pick(s.code).like?' ♥':'')+'</button>').join('')+'</div></div>';
 }).join('')+'</div><div class="line sectionCap"><h2>美术设定拆解</h2><span class="sub">8 个维度</span></div><div class="dims">'+z.dims.map((d,i)=>'<div><h3><span>'+pad(i+1)+'</span>'+labels[i]+'</h3><p>'+d+'</p></div>').join('')+'</div>'+
 '<div class="advice"><div><h3>容易踩的坑</h3><p>'+z.avoid+'。</p></div><div><h3>画面验收</h3><p>'+z.test+'</p></div></div><div class="starter"><h3>原创玩法示例</h3><p>'+z.seed+'</p></div><div class="line jumpBar"><button class="btn dark" data-work="'+n+'">使用开发提示词　→</button><button data-style="'+next+'">下一种 · '+styles[next-1].title+' →</button></div>';
}
function go(path){
 if(!$('atlas').hidden)atlasY=scrollY;
 if(path==='work')path='work/'+ws;
 if(location.hash.slice(1)===path)route();else location.hash=path;
}
function route(){
 let [path,num,option]=location.hash.slice(1).split('/'),n=Number(num);
 if(!Number.isInteger(n)||n<1||n>styles.length)n=1;
 if(!['saved','style','games','work'].includes(path))path='atlas';
 let at=({saved:'gamepage',games:'gamepage',style:'single'})[path]||path;
 for(let d of document.querySelectorAll('dialog[open]'))d.close();
 for(let id of ['atlas','gamepage','single','work'])$(id).hidden=id!==at;
 document.querySelectorAll('header button[data-go]').forEach(b=>b.classList.toggle('active',b.dataset.go===(path==='style'?'atlas':path)));
 io.disconnect();
 if(at==='atlas'){renderHero();renderAtlas()}
 else if(at==='gamepage'){
   mode(path==='saved');
   if(num&&path==='games'){group=styles[n-1].title;$('all').checked=option==='all';render()}
 }else if(at==='single')renderStyle(n);
 else{ws=num?n:ws;workshop()}
 document.title=({atlas:'游戏美术图鉴',style:styles[n-1].title,games:'游戏索引',saved:'我的收藏',work:'提示词工坊'})[path]+' · 绘境';
 if(lastView!=='work'||at!=='work')window.scrollTo(0,at==='atlas'&&lastView==='single'?atlasY:0);
 lastView=at;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.go)go(d.go);
 if(d.style)go('style/'+d.style);
 if(d.work){phase=-1;go('work/'+d.work)}
 if(d.subset)go('games/'+d.subset+'/all');
 if(d.peek)show(d.peek,sequenceOf(styles[gameOf(d.peek).sid-1]));
 if(d.dir){slide=(slide+Number(d.dir)+featured.length)%featured.length;renderHero()}
 if(d.fold)$('toggleFilter').click();if(d.facet!==undefined){const i=+d.facet,j=+d.value,val=options[i][j];if(active[i].has(val))active[i].delete(val);else active[i].add(val);renderAtlas()}
 if(d.clean||d.reset){active.forEach(a=>a.clear());if(d.clean)renderAtlas()}
 if(d.family||d.reset){filter=d.family||'全部';if(d.reset){$('search').value='';recent=false}renderAtlas()}
 if(d.color)clipboard(d.color,'已复制 '+d.color);
});
window.addEventListener('hashchange',route);
$('guide').querySelector('h3:nth-of-type(5)').insertAdjacentHTML('beforebegin','<h3>把风格用到游戏里</h3><p>从风格页进入提示词工坊，选择「从零开发」或「改造已有游戏」。可以直接复制整套指令，或填写项目条件后单独复制一个阶段。把希望保留的细节写进项目资料，收藏和笔记不会自动加入提示词。项目资料留在本机，可随时清空。开发指令未做生成效果实测。</p>');
counts();route();
