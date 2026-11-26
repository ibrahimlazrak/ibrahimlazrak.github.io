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
    ['About', p.about || p.summary],
    [p.intro ? 'Introduction' : 'What I built', p.intro || p.built],
    ['What I learned', p.learned]
  ].filter(function(t){ return t[1]; });

  box.innerHTML = '<div class="dl"><div id="vid"></div><div>'
    + '<div class="mono k">' + p.tag + '</div><h1 class="dt">' + p.title + '</h1>'
    + '<p class="lead">' + p.summary + '</p><div class="chips">' + chips + '</div>'
    + (demo ? '<p class="demo-wrap">' + demo + '</p>' : '')
    + '<div class="tabs2" role="tablist"></div><div class="tabc" id="tabc"></div></div></div>';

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
  show(0);
  MEDIA.full(document.getElementById('vid'), id);           // video, else image, else a note
})();
