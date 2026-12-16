/* Robova strani: animirana vezja, tok in iskrenje (samo na širokih zaslonih, kjer je ob vsebini prazen prostor) */
(function(){
  var MAXW=1280, MIN=70, G=20;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  function rgbOf(c){var e=document.createElement('i');e.style.color=c;document.body.appendChild(e);var v=getComputedStyle(e).color;e.remove();var m=v.match(/\d+(\.\d+)?/g)||[224,24,45];return [+m[0],+m[1],+m[2]];}
  var A=rgbOf(getComputedStyle(document.body).getPropertyValue('--acc').trim()||'#e0182d');
  function col(a){return 'rgba('+A[0]+','+A[1]+','+A[2]+','+a+')';}
  function rnd(a,b){return a+Math.random()*(b-a);}
  function ri(a,b){return Math.floor(rnd(a,b+1));}
  function snap(v){return Math.round(v/G)*G;}
  function pick(a){return a[Math.floor(Math.random()*a.length)];}
  var HEX='0123456789ABCDEF';
  function hex(n){var s='';while(n--)s+=HEX[ri(0,15)];return s;}
  var WORDS=['NET//LINK','SYS.OVR','V0LT 12.6','PWR ▲','SIG_OK','LJ-26','CH.07','BUS 4A','ICE: OFF','REBOOT_'];

  function Side(right){
    var cv=document.createElement('canvas');
    cv.className='cy-side '+(right?'r':'l');cv.setAttribute('aria-hidden','true');
    document.body.appendChild(cv);
    this.cv=cv;this.ctx=cv.getContext('2d');this.right=right;
    this.layer=document.createElement('canvas');
    this.reset();
  }
  Side.prototype.reset=function(){this.pulses=[];this.flashes=[];this.sparks=[];this.bolts=[];this.tags=[];this.surge=0;this.glitch=0;};

  /* poti vezja: od zunanjega roba proti vodilu ob vsebini (v "notranjih" koordinatah, desna stran se zrcali) */
  Side.prototype.build=function(w,h,dpr){
    this.w=w;this.h=h;this.dpr=dpr;
    this.cv.width=w*dpr;this.cv.height=h*dpr;this.cv.style.width=w+'px';this.cv.style.height=h+'px';
    this.layer.width=w*dpr;this.layer.height=h*dpr;
    var right=this.right, X=function(x){return right?w-x:x;};
    var busX=w-ri(12,18), bus2=busX-8, t=[];
    t.push({p:[[busX,-20],[busX,h+20]],bus:1});
    var n=Math.max(8,Math.round(h/40));
    for(var i=0;i<n;i++){
      var x=snap(rnd(-40,w*.25)), y=snap(rnd(10,h-10)), pts=[[x,y]], dir=0, k=0, toBus=Math.random()<.7;
      var lim=toBus?busX:rnd(w*.45,busX-30);
      while(x<lim-1&&k++<9){
        var len=dir===0?snap(rnd(20,w*.32)):snap(rnd(20,70));
        len=Math.max(G,Math.min(len,lim-x));
        x+=len;if(dir)y+=dir*len;
        pts.push([x,y]);
        dir=dir===0?(Math.random()<.7?(Math.random()<.5?-1:1):0):0;
      }
      if(pts.length>1)t.push({p:pts,end:toBus&&x>=busX-1});
    }
    t.forEach(function(tr){
      tr.p=tr.p.map(function(q){return [X(q[0]),q[1]];});
      tr.cum=[0];for(var j=1;j<tr.p.length;j++){var dx=tr.p[j][0]-tr.p[j-1][0],dy=tr.p[j][1]-tr.p[j-1][1];tr.cum.push(tr.cum[j-1]+Math.sqrt(dx*dx+dy*dy));}
      tr.len=tr.cum[tr.cum.length-1];
    });
    this.tr=t;this.busX=X(busX);this.bus2=X(bus2);

    /* statična plast */
    var c=this.layer.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
    c.lineJoin='miter';c.lineCap='square';
    c.strokeStyle=col(.1);c.lineWidth=1;c.setLineDash([2,6]);
    c.beginPath();c.moveTo(this.bus2,0);c.lineTo(this.bus2,h);c.stroke();c.setLineDash([]);
    t.forEach(function(tr){
      c.strokeStyle=col(tr.bus?.5:.3);c.lineWidth=tr.bus?2:1.5;
      c.beginPath();tr.p.forEach(function(q,j){j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});c.stroke();
      if(tr.bus)return;
      var a=tr.p[0],b=tr.p[tr.p.length-1];
      c.fillStyle=col(.35);c.fillRect(a[0]-2.5,a[1]-2.5,5,5);
      c.strokeStyle=col(.45);c.lineWidth=1.2;c.beginPath();c.arc(b[0],b[1],tr.end?2.5:3.5,0,7);c.stroke();
    });
    /* čipi */
    var chips=Math.max(1,Math.round(h/520));
    for(var q=0;q<chips;q++){
      var cw=ri(2,3)*G, ch=ri(3,5)*G, cx=snap(rnd(14,Math.max(16,w-cw-40))), cy=snap(rnd(80,h-ch-80));
      c.fillStyle='rgba(7,7,7,.92)';c.fillRect(cx,cy,cw,ch);
      c.strokeStyle=col(.4);c.lineWidth=1.2;c.strokeRect(cx+.5,cy+.5,cw,ch);
      c.strokeStyle=col(.28);c.lineWidth=1;c.beginPath();
      for(var py=cy+7;py<cy+ch-4;py+=7){c.moveTo(cx-5,py);c.lineTo(cx,py);c.moveTo(cx+cw,py);c.lineTo(cx+cw+5,py);}
      c.stroke();
      c.fillStyle=col(.5);c.font='9px ui-monospace,Consolas,monospace';
      c.save();c.translate(cx+cw/2+3,cy+ch/2);c.rotate(-Math.PI/2);c.textAlign='center';c.fillText('BD-'+hex(2),0,0);c.restore();
    }
  };

  function at(tr,d){
    if(d<=0)return tr.p[0];if(d>=tr.len)return tr.p[tr.p.length-1];
    for(var j=1;j<tr.cum.length;j++)if(tr.cum[j]>=d){
      var f=(d-tr.cum[j-1])/(tr.cum[j]-tr.cum[j-1]||1),a=tr.p[j-1],b=tr.p[j];
      return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
    }
  }
  function sub(c,tr,d0,d1){
    d0=Math.max(0,d0);d1=Math.min(tr.len,d1);if(d1<=d0)return false;
    var s=at(tr,d0);c.moveTo(s[0],s[1]);
    for(var j=1;j<tr.cum.length;j++)if(tr.cum[j]>d0&&tr.cum[j]<d1)c.lineTo(tr.p[j][0],tr.p[j][1]);
    var e=at(tr,d1);c.lineTo(e[0],e[1]);return true;
  }
  function jag(p,q,disp,depth,out){
    if(depth===0){out.push(q);return;}
    var m=[(p[0]+q[0])/2+rnd(-disp,disp),(p[1]+q[1])/2+rnd(-disp,disp)];
    jag(p,m,disp/2,depth-1,out);jag(m,q,disp/2,depth-1,out);
  }

  Side.prototype.spawn=function(){
    var tr=pick(this.tr.slice(1));if(!tr)return;
    this.pulses.push({tr:tr,d:0,dir:1,sp:rnd(220,520),tail:rnd(50,130),hot:Math.random()<.18});
  };
  Side.prototype.busPulse=function(y,dir){
    this.pulses.push({tr:this.tr[0],d:y+20,dir:dir,sp:rnd(400,800),tail:rnd(90,200),bus:1});
  };
  Side.prototype.bolt=function(){
    var all=[];this.tr.forEach(function(tr){if(!tr.bus)tr.p.forEach(function(q){all.push(q);});});
    if(all.length<2)return;
    var a=pick(all),b=null,best=1e9;
    for(var i=0;i<14;i++){var c=pick(all),dx=c[0]-a[0],dy=c[1]-a[1],d=Math.sqrt(dx*dx+dy*dy);if(d>50&&d<240&&Math.abs(d-140)<best){best=Math.abs(d-140);b=c;}}
    if(!b)b=[this.busX,a[1]+rnd(-120,120)];
    var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy),main=[a];jag(a,b,L*.28,6,main);
    var k=ri(main.length*.3,main.length*.7),bs=main[k],br=[bs];jag(bs,[bs[0]+rnd(-60,60),bs[1]+rnd(-60,60)],30,4,br);
    this.bolts.push({paths:[main,br],t:0,life:rnd(.22,.38)});
    this.surge=1;
    this.flashes.push({x:a[0],y:a[1],t:0,big:1},{x:b[0],y:b[1],t:0,big:1});
    for(var s=0;s<14;s++)this.sparks.push({x:b[0],y:b[1],vx:rnd(-160,160),vy:rnd(-200,80),t:0,life:rnd(.3,.7)});
  };
  Side.prototype.tag=function(){
    var txt=Math.random()<.5?'0x'+hex(4):pick(WORDS);
    this.tags.push({x:rnd(10,this.w-70),y:snap(rnd(60,this.h-40))-4,txt:txt,t:0,life:rnd(1.2,2.6)});
  };

  Side.prototype.frame=function(dt,energy){
    var c=this.ctx,self=this;
    if(Math.random()<dt*(1.6+energy*6))this.spawn();
    if(Math.random()<dt*(.28+energy*.8))this.bolt();
    if(Math.random()<dt*.5)this.tag();
    if(Math.random()<dt*.35)this.glitch=rnd(.08,.18);

    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);
    c.drawImage(this.layer,0,0);
    if(this.surge>0){c.globalCompositeOperation='lighter';c.globalAlpha=this.surge*.9;c.drawImage(this.layer,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';this.surge=Math.max(0,this.surge-dt*3);}
    c.setTransform(this.dpr,0,0,this.dpr,0,0);
    c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';

    /* tokovni impulzi */
    this.pulses=this.pulses.filter(function(p){
      p.d+=p.sp*dt*p.dir;
      var head=p.d,fw=p.dir>0;
      c.shadowColor=col(1);c.shadowBlur=14;
      for(var s=0;s<3;s++){
        var f=[1,.55,.25][s];c.beginPath();
        var ok=fw?sub(c,p.tr,head-p.tail*f,head):sub(c,p.tr,head,head+p.tail*f);
        if(!ok)break;
        c.strokeStyle=col([.25,.5,.9][s]);c.lineWidth=[1.5,2,2.4][s]*(p.hot?1.4:1);c.stroke();
      }
      if(head>=0&&head<=p.tr.len){var q=at(p.tr,head);c.shadowColor='#fff';c.shadowBlur=10;c.fillStyle='#fff';c.beginPath();c.arc(q[0],q[1],p.hot?2.6:1.8,0,7);c.fill();}
      c.shadowBlur=0;
      var done=fw?head-p.tail>p.tr.len:head+p.tail<0;
      if(!p.bus&&fw&&head>=p.tr.len&&!p.hit){
        p.hit=1;var e=p.tr.p[p.tr.p.length-1];
        self.flashes.push({x:e[0],y:e[1],t:0,big:p.hot});
        if(p.tr.end&&Math.random()<.55)self.busPulse(e[1],Math.random()<.5?1:-1);
        if(p.hot)for(var k=0;k<8;k++)self.sparks.push({x:e[0],y:e[1],vx:rnd(-120,120),vy:rnd(-160,60),t:0,life:rnd(.25,.6)});
      }
      return !done;
    });

    /* bliski na stičiščih */
    this.flashes=this.flashes.filter(function(f){
      f.t+=dt;var k=f.t/(f.big?.5:.35);if(k>=1)return false;
      c.strokeStyle=col(.9*(1-k));c.lineWidth=1.5;c.beginPath();c.arc(f.x,f.y,3+k*(f.big?22:12),0,7);c.stroke();
      c.fillStyle='rgba(255,255,255,'+(1-k)+')';c.fillRect(f.x-2,f.y-2,4,4);
      return true;
    });

    /* strele */
    this.bolts=this.bolts.filter(function(b){
      b.t+=dt;if(b.t>b.life)return false;
      if(Math.random()<.3)return true;
      var a=1-b.t/b.life;
      b.paths.forEach(function(path,i){
        c.beginPath();path.forEach(function(q,j){j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});
        c.shadowColor=col(1);c.shadowBlur=24;c.strokeStyle=col(.8*a);c.lineWidth=i?2:4;c.stroke();
        c.shadowBlur=6;c.shadowColor='#fff';c.strokeStyle='rgba(255,255,255,'+(.95*a)+')';c.lineWidth=i?.8:1.4;c.stroke();
      });
      c.shadowBlur=0;return true;
    });

    /* iskre */
    this.sparks=this.sparks.filter(function(s){
      s.t+=dt;if(s.t>s.life)return false;
      s.vy+=500*dt;var ox=s.x,oy=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;
      var a=1-s.t/s.life;c.strokeStyle=Math.random()<.5?'rgba(255,255,255,'+a+')':col(a);c.lineWidth=1.3;
      c.beginPath();c.moveTo(ox,oy);c.lineTo(s.x,s.y);c.stroke();return true;
    });
    c.globalCompositeOperation='source-over';

    /* napisi, ki utripnejo */
    c.font='10px ui-monospace,Consolas,monospace';c.textBaseline='middle';
    this.tags=this.tags.filter(function(t){
      t.t+=dt;if(t.t>t.life)return false;
      var on=t.t<.25?Math.random()<.5:t.t>t.life-.3?Math.random()<.4:1;
      if(on){c.fillStyle=col(.7);c.fillText(t.txt,t.x,t.y);c.fillStyle=col(.9);c.fillRect(t.x-6,t.y-2,3,3);}
      return true;
    });

    /* glitch: zamaknjene rezine */
    if(this.glitch>0){
      this.glitch-=dt;c.setTransform(1,0,0,1,0,0);
      for(var g=0;g<2;g++){var sy=ri(0,this.cv.height-40),sh=ri(4,26)*this.dpr,dx=ri(-14,14)*this.dpr;
        c.drawImage(this.cv,0,sy,this.cv.width,sh,dx,sy,this.cv.width,sh);
        c.fillStyle=col(.12);c.fillRect(0,sy,this.cv.width,sh);}
    }
  };

  var sides=[new Side(false),new Side(true)], on=false, last=0, energy=0, lastY=scrollY, raf=0;

  function layout(){
    var vw=document.documentElement.clientWidth,vh=window.innerHeight,g=Math.floor((vw-MAXW)/2),dpr=Math.min(2,window.devicePixelRatio||1);
    on=g>=MIN;
    sides.forEach(function(s){s.cv.style.display=on?'block':'none';if(on){s.reset();s.build(g,vh,dpr);}});
    if(on&&reduce)sides.forEach(function(s){s.ctx.setTransform(1,0,0,1,0,0);s.ctx.clearRect(0,0,s.cv.width,s.cv.height);s.ctx.drawImage(s.layer,0,0);});
    if(on&&!reduce&&!raf){last=performance.now();raf=requestAnimationFrame(loop);}
  }
  function loop(now){
    raf=0;if(!on)return;
    var dt=Math.min(.05,(now-last)/1000);last=now;
    energy=Math.max(0,energy-dt*1.5);
    sides.forEach(function(s){s.frame(dt,energy);});
    raf=requestAnimationFrame(loop);
  }
  addEventListener('scroll',function(){var y=scrollY;energy=Math.min(1.5,energy+Math.abs(y-lastY)/600);lastY=y;},{passive:true});
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(layout,150);});
  layout();
})();
