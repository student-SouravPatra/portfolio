// Parametric tubes sampled in an orthonormal frame along each curve.
(() => {
  const canvas = document.querySelector('canvas');
  const figure = canvas.closest('figure');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  figure.querySelector('.controls').hidden = false;
  const {sin, cos, PI} = Math;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const shapes = [
    ['Trefoil knot', .78, t => [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.1*sin(3*t)]],
    ['Infinity loop', .82, t => [2.94*cos(t), 1.38*sin(2*t), 1.15*sin(t)]],
    ['Torus wave', .86, t => [2.5*cos(t), 1.8*sin(t), 1.16*sin(3*t)]]
  ];
  const unit = v => v.map(c => c / Math.hypot(...v));
  const cross = ([x,y,z],[i,j,k]) => [y*k-z*j,z*i-x*k,x*j-y*i];
  let index = 2, points = [], tilt = 0, turn = 0, phase = 0;
  let running = !motion.matches, visible = false, frame, last = 0;
  let ink, paper;
  function palette() {
    const style = getComputedStyle(document.documentElement);
    paper = style.getPropertyValue('--paper').trim();
    const dark = document.documentElement.classList.contains('dark');
    ink = ctx.createLinearGradient(canvas.width*.1, canvas.height*.8, canvas.width*.9, canvas.height*.2);
    ink.addColorStop(0, dark ? '#1de6d4' : '#0083b9');
    ink.addColorStop(.38, dark ? '#50abff' : '#1648ef');
    ink.addColorStop(.72, dark ? '#a786ff' : '#6425ef');
    ink.addColorStop(1, dark ? '#ef98ff' : '#b225db');
  }

  function build() {
    const [name, radius, curve] = shapes[index];
    document.querySelector('#shape').textContent = 'Background shape: ' + name;
    points = [];
    const rows = index === 0 ? 356 : 280;
    for (let i=0; i<rows; i++) {
      const t = 2*PI*i/rows;
      const p = curve(t), end = curve(t+.001);
      const tangent = unit(end.map((v,k) => v-p[k]));
      const u = unit(cross(tangent,[0,0,1])), v = cross(tangent,u);
      for (let j=0; j<70; j++) {
        const a = 2*PI*j/70;
        const normal = u.map((n,k) => n*cos(a)+v[k]*sin(a));
        const [x,y,z] = p.map((val,k) => val+radius*normal[k]);
        points.push({x,y,z,n:normal,px:0,py:0,depth:0});
      }
    }
  }

  // Bucket the points by depth so the front of the knot occludes the back.
  const layers = Array.from({length:72}, () => []);
  function draw() {
    const w = canvas.width, h = canvas.height;
    if (!ink || !w || !h) return;
    ctx.clearRect(0,0,w,h);
    const a = tilt + .34 + .28*sin(phase), b = turn - .1 + .34*sin(phase*.78);
    const c = -.29 + .14*sin(phase*.57);
    const cs=cos(a), sn=sin(a), cb=cos(b), sb=sin(b), cc=cos(c), sc=sin(c);
    let left=Infinity, top=Infinity, right=-Infinity, bottom=-Infinity;
    for (const row of layers) row.length = 0;
    for (const p of points) {
      const {x,y,z,n} = p;
      const vy = cs*y-sn*z, vz=sn*y+cs*z, vx=cb*x+sb*vz;
      const depth = cb*vz-sb*x;
      const nz = cb*(sn*n[1]+cs*n[2])-sb*n[0];
      if (nz < -.02) continue;
      p.px = cc*vx-sc*vy;
      p.py = sc*vx+cc*vy;
      p.depth = depth;
      left=Math.min(left,p.px); right=Math.max(right,p.px);
      top=Math.min(top,p.py); bottom=Math.max(bottom,p.py);

      layers[Math.floor((depth+5)*7)].push(p);
    }
    // Keep the outer silhouette visible around the stationary portrait.
    const sx = .975*w/(right-left), sy = .96*h/(bottom-top);
    const ox = (w-sx*(left+right))/2, oy = (h-sy*(top+bottom))/2;
    const dot = Math.max(.6, Math.sqrt(sx*sy)*.023);
    // Group the fills by depth to keep draw calls inexpensive.
    for (const layer of layers) {
      if (!layer.length) continue;
      ctx.beginPath();
      for (const p of layer) {
        const r = dot*(1.05 + .09*p.depth);
        const x = ox+p.px*sx, y=oy+p.py*sy;
        ctx.moveTo(x+r,y);
        ctx.arc(x,y,r,0,PI*2);
      }
      ctx.lineWidth = dot*2.1;
      ctx.strokeStyle = paper;
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.fill();
    }
  }

  function tick(now) {
    if (now-last > 40) {
      phase += Math.min(70,now-last)*.00054;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  const toggle = document.querySelector('#animate');
  function play(value) {
    running = value;
    toggle.setAttribute('aria-label', running ? 'Pause rotation' : 'Play rotation');
    toggle.querySelector('use').setAttribute('href', running ? '#pause' : '#play');
    cancelAnimationFrame(frame);
    if (running && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function change(delta) {
    index = (index + delta + shapes.length) % shapes.length;
    tilt = turn = phase = 0;
    build();
    draw();
  }
  document.querySelector('#next').onclick = () => change(1);
  document.querySelector('#prev').onclick = () => change(-1);
  toggle.onclick = () => play(!running);
  motion.onchange = () => play(!motion.matches);
  document.addEventListener('visibilitychange', () => play(running));
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    const x=e.clientX, y=e.clientY, a=tilt, b=turn;
    canvas.onpointermove = event => {
      turn = b + (event.clientX-x)*.009;
      tilt = a - (event.clientY-y)*.009;
      draw();
    };
  };
  canvas.onlostpointercapture = () => { canvas.onpointermove = null; };
  build();
  window.addEventListener('portfolio-theme', () => {
    palette();
    draw();
  });
  new ResizeObserver(([{contentRect}]) => {
    const ratio = Math.min(2.5, Math.max(1.5,devicePixelRatio));
    canvas.width = contentRect.width*ratio;
    canvas.height = contentRect.height*ratio;
    palette();
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play(running);
  }).observe(figure);
})();
