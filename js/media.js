// Shows each project's media. Rule: use assets/videos/<id without hyphens>.mp4 if it exists, otherwise assets/images/<id>.jpg|png|webp.
var MEDIA = (function(){
  var EXTS = ['jpg','png','webp'];
  // file names are the project id without hyphens, all lowercase (behavior-cloning -> behaviorcloning)
  function fname(id){ return id.replace(/-/g,'').toLowerCase(); }

  // Tries the image files one by one; calls done() if none exists.
  function tryImage(host, id, cls, done){
    var i = 0;
    (function next(){
      if (i >= EXTS.length){ if (done) done(); return; }
      var im = new Image();
      im.className = cls; im.alt = '';
      im.onload  = function(){ host.appendChild(im); };
      im.onerror = function(){ i++; next(); };
      im.src = 'assets/images/' + fname(id) + '.' + EXTS[i];
    })();
  }

  // Card thumbnail: the video's cover frame (plays on hover), or the image, or nothing.
  function thumb(a){
    var id = a.dataset.id, v = document.createElement('video');
    v.className = 'thumb'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
    v.src = 'assets/videos/' + fname(id) + '.mp4#t=0.5';          // #t=0.5 makes the browser show the frame at 0.5 s
    v.addEventListener('error', function(){
      v.remove();
      tryImage(a, id, 'thumb', function(){ a.remove(); });  // no video and no image: remove the empty link
    });
    a.appendChild(v);
    a.addEventListener('mouseenter', function(){ if (v.play) v.play().catch(function(){}); });
    a.addEventListener('mouseleave', function(){ v.pause(); v.currentTime = 0.5; });
  }

  // Detail page: full video, or the image, or a note saying which file to add.
  function full(box, id){
    var v = document.createElement('video');
    v.controls = true; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.src = 'assets/videos/' + fname(id) + '.mp4';
    v.addEventListener('error', function(){
      v.remove();
      tryImage(box, id, 'shot', function(){
        var p = document.createElement('p'); p.className = 'note';
        p.innerHTML = 'Add a video at <code>assets/videos/' + fname(id) + '.mp4</code> or an image at <code>assets/images/' + fname(id) + '.jpg</code>.';
        box.appendChild(p);
      });
    });
    box.appendChild(v);
  }

  document.querySelectorAll('a.tl[data-id]').forEach(thumb);
  return { full: full };
})();
