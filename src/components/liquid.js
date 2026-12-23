export default function liquid(){
  const hero=document.querySelector('.hero'), svg=hero?.querySelector('.hero-ribbons svg');
  if(!svg||!window.Path2D)return;
  const canvas=document.createElement('canvas'), source=document.createElement('canvas');
  const ctx=source.getContext('2d'), gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true});
  if(!ctx||!gl)return;
  const program=gl.createProgram();
  function shader(type,code){
    const s=gl.createShader(type);
    gl.shaderSource(s,code);gl.compileShader(s);gl.attachShader(program,s);gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,'attribute vec2 v;varying vec2 uv;void main(){uv=(v+1.)*.5;gl_Position=vec4(v,0.,1.);}');
  shader(gl.FRAGMENT_SHADER,`precision mediump float;
    varying vec2 uv;
    uniform sampler2D imageTex;
    uniform vec2 mouse;
    uniform float aspect, strength, phase;
    void main(){
      vec2 delta=uv-mouse;
      float d=length(delta*vec2(aspect,1.));
      float influence=1.-smoothstep(.0,.31,d);
      vec2 wave=vec2(.016*cos(26.*d-phase),.044*sin(33.*d-phase));
      gl_FragColor=texture2D(imageTex,uv+influence*strength*(wave-delta*.32));
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return}
  gl.useProgram(program);
  const buffer=gl.createBuffer(),texture=gl.createTexture();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const v=gl.getAttribLocation(program,'v');
  gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const loc=name=>gl.getUniformLocation(program,name);
  const mouse=loc('mouse'),aspect=loc('aspect'),strength=loc('strength'),phase=loc('phase');
  canvas.className='flow-liquid';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');
  svg.parentElement.after(canvas);
  const paths=[...svg.querySelectorAll('path')];
  let frame=0,x=0,y=0,power=0,last=0;
  function stop(){
    cancelAnimationFrame(frame);frame=0;power=0;canvas.hidden=true;svg.style.removeProperty('visibility');
  }
  function render(time){
    const r=hero.getBoundingClientRect();
    if(time-last>120)power*=.9;
    if(power<.015||r.bottom<=0||gl.isContextLost())return stop();
    const scale=Math.min(window.devicePixelRatio,1.4,1800/r.width);
    const w=Math.round(r.width*scale),h=Math.round(r.height*scale);
    if(w!==canvas.width||h!==canvas.height){
      canvas.width=source.width=w;canvas.height=source.height=h;gl.viewport(0,0,w,h);
    }
    ctx.resetTransform();ctx.clearRect(0,0,w,h);
    for(const path of paths){
      const m=path.getScreenCTM(),style=getComputedStyle(path);
      if(!m)continue;
      ctx.setTransform(m.a*scale,m.b*scale,m.c*scale,m.d*scale,(m.e-r.left)*scale,(m.f-r.top)*scale);
      ctx.strokeStyle=style.stroke;ctx.globalAlpha=Number(style.opacity);
      ctx.lineWidth=parseFloat(style.strokeWidth)/(style.vectorEffect==='non-scaling-stroke'?Math.abs(m.a):1);
      ctx.lineCap='round';ctx.stroke(new Path2D(path.getAttribute('d')));
    }
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
    gl.uniform2f(mouse,(x-r.left)/r.width,1-(y-r.top)/r.height);
    gl.uniform1f(aspect,w/h);gl.uniform1f(strength,power);gl.uniform1f(phase,(time%62832)*.004);
    gl.drawArrays(gl.TRIANGLES,0,3);
    canvas.hidden=false;svg.style.visibility='hidden';
    frame=requestAnimationFrame(render);
  }
  function move(e){
    x=e.clientX;y=e.clientY;last=performance.now();power=Math.min(1,power+.085);
    if(!frame)frame=requestAnimationFrame(render);
  }
  hero.addEventListener('pointermove',move);
  canvas.addEventListener('webglcontextlost',stop);
  return ()=>{
    hero.removeEventListener('pointermove',move);stop();canvas.remove();
    gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);
  };
}
