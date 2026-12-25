const projects=[...document.querySelectorAll('.project')];
const visibleProjects=projects;let activeProject=null,lastTrigger=null;
const dialog=document.getElementById('story-dialog');
const art=document.getElementById('story-art'),video=document.getElementById('story-video');
const artButton=document.getElementById('show-art'),videoButton=document.getElementById('show-video');
function showArt(){video.pause();video.hidden=true;art.hidden=false;artButton.setAttribute('aria-pressed','true');videoButton.setAttribute('aria-pressed','false');}
function renderStory(project){
  activeProject=project;showArt();const {slug,title,category,description}=project.dataset;
  art.src=`assets/${slug}-art.jpg`;art.alt=project.querySelector('img').alt;
  video.src=`assets/${slug}.mp4`;video.poster=`assets/${slug}.jpg`;video.load();
  document.getElementById('story-title').textContent=title;
  document.getElementById('story-category').textContent=`${category.toUpperCase()} / VISUAL STORY`;
  document.getElementById('story-description').textContent=description;
  document.querySelector('#story-dialog .button').href=project.dataset.instagramUrl;
  document.querySelector('#story-dialog .button').textContent='Watch the complete reel on Instagram ↗';
}
projects.forEach(project=>project.addEventListener('click',()=>{lastTrigger=project;renderStory(project);dialog.showModal();document.getElementById('close-dialog').focus();}));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();lastTrigger?.focus();});
artButton.addEventListener('click',showArt);
videoButton.addEventListener('click',()=>{art.hidden=true;video.hidden=false;videoButton.setAttribute('aria-pressed','true');artButton.setAttribute('aria-pressed','false');video.play().catch(()=>{});});
function stepStory(direction){const index=visibleProjects.indexOf(activeProject);renderStory(visibleProjects[(index+direction+visibleProjects.length)%visibleProjects.length]);}
document.getElementById('next-story').addEventListener('click',()=>stepStory(1));
document.getElementById('prev-story').addEventListener('click',()=>stepStory(-1));
dialog.addEventListener('keydown',event=>{if(event.target===video)return;if(event.key==='ArrowRight'){event.preventDefault();stepStory(1);}if(event.key==='ArrowLeft'){event.preventDefault();stepStory(-1);}});

// Load external players only when a visitor chooses a video.
document.querySelectorAll('.load-video').forEach(button => {
  button.addEventListener('click', () => {
    const { instagramId, videoId, videoTitle } = button.dataset;
    const frame = document.createElement('iframe');
    frame.src = instagramId
      ? `https://www.instagram.com/reel/${encodeURIComponent(instagramId)}/embed/`
      : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&rel=0`;
    frame.title = videoTitle;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    button.replaceWith(frame);
    frame.focus();
  });
});

// Keep visible figures tied to the same dated evidence used by the other sites.
(async () => {
  try {
    const response = await fetch('metrics.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const metrics = await response.json();
    const date = value => new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
    const period = (id, value, label) => {
      if (!Number.isFinite(value) && typeof value !== 'string') return;
      const target = document.getElementById(id);
      const detail = document.createElement('small');
      detail.textContent = label;
      target.replaceChildren(document.createTextNode(value.toLocaleString('en-GB')), detail);
    };
    document.getElementById('metrics-checked').textContent = `Sources checked ${date(metrics.checked_at)}`;
    period('instagram-period', metrics.instagram.views, `${metrics.instagram.period_start && metrics.instagram.period_end ? `${date(metrics.instagram.period_start)} to ${date(metrics.instagram.period_end)}` : 'Last 30 days'}, checked ${date(metrics.instagram.checked_at)}`);
    period('youtube-period', metrics.youtube.displayed_views ?? metrics.youtube.views, `${date(metrics.youtube.period_start)} to ${date(metrics.youtube.period_end)}`);
    document.getElementById('current-audiences').textContent = `${metrics.instagram.total_followers.toLocaleString('en-GB')} Instagram followers, checked ${date(metrics.instagram.followers_checked_at || metrics.instagram.checked_at)}. ${metrics.youtube.total_subscribers.toLocaleString('en-GB')} YouTube subscribers, checked ${date(metrics.youtube.subscribers_checked_at || metrics.youtube.checked_at)}.`;
    const selected = ['connection', 'solitude'].map(slug => metrics.instagram_reels.find(reel => reel.slug === slug)).filter(Boolean);
    document.getElementById('instagram-lifetime').textContent = 'My selected Instagram reels: ' + selected.map(reel => `${reel.slug[0].toUpperCase() + reel.slug.slice(1)} has ${reel.displayed_views} lifetime views, checked ${date(reel.checked_at)}`).join('. ') + '.';
  } catch {
    // The dated HTML snapshot stays readable when the evidence file is unavailable.
  }
})();

;(()=>{
 const select=s=>document.querySelector(s);
 const zone=select('.cine-stage3d'),scene=select('.cine-shell');
 const tiles=[...zone.querySelectorAll('button')],open=select('.cine-play');
 const films=['Rebirth','Solitude','Connection'];
 const colors=[['#354d70','#bfdcff'],['#825942','#ffcf9b'],['#714355','#ffcfce']];
 let current=1,swipe=null,skip=false;
 function change(idx){
  current=(idx+3)%3;
  scene.style.setProperty('--haze',colors[current][0]);scene.style.setProperty('--tint',colors[current][1]);
  tiles.forEach((item,i)=>{
    let offset=(i-current+4)%3-1;
    item.dataset.offset=offset;
    item.setAttribute('aria-label',(offset?'Select ':'Open ')+films[i]);
  });
  select('.cine-current span').textContent='0'+(current+1)+' / 03';
  select('.cine-current strong').textContent=select('.cine-play span').textContent=films[current];
 }
 function show(trigger){
   const film=projects.find(p=>p.dataset.slug===films[current].toLowerCase());
   if(!film)return;
   lastTrigger=trigger;renderStory(film);dialog.showModal();select('#close-dialog').focus();
 }
 tiles.forEach((tile,i)=>tile.onclick=()=>{if(!skip){if(i===current)show(tile);else change(i)}});
 open.onclick=()=>show(open);
 select('.cine-next').onclick=()=>change(current+1);
 select('.cine-prev').onclick=()=>change(current-1);
 zone.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();change(current+(e.key==='ArrowRight'?1:-1))}};
 zone.onpointerdown=e=>{swipe=e.clientX;skip=false};
 zone.onpointerup=e=>{if(swipe!==null&&Math.abs(e.clientX-swipe)>30){skip=true;change(current+(e.clientX<swipe?1:-1));setTimeout(()=>{skip=false},250)}swipe=null};
 zone.onpointercancel=()=>{swipe=null};
 change(1)
})();
