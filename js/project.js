// Fills project.html from the data in projects.js. The page address is project.html?id=<project-id>.
(function(){
  var id = new URLSearchParams(location.search).get('id'), p = PROJECTS[id], view = 'games';
  try { view = localStorage.getItem('view') || view; } catch(e) {}
  document.body.setAttribute('data-view', view);            // same colors as the view you came from
  document.getElementById('back').href = 'index.html#' + view;
  var box = document.getElementById('d');
  if (!p){ box.textContent = 'Project not found.'; return; }
  document.title = p.title + ' \u2013 Ibrahim Ben Lazrak';

  // "stack" holds the tech list, and sometimes " · <a>Watch demo</a>" after it
  var parts = p.stack.split(' \u00b7 '), demo = parts[1] || '';
  var chips = parts[0].split(',').map(function(t){ return '<span class="chip">' + t.trim() + '</span>'; }).join('');

  // Tabs: only the ones that have text
  var tabs = [
    ['About', p.about],
    [p.intro ? 'Introduction' : 'What I built', p.intro || p.built],
    ['What I learned', p.learned]
  ].filter(function(t){ return t[1]; });

  box.innerHTML = '<div class="dl"><div id="vid"></div><div>'
    + '<div class="mono k">' + p.tag + '</div><h1 class="dt">' + p.title + '</h1>'
    + '<p class="lead">' + p.summary + '</p><div class="chips">' + chips + '</div>'
    + (demo ? '<p class="demo-wrap">' + demo + '</p>' : '')
    + (tabs.length ? '<div class="tabs2" role="tablist"></div><div class="tabc" id="tabc"></div>' : '') + '</div></div>';

  var bar = box.querySelector('.tabs2'), body = document.getElementById('tabc');
  function show(i){
    body.innerHTML = '<p>' + tabs[i][1] + '</p>';
    bar.querySelectorAll('button').forEach(function(b, j){ b.setAttribute('aria-selected', j === i); });
  }
  tabs.forEach(function(t, i){
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = t[0];
    b.addEventListener('click', function(){ show(i); });
    bar.appendChild(b);
  });
  if (tabs.length) show(0);
  var vid = document.getElementById('vid'), dl = box.querySelector('.dl');
  if (p.private){
    // Confidential work: a friendly panel instead of footage
    vid.innerHTML = '<div class="nda" role="note">'
      + '<svg class="nda-ic" viewBox="0 0 24 24" aria-hidden="true"><path class="nda-sh" d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><g class="nda-body"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><circle class="nda-kh" cx="12" cy="15.5" r="1.4"/></g></svg>'
      + '<div class="mono nda-k">Private project</div>'
      + '<h2 class="nda-t">Sorry, can\u2019t show this one</h2>'
      + '<p>I built this ' + p.private + ', so the footage isn\u2019t mine to share. '
      + 'Happy to tell you how it works and what I did on it in an interview, though.</p></div>';
  } else {
    // video, else image, else no media column at all
    MEDIA.full(vid, id, function(){ vid.remove(); dl.classList.add('solo'); });
  }

  // Desktop: start the media at the height of the title, so it sits level with the project name
  var title = box.querySelector('.dt');
  function align(){
    var two = getComputedStyle(dl).gridTemplateColumns.split(' ').length > 1;
    vid.style.marginTop = two ? (title.offsetTop - dl.offsetTop) + 'px' : '';
  }
  align(); window.addEventListener('resize', align);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
})();
