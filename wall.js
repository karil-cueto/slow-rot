/* The opening picture: a clean painted surface that peels as you scroll, showing the
   mold beneath. If the browser can't draw it, a plain painted wall
   stays in its place and nothing else on the page is affected. */
{
  const canvas = document.getElementById('wall');
  const hero = document.querySelector('.hero');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: true });

  const vert = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const frag = `
precision highp float;
uniform vec2 R; uniform float P;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float asp;
// How far the paint has failed at a point: above 0 it has come away.
float gone(vec2 p){
  vec2 c=vec2(asp*(asp>1.?.70:.56),.27);
  vec2 d=(p-c)/vec2(asp>1.?1.25:.75,.85);
  float r=mix(.17,.62,P);
  float big=fbm(p*3.1+7.), fine=fbm(p*15.);
  float f=(r-length(d))*1.5+(big-.5)*1.15+(fine-.5)*.22;
  float guard=smoothstep(.36,.44,p.y)*(asp>1.?1.-smoothstep(asp*.62,asp*.88,p.x):1.); // keeps the title clear
  return f-guard*1.8-smoothstep(.62,.95,p.y)*.9;
}
// One layer of round mold colonies. They widen as the opening gets deeper.
vec3 mold(vec3 col,vec2 p,float size,float deep,float seed){
  vec2 q=p*size, id=floor(q); float wob=(fbm(p*size*3.)-.5)*.42, fuzz=fbm(p*170.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 c=id+vec2(float(x),float(y)); float k=h(c+seed*17.3);
    if(k<.34)continue;
    vec2 at=c+.5+(vec2(h(c+seed),h(c+seed+5.))-.5)*.7;
    float r=(.22+.62*h(c+seed+9.))*deep;
    float d=(length(q-at)+wob)/max(r,.001);
    if(d>1.15)continue;
    float t=h(c+seed+3.);
    vec3 core=t<.4?vec3(.20,.33,.27):t<.62?vec3(.10,.12,.12):t<.84?vec3(.44,.50,.40):vec3(.72,.36,.13);
    vec3 m=mix(core*(.6+.75*fuzz),vec3(.90,.90,.83)*(.72+.42*fuzz),smoothstep(.56,.88,d+(fuzz-.5)*.3));
    m*=1.-.25*smoothstep(.10,.0,abs(d-.42));
    m*=1.+.22*(at.y-q.y+at.x*.0)/-max(r,.1)*.5;
    col=mix(col,m,(1.-smoothstep(.86,1.08,d+(fuzz-.5)*.35))*.95);
  }
  return col;
}
void main(){
  asp=R.x/R.y; vec2 p=gl_FragCoord.xy/R.y;
  float f=gone(p);
  vec2 L=vec2(-.006,.008);
  float up=gone(p+L);
  float grain=fbm(p*70.);
  // paint, in two tones, with a slightly uneven hand-painted line
  float line=smoothstep(-.0012,.0012,p.y-.42-(n(vec2(p.x*9.,1.))-.5)*.003);
  vec3 paint=mix(vec3(.137,.286,.247),vec3(.933,.941,.918),line);
  paint*=.965+.05*grain+.03*fbm(p*3.);
  // brown damp running down from the openings
  float run=0.;
  for(int i=1;i<=9;i++){float k=float(i)*.030;
    run+=smoothstep(.02,.3,gone(p+vec2((n(vec2(p.x*30.,k*9.))-.5)*.008,k)))*(1.-k/.30);}
  float streak=smoothstep(.42,.8,n(vec2(p.x*46.,p.y*1.6))*.65+n(vec2(p.x*120.,p.y*3.))*.35);
  float stain=clamp(run*.24*streak,0.,.8);
  paint=mix(paint,vec3(.42,.27,.13),stain);
  // lifted edge of the paint catches the light
  paint+=smoothstep(-.055,0.,f)*(f<0.?1.:0.)*.10*(1.-.75*line);
  // what is underneath: damp, stained matter with mold growing over it
  float damp=fbm(p*4.+3.), tide=abs(fract(damp*5.)-.5);
  vec3 under=mix(vec3(.30,.17,.10),vec3(.71,.55,.34),smoothstep(.25,.75,damp))*(.74+.42*grain);
  under*=1.-.32*smoothstep(.12,.0,tide);
  float deep=smoothstep(.0,.55,f);
  under=mold(under,p,6.,deep,1.);
  under=mold(under,p+4.7,11.,deep,2.);
  under=mold(under,p+9.1,23.,deep*.9,3.);
  under*=1.-.55*smoothstep(.05,-.03,up)*(f>0.?1.:0.); // shadow cast by the paint
  vec3 col=mix(paint,under,smoothstep(-.004,.004,f));
  gl_FragColor=vec4(col,1.);
}`;

  if (gl) {
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.bindAttribLocation(prog, 0, 'a');
      gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
      const uR = gl.getUniformLocation(prog, 'R'), uP = gl.getUniformLocation(prog, 'P');
      let queued = false, last = '';
      const draw = () => {
        queued = false;
        const w = canvas.clientWidth, hgt = canvas.clientHeight;
        const scale = Math.min(devicePixelRatio || 1, 1.5, 1700 / w);
        const W = Math.round(w * scale), H = Math.round(hgt * scale);
        const room = hero.offsetHeight - hgt;
        const p = still.matches || room < 10 ? 0.5 : Math.min(1, Math.max(0, scrollY / room));
        const key = [W, H, p.toFixed(3)].join();
        if (key === last) return;
        last = key;
        if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
        gl.viewport(0, 0, W, H);
        gl.uniform2f(uR, W, H);
        gl.uniform1f(uP, p);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
      addEventListener('scroll', ask, { passive: true });
      addEventListener('resize', ask);
      canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });
      draw();
    } else canvas.hidden = true;
  }
}
