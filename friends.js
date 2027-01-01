(function () {
  "use strict";
  var d = document, root = d.documentElement;
  function lite() { root.classList.add("gk-lite"); }
  var nav = navigator, mm = window.matchMedia;
  if (!window.IntersectionObserver || (nav.connection && nav.connection.saveData) ||
      (mm && mm("(prefers-reduced-motion: reduce)").matches)) lite();

  var boys = d.getElementById("boys-characters-group"),
      girls = d.getElementById("girls-characters-group"),
      header = d.querySelector("header");
  if (!boys || !girls || !header) return;

  var css = d.createElement("style");
  css.textContent =
    "#gkf{position:relative;z-index:20;max-width:80rem;width:calc(100% - 24px);margin:16px auto 0;border:4px solid #1E293B;border-radius:28px;box-shadow:0 6px 0 #1E293B;overflow:hidden;" +
    "background:linear-gradient(#0EA5E9 0,#BAE6FD 78%,#475569 78%,#475569 100%)}" +
    "#gkf:after{content:'';position:absolute;left:0;right:0;bottom:10%;border-top:4px dashed #FDE047;pointer-events:none}" +
    "body.theme-girls #gkf{background:linear-gradient(#C084FC 0,#FBCFE8 78%,#86EFAC 78%,#4ADE80 100%)}" +
    "body.theme-girls #gkf:after{display:none}" +
    "#gkf>div:not(.hidden){display:flex;align-items:flex-end;overflow-x:auto;height:auto;padding:16px 8px 10px;position:relative;z-index:1}" +
    "#gkf .interactive-char{position:relative!important;top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;flex:0 0 auto;width:104px!important;height:128px!important;margin:0 6px;border-radius:20px}" +
    "#gkf .interactive-char:first-child{margin-inline-start:auto}#gkf .interactive-char:last-child{margin-inline-end:auto}" +
    "#gkf .interactive-char svg{width:100%;height:100%}" +
    "#gkf .interactive-char:focus{outline:4px solid #FDE047}" +
    "@media(min-width:768px){#gkf .interactive-char{width:144px!important;height:176px!important}}" +
    ".gkf-go svg{animation:gkfDrive .9s ease-in-out}@keyframes gkfDrive{30%{transform:translateX(-30%) rotate(-4deg)}65%{transform:translateX(30%) rotate(3deg)}}" +
    ".gkf-fx{position:absolute;left:50%;top:40%;pointer-events:none;font-size:22px;animation:gkfFx .7s ease-out forwards}@keyframes gkfFx{to{transform:translate(var(--x),var(--y)) scale(1.4);opacity:0}}" +
    ".gk-watching #gkf *,#gkf.gkf-off *{animation-play-state:paused!important}";
  d.head.appendChild(css);

  var K = 'stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"';
  function svg(inner) { return '<svg viewBox="0 0 100 120" ' + K + ">" + inner + "</svg>"; }
  function face(y) {
    return '<g fill="#1E293B" stroke="none"><circle cx="42" cy="' + y + '" r="3.5"/><circle cx="58" cy="' + y + '" r="3.5"/></g>' +
      '<path fill="none" d="M42 ' + (y + 10) + 'q8 8 16 0"/>';
  }
  function car(c) {
    return svg('<path fill="' + c + '" d="M6 98V80q2-8 14-9l12-20q3-5 10-5h22q7 0 11 6l10 19q11 2 11 12v15z"/>' +
      '<path fill="#E0F2FE" d="M34 70l9-15h9v15zM59 55h5l10 15H59z"/><circle cx="50" cy="86" r="8" fill="#FDE047"/>' +
      '<g fill="#334155"><circle cx="27" cy="100" r="13"/><circle cx="74" cy="100" r="13"/></g>' +
      '<g fill="#E2E8F0"><circle cx="27" cy="100" r="4"/><circle cx="74" cy="100" r="4"/></g>');
  }
  var boy = svg('<path fill="#2563EB" d="M28 110l6-40h32l6 40z"/><circle cx="50" cy="48" r="25" fill="#FDBA74"/>' +
    '<path fill="#DC2626" d="M25 42q3-26 27-25 22 1 23 22l14 4H25z"/>' + face(52));
  var girl = svg('<path fill="#7C2D12" d="M20 80q-6-66 30-66t30 66z"/><path fill="#EC4899" d="M22 112l18-44h20l18 44z"/>' +
    '<circle cx="50" cy="46" r="23" fill="#FDBA74"/><path fill="#7C2D12" d="M27 40q8-24 45-6l1 8q-28 2-32-12-3 10-14 10z"/>' + face(48) +
    '<path fill="#FDE047" d="M66 20l-10-8v16zm0 0l10-8v16z"/>');
  var kitten = svg('<path fill="#FB923C" d="M22 60l2-34 18 14h16l18-14 2 34q0 22-28 22t-28-22z"/>' +
    '<path fill="#FDBA74" d="M32 112q0-34 18-34t18 34z"/>' + face(56) +
    '<path fill="none" d="M12 58l18 4M12 70l18-2M88 58l-18 4M88 70l-18-2"/>');
  var castle = svg('<path fill="#F9A8D4" d="M10 112V52h22v20h8V36h20v36h8V52h22v60z"/>' +
    '<path fill="#A855F7" d="M7 52l14-24 14 24zM37 36l13-28 13 28zM65 52l14-24 14 24z"/>' +
    '<path fill="#7C3AED" d="M40 112V96q10-18 20 0v16z"/>');

  function add(group, art, name, msg, isCar) {
    var el = d.createElement("div");
    el.className = "interactive-char float-char-" + (group.children.length % 4 + 1);
    el.title = name;
    el.innerHTML = art;
    el.onclick = function () {
      if (window.popCharacter) window.popCharacter(el, msg);
      if (isCar) { el.classList.remove("gkf-go"); void el.offsetWidth; el.classList.add("gkf-go"); }
    };
    group.appendChild(el);
  }
  add(boys, car("#DC2626"), "سيارة البرق", "🏎️ فروم فروم!", true);
  add(boys, boy, "سامي", "🧢 سامي جاهز للمغامرة!");
  add(boys, car("#2563EB"), "السيارة الزرقاء", "🚗 بيب بيب!", true);
  add(girls, girl, "ليلى", "🎀 ليلى تقول أهلاً!");
  add(girls, kitten, "القطة مشمش", "🐱 ميااو!");
  add(girls, castle, "القصر", "🏰 أهلاً بك في القصر!");

  var stage = d.createElement("div");
  stage.id = "gkf";
  stage.appendChild(boys);
  stage.appendChild(girls);
  header.parentNode.insertBefore(stage, header.nextSibling);

  [].forEach.call(stage.querySelectorAll(".interactive-char"), function (el) {
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", el.title);
    el.addEventListener("keydown", function (e) {
      if (e.keyCode === 13 || e.keyCode === 32) { e.preventDefault(); el.click(); }
    });
    el.addEventListener("click", function () {
      if (root.classList.contains("gk-lite")) return;
      var icon = d.body.classList.contains("theme-girls") ? "💖" : "⭐";
      for (var i = 0; i < 6; i++) (function (s, a) {
        s.className = "gkf-fx";
        s.textContent = icon;
        s.style.setProperty("--x", Math.cos(a) * 70 + "px");
        s.style.setProperty("--y", Math.sin(a) * 70 + "px");
        el.appendChild(s);
        setTimeout(function () { el.removeChild(s); }, 750);
      })(d.createElement("span"), i * 1.047);
    });
  });

  if (window.IntersectionObserver) new IntersectionObserver(function (e) {
    stage.classList.toggle("gkf-off", !e[e.length - 1].isIntersecting);
  }).observe(stage);

  // Slow device that wasn't caught above: measure one second of frames
  setTimeout(function () {
    if (d.hidden || !window.requestAnimationFrame) return;
    var n = 0, start = Date.now();
    (function tick() {
      n++;
      if (Date.now() - start < 1000) requestAnimationFrame(tick);
      else if (!d.hidden && n < 30) lite();
    })();
  }, 2500);
})();
