// Main video feed plugin
const VideoFeedPlugin = (() => {
  let container, supabase;
  function init(config){
    container = document.querySelector(config.container);
    supabase = supabaseJs.createClient(config.supabaseUrl, config.supabaseKey);
    loadFeed();
  }
  async function loadFeed(){
    const { data: posts } = await supabase.from('posts').select('*').order('date',{ascending:false}).limit(20);
    posts.forEach(p => {
      const card = document.createElement('div');
      card.className = "video-card";
      card.innerHTML = `
        <video src="${p.videoUrl}" playsinline muted loop></video>
        <div class="overlay">${p.title}</div>
        <div class="actions">
          <button onclick="alert('Liked!')">❤️</button>
          <button onclick="alert('Comment')">💬</button>
          <button onclick="alert('Share')">🔗</button>
        </div>`;
      container.appendChild(card);
    });
    setupScroll();
  }
  function setupScroll(){
    let current=0;
    const cards=document.querySelectorAll('.video-card');
    function showCard(index){
      cards.forEach((c,i)=>c.style.display=i===index?'block':'none');
      cards[index].querySelector('video').play();
    }
    showCard(current);
    window.addEventListener('keydown',(e)=>{
      cards[current].querySelector('video').pause();
      if(e.key==='ArrowDown') current=Math.min(current+1,cards.length-1);
      if(e.key==='ArrowUp') current=Math.max(current-1,0);
      showCard(current);
    });
  }
  return { init };
})();
