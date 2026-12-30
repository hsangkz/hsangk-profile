// Christmas snow overlay for hsangk.xyz — prepared 2026-12-24, not deployed.
// Shows only 24–26 Dec (visitor's local time), then removes itself,
// so no revert deploy is needed after Christmas.
(function () {
  var now = new Date();
  var inSeason = now.getMonth() === 11 && now.getDate() >= 24 && now.getDate() <= 26;
  if (!inSeason) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");

  var W, H, flakes;
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  function makeFlakes() {
    var count = Math.min(110, Math.floor((W * H) / 14000));
    flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 2.4,
        speed: 0.35 + Math.random() * 0.9,
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.004 + Math.random() * 0.01,
        alpha: 0.35 + Math.random() * 0.6,
        blue: Math.random() < 0.25 // a few pale-blue flakes, matching the avatar
      });
    }
  }
  resize();
  makeFlakes();
  window.addEventListener("resize", function () { resize(); makeFlakes(); });

  var running = true;
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    if (running) requestAnimationFrame(tick);
  });

  function tick() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed;
      f.drift += f.driftSpeed;
      f.x += Math.sin(f.drift) * 0.4;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      if (f.x > W + 4) f.x = -4;
      if (f.x < -4) f.x = W + 4;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.blue
        ? "rgba(165,205,255," + f.alpha + ")"
        : "rgba(255,255,255," + f.alpha + ")";
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
