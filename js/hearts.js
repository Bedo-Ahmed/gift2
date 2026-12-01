(function(){
  var box=document.getElementById('hearts');if(!box)return;
  var list=['💖','💗','💕','💜','🩷','💞'];
  function make(){
    var h=document.createElement('span');h.className='heart';
    h.textContent=list[Math.floor(Math.random()*list.length)];
    h.style.left=Math.random()*100+'vw';
    h.style.fontSize=(16+Math.random()*28)+'px';
    var d=7+Math.random()*7;
    h.style.animationDuration=d+'s';
    box.appendChild(h);
    setTimeout(function(){h.remove()},d*1000);
  }
  for(var i=0;i<12;i++)setTimeout(make,i*350);
  setInterval(make,600);
})();