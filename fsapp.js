// A 1:1 copy of the FastStrap settings window, built from the app's own layout and text.
(function () {
  var root = document.getElementById("fsapp");
  if (!root) return;

  var ICON = {
    Graphics: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    Appearance: '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.6 0-.5-.3-.9-.3-1.4 0-.8.7-1.5 1.5-1.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    Behavior: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    Performance: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    Filters: '<rect x="3" y="6" width="18" height="14" rx="1.5"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
    Skies: '<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A3.5 3.5 0 0 1 17 18z"/>',
    Mods: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M17 13v8M13 17h8"/>',
    Profiles: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    Extras: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    Advanced: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>'
  };
  var NAV = [["Graphics", "Appearance", "Behavior"], ["Performance", "Filters", "Skies", "Mods"], ["Profiles", "Extras", "Advanced"]];
  var BETA = { Performance: 1, Filters: 1, Skies: 1, Mods: 1 };
  var RISK = { Skies: 1, Mods: 1 };

  function esc(s) { return s; }
  function sw(on) { return '<button type="button" class="fa-sw' + (on ? " on" : "") + '" aria-pressed="' + !!on + '"><i></i></button>'; }
  function seg(opts, sel) { return '<div class="fa-seg">' + opts.map(function (o, i) { return '<button type="button" class="' + (i === sel ? "on" : "") + '">' + o + '</button>'; }).join("") + '</div>'; }
  function btn(t, accent) { return '<button type="button" class="fa-btn' + (accent ? " acc" : "") + '">' + t + '</button>'; }
  function combo(v, w) { return '<span class="fa-combo" style="min-width:' + (w || 140) + 'px">' + v + '<i></i></span>'; }
  function row(t, d, c) { return '<div class="fa-card fa-row"><div class="fa-rt"><div>' + t + '</div>' + (d ? '<div class="fa-sub">' + d + '</div>' : "") + '</div>' + c + '</div>'; }
  function sec(t) { return '<div class="fa-sec">' + t + '</div>'; }
  function note(t, warn) { return '<div class="fa-card fa-note' + (warn ? " fa-warn" : "") + '">' + t + '</div>'; }
  function fold(t, d, body) { return '<div class="fa-fold"><button type="button" class="fa-card fa-foldh"><div class="fa-rt"><div>' + t + '</div><div class="fa-sub">' + d + '</div></div><i class="fa-chev"></i></button><div class="fa-foldb">' + body + '</div></div>'; }
  function slider(v, label) { return '<div class="fa-slw"><span class="fa-sl"><i style="width:' + v + '%"></i><b style="left:' + v + '%"></b></span><span class="fa-slv">' + label + '</span></div>'; }
  function radio(t, d, on, rec) { return '<button type="button" class="fa-radio' + (on ? " on" : "") + '"><span class="fa-ring"><i></i></span><span><span>' + t + (rec ? '<span class="fa-rec"> · recommended for your PC</span>' : "") + '</span><span class="fa-sub">' + d + '</span></span></button>'; }
  function beta(big) { return '<span class="fa-beta' + (big ? " big" : "") + '">Beta</span>'; }
  function risk(d) { return '<span class="fa-risk" style="width:' + d + 'px;height:' + d + 'px;font-size:' + (d * .7) + 'px" title="Use at Own Risk">!</span>'; }

  var skies = [["", "Roblox default"], ["galaxy", "Galaxy"], ["aurora", "Aurora"], ["sunset-glow", "Sunset Glow"], ["synthwave", "Synthwave"], ["ringed-planet", "Ringed Planet"], ["sakura-dawn", "Sakura Dawn"]];
  var cursors = [["", "Roblox default"], ["soft", "Soft"], ["midnight", "Midnight"], ["glass", "Glass"], ["tri-white", "Clean"], ["tri-black", "Clean Dark"], ["tri-blue", "FastStrap"]];

  var PAGES = {
    Graphics: { sub: "Change how Roblox looks and runs.", body:
      '<div class="fa-card"><div class="fa-h15">Graphics style</div><div class="fa-sub" style="margin:2px 0 8px">Most players only need to pick one of these.</div>' +
        radio("Fast", "More FPS, simpler graphics. Good for laptops and older PCs.") +
        radio("Balanced", "Smooth and still looks good.", true, true) +
        radio("High", "Highest quality Roblox allows. Needs a strong graphics card.") + '</div>' +
      row("Max FPS", "Match it to your monitor if you're not sure.", combo("240", 120)) +
      fold("More options", "Renderer, anti-aliasing, textures, grass, display scaling",
        row("Renderer", "If the game crashes or looks wrong, set this back to Default.", seg(["Default", "D3D11", "Vulkan", "OpenGL"], 0)) +
        row("Anti-aliasing (MSAA)", "Smoother edges at the cost of performance.", seg(["Default", "2x", "4x", "8x"], 0)) +
        row("Texture quality", "Lower quality uses less video memory.", seg(["Default", "Lowest", "Low", "Medium", "High"], 0)) +
        row("Model detail distance", "Lower shows simpler models far away, for more FPS.", seg(["Default", "Low", "Balanced", "High"], 2)) +
        row("Graphics quality level", "Roblox's own 1 to 10 graphics slider. Unchanged leaves your setting alone.", slider(60, "6")) +
        row("Remove grass", "Hides terrain grass.", sw(false)) +
        row("Disable grass animation", "Stops grass swaying.", sw(false)) +
        row("Disable DPI scaling", "Fixes blurry or oversized Roblox on high-DPI screens.", sw(false)) +
        '<div class="fa-sub" style="margin:4px 4px 8px">Roblox only accepts a short list of settings and ignores the rest. Everything here is on that list. Changes apply the next time Roblox starts.</div>') },

    Appearance: { sub: "Make FastStrap look the way you like.", body:
      row("Language", "The language of FastStrap's windows. Switching restarts FastStrap.", combo("English", 150)) +
      row("Accent color", "Used for buttons, switches and highlights.", '<div class="fa-seg fa-acc">' + [["Blue", "#3AA0FF"], ["Purple", "#A66BFF"], ["Green", "#3DD68C"], ["Red", "#FF5D5D"], ["Orange", "#FFA23A"], ["Pink", "#FF6BB5"]].map(function (a, i) { return '<button type="button" data-accent="' + a[1] + '" class="' + (i === 0 ? "on" : "") + '">' + a[0] + '</button>'; }).join("") + '</div>') +
      row("Theme", "Dark, light, or AMOLED (pure black).", '<div class="fa-seg fa-theme">' + ["Dark", "Light", "AMOLED"].map(function (m, i) { return '<button type="button" data-theme="' + m + '" class="' + (i === 0 ? "on" : "") + '">' + m + '</button>'; }).join("") + '</div>') +
      row("Custom background", "Use your own picture behind FastStrap's windows. PNG, JPG, BMP or GIF.", '<div class="fa-inline"><span class="fa-thumb">None</span>' + btn("Choose image…") + '</div>') +
      row("Background fade", "Darkens the picture (lightens it in the light theme) so text stays easy to read.", slider(55, "55%")) +
      row("Recent games on the home screen", "Shows the games you played last, with one-click rejoin. Read from Roblox's own log files on this PC.", sw(true)) +
      row("Clear recent games", "Empties the list. Games you play from now on still show up.", btn("Clear")) },

    Behavior: { sub: "What happens when you press Launch, updates and Discord.", body:
      sec("Launching") +
      row("Close FastStrap after launch", "Exit FastStrap once Roblox has started. When off, the home screen comes back.", sw(false)) +
      row("Update FastStrap automatically", "When you launch Roblox, FastStrap checks for a new version of itself and installs it first. Only takes updates from FastStrap's official GitHub page.", sw(true)) +
      sec("Roblox installation") +
      row("Open Roblox links with FastStrap", "Makes the Play button on roblox.com start the game through FastStrap, so your settings, FastFlags and sky always apply. FastStrap checks this every time it starts, in case Roblox took the links back.", sw(true)) +
      sec("Discord and server location") +
      note("These read Roblox's own log file to see which game you joined. Nothing is added to Roblox.") +
      row("Show what you're playing on Discord", "Shows the game you're in on your Discord profile.", sw(true)) +
      row("Show the game's name and picture", "When off, Discord only shows that you're playing Roblox.", sw(true)) +
      row("Show server location", "After you join a server, a small popup shows roughly where it is (city and country). Looks up the server's address with ipinfo.io.", sw(false)) },

    Performance: { beta: 1, sub: "Small performance boosts from the Windows side.", body:
      note("Use at own risk. These options change how Windows runs Roblox and your other apps.", true) +
      sec("Roblox") +
      row("Roblox priority", "Above normal lets Roblox use the CPU first when other apps compete. High can make other apps, and sometimes sound, stutter.", seg(["Normal", "Above normal", "High"], 1)) +
      row("Stop Windows from throttling Roblox", "Turns off Windows power saving (EcoQoS) for Roblox, so it isn't slowed down. Helps most on laptops.", sw(true)) +
      row("Use the high-performance graphics card", "On laptops with two graphics chips, Roblox uses the faster one. Does nothing on PCs with one.", sw(true)) +
      sec("While playing") +
      row("High performance power plan", "Switches Windows to the High performance plan while Roblox runs and back when it closes. Uses more power. Some laptops don't have this plan.", sw(false)) +
      row("Lower background apps", "Gives your other apps lower CPU priority while Roblox runs, and puts them back when it closes. Windows, Discord and OBS are left alone.", sw(false)) +
      '<div class="fa-sub" style="margin:0 4px 8px">With either of these on, FastStrap stays running in the background until Roblox closes, so it can undo the change.</div>' +
      sec("Windows settings") +
      row("Windows Game Mode", "Windows holds back background work like updates while you play. Changes the Windows setting itself.", sw(true)) +
      row("Turn off Game Bar recording", "Stops Windows' background game capture (Game DVR), which can cost FPS. Win+Alt+R clips won't work while this is on. Changes the Windows setting itself.", sw(false)) },

    Filters: { beta: 1, sub: "Give Roblox a different look, applied from outside the game.", body:
      note("Use at own risk. Filters work from outside Roblox: while Roblox is the window in front, FastStrap changes the colours on your screen.", true) +
      '<div class="fa-card"><div style="margin-bottom:10px">Look</div>' + seg(["Off", "Realistic", "Cinematic", "Vivid", "Warm", "Cold", "Custom"], 1) +
        '<div class="fa-ba"><div><div class="fa-baimg"></div><span class="fa-sub">Before</span></div><div><div class="fa-baimg after"></div><span class="fa-sub">After</span></div></div></div>' +
      row("Contrast", "Deeper shadows and brighter highlights.", slider(60, "10")) +
      row("Warmth", "Warmer (orange) or cooler (blue) colours.", slider(54, "4")) +
      row("Brightness", "Lighter or darker overall.", slider(47, "-3")) +
      row("Vignette", "Darker edges around the Roblox window, like a camera lens.", slider(25, "25")) +
      '<div class="fa-sub" style="margin:0 4px 8px">Colours don\'t change while Windows HDR is on. The dark edge may not show in exclusive fullscreen.</div>' },

    Skies: { beta: 1, sub: "Change the sky you see in Roblox.", body:
      note("Unlike everything else in FastStrap, skies change Roblox's own files. Roblox doesn't officially allow that, so use them at your own risk.", true) +
      '<div class="fa-card"><div class="fa-h15">Pick a sky</div><div class="fa-sub" style="margin:2px 0 12px">Changes the next time Roblox starts. Shows in games that use Roblox\'s classic built-in sky, like plain baseplates and many obbies and hangouts. Games with their own sky keep it.</div><div class="fa-skies">' +
        skies.map(function (s, i) { return '<button type="button" class="fa-sky' + (i === 1 ? " on" : "") + '"><span class="fa-skyimg">' + (s[0] ? '<img src="img/sky-' + s[0] + '.jpg" alt="">' : "") + '</span><span class="fa-skyn">' + s[1] + '</span></button>'; }).join("") +
        '<button type="button" class="fa-sky add"><span class="fa-skyimg"><b>+</b><span>Import sky</span></span></button></div></div>' +
      '<div class="fa-sub" style="margin:0 4px 8px">To add your own sky, click Import sky and pick any 360° picture (the wide 2:1 kind). FastStrap turns it into a sky by itself. Sky packs (.zip) made for other launchers work too.</div>' },

    Mods: { beta: 1, sub: "Change Roblox's death sound, mouse cursor and font.", body:
      note("Mods change Roblox's own files, like skies do. Roblox doesn't officially allow that, so use them at your own risk.", true) +
      '<div class="fa-card"><div>Death sound</div><div class="fa-sub">The sound when your character dies. Pick one of ours or use your own .ogg file.</div><div class="fa-inline" style="margin-top:10px">' + combo("Boom", 200) + btn("Play") + btn("Choose .ogg…") + '</div></div>' +
      '<div class="fa-card"><div>Mouse cursor</div><div class="fa-sub">The cursor you see in Roblox, also used in shift lock. Pick one of ours or use your own picture.</div><div class="fa-curs">' +
        cursors.map(function (c, i) { return '<button type="button" class="fa-cur' + (i === 6 ? " on" : "") + '"><span class="fa-curimg">' + (c[0] ? '<img src="img/cur-' + c[0] + '.png" alt="">' : '<span>Default</span>') + '</span><span class="fa-curn">' + c[1] + '</span></button>'; }).join("") +
        '</div><div class="fa-inline" style="margin-top:4px">' + btn("Choose PNG…") + '</div></div>' +
      '<div class="fa-card"><div>Font</div><div class="fa-sub">Use your own font for Roblox\'s menus and in-game text that uses Roblox\'s built-in fonts.</div><div class="fa-inline" style="margin-top:10px"><span class="fa-sub" style="margin-right:6px">Roblox\'s default font</span>' + btn("Choose font…") + '</div></div>' +
      '<div class="fa-sub" style="margin:0 4px 8px">Changes apply the next time Roblox starts.</div>' },

    Profiles: { sub: "Save setups and switch between them in one click on the home screen.", body:
      row("Save current settings as a profile", "Give it a name, like Competitive or Pretty.", '<div class="fa-inline"><span class="fa-input">Competitive</span>' + btn("Save as profile", true) + '</div>') +
      sec("Your profiles") +
      row("Competitive", "240 FPS · Fast graphics", '<div class="fa-inline">' + btn("Load") + btn("Update") + btn("Delete") + '</div>') +
      row("Pretty", "144 FPS · High graphics · Cinematic filter · Galaxy sky", '<div class="fa-inline">' + btn("Load") + btn("Update") + btn("Delete") + '</div>') },

    Extras: { sub: "Handy extras. Everything here is off until you turn it on.", body:
      sec("While playing") +
      row("AFK Notice", "Plays a sound and shows a pop-up reminding you to move your mouse or press a key before Roblox kicks you for being idle (about 20 minutes).", sw(false)) +
      row("Mute Roblox when tabbed out", "Roblox goes quiet when you switch to another window and the sound comes back when you return. Uses Windows' own volume mixer.", sw(false)) +
      row("Keep PC awake while playing", "Stops Windows from going to sleep or turning off the screen while Roblox is open.", sw(false)) +
      sec("Your games") +
      row("Playtime", "How long you've played each game, this week and in total. Worked out from Roblox's log files on this PC.", btn("Show")) +
      row("Clean up old Roblox logs", "Roblox keeps its log files forever. When FastStrap starts, it deletes the ones older than a week. Your playtime is saved first, so it isn't lost.", sw(false)) },

    Advanced: { sub: "FastFlags and tools for experienced users.", body:
      sec("FastFlags") +
      '<div class="fa-card"><div class="fa-inline" style="justify-content:space-between;margin-bottom:10px"><span class="fa-h15">FastFlag editor</span><span class="fa-sub">3 flags · 1 not on Roblox\'s list</span></div>' +
        '<div class="fa-inline" style="margin-bottom:10px;flex-wrap:wrap;gap:6px">' + btn("Add", true) + btn("Remove selected") + btn("Remove all") + btn("Copy all") + btn("Export") + btn("Import") + '</div>' +
        '<span class="fa-input wide">Search flags</span>' +
        '<div class="fa-flags"><div class="fh"><span>Name</span><span>Value</span></div>' +
          '<div><span>DFIntTaskSchedulerTargetFps <b class="fa-bang" title="Not on Roblox\'s allowed list">!</b></span><span>240</span></div>' +
          '<div><span>FIntDebugForceMSAASamples</span><span>4</span></div>' +
          '<div><span>FFlagHandleAltEnterFullscreenManually</span><span>False</span></div></div>' +
        '<div class="fa-note fa-warn" style="margin-top:10px">Use at own risk. You can add any FastFlag here. Since September 2025 Roblox only uses flags on its allowed list and ignores the rest, so flags marked ! will probably do nothing.</div></div>' +
      fold("Roblox's allowed flags", "The flags Roblox still uses. Anything else is ignored.", '<div class="fa-sub" style="margin:4px 4px 8px">The full list shows here in the app.</div>') +
      sec("Tools") +
      row("FastStrap folder", "Settings and crash logs live here.", btn("Open")) +
      row("Desktop shortcut", "Puts a FastStrap shortcut on your desktop.", btn("Create")) +
      row("Delete downloaded Roblox files", "Removes the installed Roblox. It re-downloads on next launch.", btn("Delete")) +
      row("Reset all settings", "Puts every FastStrap setting back to its default.", btn("Reset")) }
  };

  var nav = NAV.map(function (g) {
    return g.map(function (n) {
      return '<button type="button" class="fa-nav" data-p="' + n + '"><i class="fa-bar"></i><svg viewBox="0 0 24 24">' + ICON[n] + '</svg><span>' + n + '</span>' + (BETA[n] ? beta() : "") + (RISK[n] ? risk(15) : "") + '</button>';
    }).join("");
  }).join('<div class="fa-navsep"></div>');

  root.innerHTML =
    '<div class="fa-title"><img src="favicon.png" alt=""><span>FastStrap Settings</span><div class="fa-caps"><i>&#8212;</i><i>&#9744;</i><i>&#10005;</i></div></div>' +
    '<div class="fa-body"><aside class="fa-side"><div class="fa-search"><span>Find a setting</span><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></div><nav class="fa-navs">' + nav + '</nav></aside>' +
    '<main class="fa-page" tabindex="-1"></main></div>' +
    '<div class="fa-foot"><span class="fa-sub fa-status"></span><div class="fa-inline">' + btn("Close") + btn("Save") + '<button type="button" class="fa-btn acc" style="min-width:120px">Save and launch</button></div></div>';

  var page = root.querySelector(".fa-page");
  var status = root.querySelector(".fa-status");
  function show(name) {
    var p = PAGES[name];
    root.querySelectorAll(".fa-nav").forEach(function (n) { n.classList.toggle("on", n.dataset.p === name); });
    page.innerHTML = '<div class="fa-head"><span class="fa-ptitle">' + name + '</span>' + (p.beta ? beta(true) + risk(20) : "") + '</div><div class="fa-sub fa-psub">' + p.sub + '</div>' + p.body;
    page.scrollTop = 0;
  }
  root.querySelectorAll(".fa-nav").forEach(function (n) { n.addEventListener("click", function () { show(n.dataset.p); }); });

  page.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest(".fa-sw"))) { t.classList.toggle("on"); t.setAttribute("aria-pressed", t.classList.contains("on")); status.textContent = "Unsaved changes"; return; }
    if ((t = e.target.closest(".fa-seg button"))) {
      t.parentNode.querySelectorAll("button").forEach(function (b) { b.classList.remove("on"); }); t.classList.add("on");
      if (t.dataset.accent) root.style.setProperty("--fa-acc", t.dataset.accent);
      if (t.dataset.theme) root.dataset.theme = t.dataset.theme;
      status.textContent = "Unsaved changes"; return;
    }
    if ((t = e.target.closest(".fa-radio"))) { t.parentNode.querySelectorAll(".fa-radio").forEach(function (b) { b.classList.remove("on"); }); t.classList.add("on"); status.textContent = "Unsaved changes"; return; }
    if ((t = e.target.closest(".fa-sky:not(.add),.fa-cur"))) { var c = t.classList[0]; t.parentNode.querySelectorAll("." + c).forEach(function (b) { b.classList.remove("on"); }); t.classList.add("on"); status.textContent = "Unsaved changes"; return; }
    if ((t = e.target.closest(".fa-foldh"))) { t.parentNode.classList.toggle("open"); return; }
  });
  root.querySelector(".fa-foot").addEventListener("click", function (e) {
    if (e.target.closest(".fa-btn")) status.textContent = e.target.textContent === "Close" ? "" : "This is a preview. Download FastStrap to use it for real.";
  });

  // Keep the window at the app's real size and scale it down to fit the page
  var frame = root.parentNode;
  var W = 1040, H = 660;
  function fit() {
    var s = Math.min(0.72, frame.clientWidth / W);
    root.style.transform = "scale(" + s + ")";
    root.style.left = Math.max(0, (frame.clientWidth - W * s) / 2) + "px";
    frame.style.height = (H * s) + "px";
  }
  window.addEventListener("resize", fit);
  fit();
  show("Graphics");
})();
