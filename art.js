/* Small SVG sprites drawn on a common grid. Coordinates are in pixel-art units.
   Keep the same head, feet and shoulder anchors when changing Oscar's outfit. */
const Art = (() => {
  const box = (x,y,w,h,fill,rx=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const path = (d,fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (d,color,width=1,dash='') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}"/>`;
  const group = (x,y,content,scale=1,cls='') => `<g class="${cls}" transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const svg = (view,content,cls='')=>`<svg class="${cls}" viewBox="${view}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  const coral='#ff7188', steel='#7991a7', light='#c7dce8', blue='#41576e', paper='#9db6c6';
  const flash = (x,y,s=1,c=coral)=>group(x,y,path('M-1 -3h2v2h2v2h-2v2h-2v-2h-2v-2h2z',c),s);
  const check = (x,y,s=1,c='#172533')=>group(x,y,line('M-6 0l4 4 8-9',c,2.4),s);
  const tone={face:'#f3be91',hand:'#edb184',shadow:'#d68f69',ear:'#e5a377',edge:'#edb380'};
  const shirts = {
    oscar:        ['#b2cee3','#86a7c3','#e2f1f8'],
    professional: ['#b2cee3','#86a7c3','#e2f1f8'],
    child:        ['#f0727b','#cc5163','#ecf6ed'],
    student:      ['#6784a5','#486775','#b4c9d2'],
    consultant:   ['#455474','#354158','#f4f4ef'],
    listener:     ['#859bac','#5b7485','#dce9eb'],
    manager:      ['#4c6385','#334867','#e6f4ff'],
    founder:      ['#dee2de','#aebac1','#f5f8ee'],
    writer:       ['#78ad9d','#4c8477','#bdd9ce']
  };
  function face(blink=true) {
    return path('M7 3h10v2h2v9h-2v2H8v-2H5V5h2z','#141821')
      +path('M6 7h12v7h-1v2h-2v1H9v-1H7v-2H6z',tone.shadow)
      +path('M8 6h10v8h-1v2H9v-1H8v-2H7V7h1z',tone.face)
      +box(5,10,2,3,tone.ear)+box(18,10,1,3,tone.edge)
      +box(9,8,2,1,'#674338')+box(15,8,2,1,'#674338')
      +`<g class="${blink?'blink':''}">${box(9,10,1.5,2,'#262732')+box(15,10,1.5,2,'#262732')}</g>`
      +box(8,12,2,1,'#e8a47f')+box(16,12,2,1,'#e8a47f')
      +path('M11 14h3v-.6h1v1h-1v.5h-3z','#995c48')
      +path('M4 5h1V3h1V2h2V1h4v1h2V1h3v1h2v2h1v5h-1v2h-1V8h-1V6h-3V5h-1v1h-2v1H8v2H7v2H6v-1H5V9H4z','#201f28')
      +path('M5 5h1V3h2V2h4v1h2V2h3v1h2v4h-1V5h-3V4h-3v1h-2v1H7v2H6V7H5z','#3d3334')
      +path('M6 5V4h2V3h3v1H9v1zM14 3h3v1h-3zM5 6h1v2H5z','#5c4740');
  }
  // Limbs pivot at the shoulders, hips and knees during the run-up.
  function celebrationArms(main,white,skin){
    const arm=box(-1.5,0,3,7,main)+box(-1.5,6,3,1,white)
      +box(-2,7,4,3,skin)+box(-1,10,3,1,'#da996e')+box(-2.5,7,1,1.8,'#ffca97');
    return [6,18].map((x,i)=>group(x,20,
      '<g class="cheer-arm '+(i?'right':'left')+'">'+arm+'</g>')).join('');
  }
  function trophy(){
    const gold='#ffc35a', shine='#fff0a2',dark='#ce7636';
    const cup=line('M-3-10H-7v3l3 3h8l3-3v-3H3',gold,1.45)
      +path('M-5-12h10v5H4v2H2v1H1v3h-2v-3h-1v-1h-2v-2h-1z',gold)
      +path('M5-11H3v4H2v2H0v1h2v-1h2v-2h1z',dark)
      +box(-5,-12,10,1.4,shine)+box(-3.5,-10,1,3,shine)
      +box(-3,-2,6,1,gold)+box(-4,-1,8,2,'#825234')+box(-1.5,-1,3,1.5,shine);
    return group(25,12.5,'<g class="cup">'+cup+'</g>');
  }
  function victory(env) {
    const manager=env==='manager';
    const gold='#ffcd75',pale='#fff0c2';
    const glints=[[-1,6,.86],[7,-3,.56],[19,-5,.74],[32,3,.94],[33,18,.5],[-5,14,.46]];
    const burst=glints.map(([x,y,s],i)=>group(x,y,
       '<g class="glint" style="--order:'+i+'">'+flash(0,0,s,i%2?pale:manager?gold:coral)+'</g>')).join('');
    const grin=path('M10 14h5v1h-1v1h-3v-1h-1z','#8b4639')+box(11,14,3,1,'#fff5df');
    return '<g class="grin">'+grin+'</g>'+burst+(manager?trophy():'');
  }
  function promotion(title){
    const chevrons=svg('0 0 16 16',path('M0 5h3V3h3V1h4v2h3v2h3v3h-4V6H9V5H7v1H4v2H0zM0 12h3v-2h3V8h4v2h3v2h3v3h-4v-2H9v-1H7v1H4v2H0z','currentColor'),'up');
    const dust=repeat(3,i=>'<i style="--i:'+i+'"></i>');
    return '<div class="footprints" aria-hidden="true">'+dust+'</div>'
      +'<div class="promotion"><span>'+chevrons+'Level up</span><strong>'+title+'</strong></div>';
  }

  function spriteBody(role,env) {
    const [main,dark,white]=shirts[role];
    const kid=role==='child', suit=['consultant','manager'].includes(role);
    const promoted=env==='senior'||env==='manager';
    const pointing=['system','barcelona','projects','partners','paths','store','letter','intern'].includes(env);
    const boots = suit?'#293141':'#c3d1db', skin=tone.hand;
    const cap = path('M3 0h3v-1h4v-1h5v1h4v1h3v2h-3v2H6V2H3z','#314967')
      +box(7,2,11,2,'#22344b')+box(20,1,1,5,'#c89e59')+box(20,5,2,2,'#edc576')
      +box(11,-1,3,1,'#547295');
    const headphones = path('M3 10V4h1V2h2V1h2V0h9v1h2v2h2v8h-2V4h-1V3h-2V2H8v1H6v2H5v5z','#8298ae')
      +box(3,8,4,6,'#293a53')+box(3,9,3,4,coral)+box(18,8,3,6,'#293a53')+box(19,9,2,4,coral);
    let torso=path('M7 18h10v1h2v10h-2v2H7v-2H5V19h2z',dark)
      +box(7,18,10,12,main)+box(10,16,5,3,'#db9570')+box(11,17,3,2,skin)
      +box(5,20,2,6,main)+box(17,20,2,6,main);
    if(suit) {
      torso+=path('M9 18h2v1h3v-1h2v4h-1v3h-1v3h-2v-3h-1v-3H9z',white)
        +path('M12 19h2v2h-2v5h2v2h-2z','#6189a3')+box(12,28,1,1,white)
        +box(15,22,2,1,white)+box(8,21,1,8,dark);
    } else if (kid||role==='writer'||role==='student') {
      torso+=box(10,18,1,2,white)+box(14,18,1,2,white)+box(11,19,3,1,white);
      if(kid)torso+=box(14,22,2,2,white);
      if(role==='student')torso+=box(9,20,1,3,white)+box(15,20,1,3,white)+box(9,27,7,1,dark);
    } else {
      torso+=path('M9 18h2v1h1v1h2v-1h1v-1h1v3h-2v1h-2v-1H9z',white)
        +box(12,21,1,role==='founder'?2:9,dark)+box(15,23,2,1,dark);
      if(role!=='founder')torso+=repeat(3,i=>box(12,22+3*i,1,1,white));
    }
    function arm(mirror,raised) {
      const armPath=raised?
        box(17,20,5,3,main)+box(21,20,1,3,white)+box(22,20,2,3,skin):
        box(17,22,3,4,main)+box(17,25,3,1,white)+box(17,26,3,3,skin)+box(17,29,2,1,'#d99a74');
      return mirror?`<g transform="translate(24 0) scale(-1 1)">${armPath}</g>`:armPath;
    }
    const wave = ['opening','partners','podcast'].includes(env);
    const hand = box(17,20,6,3,main)+box(21,19,3,3,white)+box(21,16,3,4,skin)
      +box(21,15,3,2,'#f4bd92')+box(20,17,1,2,skin);
    if(promoted)torso+=celebrationArms(main,white,skin);
    else if(env==='closing')torso+='<g class="back-arm">'+arm(true,false)+'</g>'+highFiveSleeve(main,white,skin);
    else torso+=arm(true,false)+'<g class="'+(wave?'wave':pointing?'point':'arm')+'">'+
      (wave?hand:arm(false,pointing))+'</g>';
    const legs=box(7,30,10,3,'#34425a')+box(7,30,10,1,'#263143')
      +box(12,30,2,1,'#999697')
      +[7,13].map(x=>'<g class="foot foot-'+x+'">'+box(x,32,4,5,'#465977')+box(x,34,1,3,'#36475f')
      +'<g class="shin">'+box(x,36,4,4,'#465977')+box(x,36,1,4,'#36475f')
      +box(x,39,4,2,boots)+box(x===7?x-1:x,40,5,2,boots)+box(x===7?x-1:x,41,5,1,suit?'#202936':'#879baa')+'</g></g>').join('');
    torso = '<g class="breathe">'+torso+'</g>';
    const body = kid ? group(2.4,8.4,legs+torso,.8)+group(1.2,5.3,face(),.9) :
      legs+torso+'<g class="head">'+face()+(role==='student'?cap:role==='listener'?headphones:'')+'</g>';
    return body+(promoted?victory(env):'');
  }
  function character(role='oscar',env='') {
    return svg('0 -3 24 46',spriteBody(role,env),'sprite');
  }

  // Landmark silhouettes are shared between the opening panorama and story scenes.
  function blocks(x,y,w,h,c,lightColor,seed=1) {
    let a=box(x,y-h,w,h,c);
    for(let i=3;i<w-3;i+=5)for(let j=4;j<h-2;j+=6){
      const f=(i*41+j*97+seed*79)%37;
      if(f<14)a+=box(x+i,y-h+j,2,2,f<3?lightColor:'#384957');
    }
    return a;
  }
  function palm(x,y,s=1) {
    return group(x,y,path('M-2 0v-17h1v-14h2v14h1V0z','#272c41')+
      path('M0-29h-4v-2h-8v2h-4v2h-2v-4h3v-3h8v1h4v-2h-3v-3h-3v-1h6v2h3v4h2v-3h3v-3h6v2H8v3H5v2h6v-1h4v2h3v3h-6v-1H5v1h4v2h3v3h1v4h-2v-2H8v-3H5v-2H1v5h-2v-5h-3v3h-3v4h-3v4h-2v-8h2v-3h3v-2h7z','#41546a')
      +path('M-15-34h7v1h-7zM3-36h3v-2h3v2H6v2H3zM-9-23v-3h4v1h-2v2z','#5b6d84'),s);
  }
  function basilica(x,y,s=1) {
    const c='#45455c',b='#625769';
    let a=box(-24,-18,48,18,c)+box(-17,-25,34,10,c);
    for(const i of [-2,-1,0,1,2]){
      const h=65-Math.abs(i)*10,k=i*10;
      a+=box(k-3,-h+13,7,h-13,c)+box(k-2,-h+6,5,10,c)+box(k-1,-h+1,3,6,b)+box(k,-h-3,1,6,'#788087')
        +box(k-1,-h,3,1,'#a49476')+box(k-2,-h+15,1,h-25,b)
        +repeat(4,j=>box(k,-h+11+j*5,1,3,'#1f303f'));
    }
    return group(x,y,a+path('M-14 0v-18h4v-5h4v-4h4v-4h4v4h4v4h4v5h4V0z',b)
      +box(-2,-18,5,6,'#31283f')+box(-1,-17,3,4,'#e6a680')+box(-4,-7,9,7,'#223141'),s);
  }
  function tower(x,y,s=1) {
    return group(x,y,box(-8,-36,16,36,'#48465e')+box(-9,-36,18,3,'#425463')
      +box(-6,-46,12,10,'#384b5c')+box(-7,-47,14,2,'#495969')+box(-4,-50,8,3,'#415463')
      +box(-1,-54,2,4,steel)+box(-3,-53,6,1,steel)
      +box(-3,-44,6,8,'#20313f')+box(-2,-42,4,6,'#f9b37c')
      +box(-2,-29,4,6,'#1a2a3a')+box(-2,-18,4,6,'#596471')+box(4,-32,2,32,'#2b3c4d'),s);
  }
  function land(seed,width,y,colors=['#292b41','#38384f','#2e2f45']) {
    let a='';
    for(let i=0;i<3;i++){
      let x=0, n=seed+i;
      while(x<width){
        const w=Math.min(9+(n*31%19),width-x),h=7+(2-i)*6+(n*71%13);
        const b=i===1?blocks(x,y,w,h,colors[i],'#99866c',n):box(x,y-h,w,h,colors[i]);
        a+=b;
        if(w>12 && n%2===0)a+=box(x+4,y-h-3,w-9,3,colors[i]);
        if(w>8 && !(n%4))a+=box(x+4,y-h-8,1,9,colors[i]);
        x+=w;n++;
      }
    }
    return a;
  }
  function stars(list) {
    return list.map(([x,y,r],i)=>r?'<g class="spark" style="--lag:-'+(i*233)+'ms">'+
      flash(x,y,r,i%2?'#e98b9e':'#ffbdaa')+'</g>':box(x,y,1,1,i%2?'#8497ba':'#edb6ab')).join('');
  }
  function cloud(x,y,s=1) {
    return group(x,y,path('M-25 0h5v-2h6v-2h4v-4h10v2h4v2h8v2h3v1h9v1z','#33334b')+box(-9,2,20,1,'#252a40'),s);
  }
  function horizon() {
    const sky=stars([[42,28],[71,47,.42],[91,22],[120,8,.7],[145,22],[173,46],[182,17],[202,32,.65],[218,49],[239,13],[294,28],[328,14,.62],[355,30],[372,8],[411,19],[440,43,.5],[470,15],[486,39],[500,26,.66],[310,51,.65],[384,26],[88,9],[56,13],[199,5]])
      +cloud(82,39,.95)+cloud(164,34,.63)+cloud(338,44,.68)+cloud(443,31,.82);
    const shore=group(0,0,land(8,195,94))+group(344,0,land(4,196,94))
      +tower(132,94,1.17)+basilica(390,94,1.06)
      +group(0,0,blocks(47,94,28,33,'#2c4150','#ac946c')+blocks(148,94,23,22,'#2b3f4e','#8b876b')
      +blocks(351,94,27,17,'#37394e','#96866b')+blocks(431,94,28,29,'#2f424f','#997f67'))
      +path('M153 94V81h15v-4h18v-6h10v4h10v4h17v4h16v3h22v8zM282 94v-7h29v-4h11v-4h16v-7h15v8h13v14z','#35334c')
      +repeat(11,i=>box(197+(i*59%136),88-(i*41%5),2,1,['#566976','#454f58','#846f58'][i%3]))
      +palm(94,94,1.52)+palm(452,94,1.36)+palm(178,94,.85)+palm(479,94,.96)
      +box(15,93,510,2,'#675169')+box(15,95,510,1,'#312d47')
      +repeat(75,i=>box(20+(i*167)%490,97+(i*31%9),2+i%8,1,i%3?'#282839':'#333247'));
    const moon=group(414,11,path('M0 0h6v2H3v3H1v6h2v3h3v2h7v-2h3v3h-3v2H5v-1H1v-2h-3v-3h-2V5h2V2h2z','#ffd8bd'),.86);
    const windows=repeat(24,i=>box((i%2?54:352)+(i*29)%120,79+(i*19)%12,1.8,2,i%2?'#ff8b89':'#f6c097'));
    const air='<g class="airliner">'+group(146,13,plane(),.24)+'</g>';
    return svg('0 0 540 108',sky+moon+shore+windows+air,'panorama');
  }
  function ballArt(){
    const leather=path('M6 0h8v1h2v2h2v2h1v2h1v6h-1v2h-1v2h-2v2h-3v1H7v-1H4v-2H2v-2H1v-2H0V7h1V5h1V3h2V1h2z','#f8f6ec')
      +path('M1 12h2v2h2v1h3v1h6v-2h3v-4h3v3h-1v2h-1v2h-2v2h-3v1H7v-1H4v-2H2v-2H1z','#afc4db')
      +line('M2 7l7 3 2-8m0 8 7-3m-8 3-5 7m5-7 5 7','#8796af',.72)
      +path('M7 0h6v3h-2v1H9V3H7zM9 7h3v1h2v4h-1v2H8v-2H6V9h1V8h2zM1 5h2v1h1v4H2v1H0V7h1zM17 5h2v2h1v4h-2v-1h-2V6h1zM4 15h3v3h2v2H7v-1H4v-2H3v-1h1zM14 15h3v2h-1v2h-3v1h-2v-2h2v-2h1z','#233049');
    return leather;
  }
  function football(){
    return '<span class="ball-flight"><span class="ball-hop">'+svg('0 0 20 20',ballArt(),'football')+'</span></span>';
  }
  function goal(){
    const net=path('M4 5h54l19 12 8 37H23L4 47z','#222738')
      +repeat(7,i=>line('M'+(4+9*i)+' 5l19 12L'+(23+62*i/6)+' 54','#475270',.86))
      +repeat(5,i=>line('M4 '+(12+7*i)+'L23 '+(17+37*(i+1)/6)+'h'+(54+8*(i+1)/6),'#475270',.86));
    return net+line('M4 5l19 12h54l8 37H23L4 47M58 5l19 12M23 17V54','#8d9cb3',2)
      +line('M4 47h54l27 7','#6a7c94',1)+line('M4 48V5h54v43','#ccd6e5',3);
  }

  function player(role,env) {
    return `<div class="player ${env==='choose'?'walk':''}"><span class="shadow"></span>${character(role,env)}${env==='opening'?football():''}</div>`;
  }
  function start() {
    return horizon()+player('oscar','opening')+svg('0 0 13 8',path('M0 0h13v2h-2v2H9v2H7v2H6V6H4V4H2V2H0z','#ff4668'),'marker');
  }

  // Supporting objects and locations. Each vignette shares a 260 × 100 view.
    // A small passenger jet, drawn in the same grid as Oscar and the skyline.
  function plane() {
    return path('M0 0h13l18 19h76l13 4 12 9v5h-6v2H29L8 30z','#d0d5e0')
      +path('M0 0h13l18 19H6zM9 29H130v4H17z','#ff4766')
      +path('M29 36h93v3H29z','#97a9c1')
      +path('M109 22h7l8 6h-13zM101 22h6l1 6h-7z','#45566e')
      +path('M50 30h25l-27 21H32z','#97a9c1')
      +box(49,41,20,7,'#77879e')+box(66,41,4,7,'#b7c8db')
      +repeat(7,i=>box(32+i*8,23,4,4,'#586b83',1))
      +box(18,21,9,15,'#35445e',1)+box(90,21,8,15,'#52637f',1)
      +box(33,39,2,7,steel)+box(110,39,2,7,steel)+box(31,44,6,6,'#37435b',2)+box(108,44,6,6,'#37435b',2);
  }
  function boarding() {
    const stairs=repeat(8,i=>box(95+i*5,104-i*5,6,4,'#8f97ad')+box(95+i*5,104-i*5,6,1,'#e1e7f2'));
    const student=character('student','walk').replace('viewBox=', 'x="-20" y="-75" width="40" height="76" viewBox=');
    return svg('0 0 340 112',
      group(180,28,cloud(4,5,.82))+cloud(62,23,.9)+stars([[37,40,.5],[296,31],[85,14,.5],[258,36,.4]])
      +`<g class="jet">${group(106,18,plane(),1.42)}</g>`
      +`<g class="stair">${stairs+line('M95 103l37-37v40','#556780',2)}</g>`
      +`<g class="boarding-oscar">${student}</g>`,'boarding');
  }
  function camel(x,y,s) {
    const fur='#d4a36f', shade='#ae805a';
    const leg=(x,color,cls)=>group(x,0,`<g class="${cls}">${path('M0-17h4v8H3v7h2v2H1v-8H0z',color)}</g>`);
    return group(x,y,leg(7,shade,'hind')+leg(23,shade,'fore')
      +path('M1-20v-4h5v-2h3v-4h2v-3h3v-2h6v2h2v4h2v3h5v9h-5v3H6v-2H3v-4z',fur)
      +leg(3,fur,'fore')+leg(20,fur,'hind')+path('M3-23H0v7h-2v4h2v-3h2v-6h2z',shade)
      +`<g class="neck">${path('M24-22h5v-3h2v-5h1v-9h2v-5h2v3h3v2h4v2h3v4h-7v-1h-2v9h-2v6h-3v2h-7z',fur)
      +box(37,-38,2,2,'#483931')+box(43,-35,3,1,shade)}</g>`
      +box(10,-25,12,10,'#aa4b54')+box(10,-19,12,2,'#f1bd76')+box(13,-24,5,4,'#db8760'),s);
  }
  function desert() {
    return path('M42 99v-7h23v-4h22v-4h27v4h19v4h28v-4h33v-6h25v-4h34v21z','#514054')
      +path('M42 99v-4h16v-3h33v2h34v3h32v-4h13v-2h27v-3h47v-3h9v14z','#704d59')
      +`<g class="caravan">${camel(166,99,.63)+camel(201,99,.94)}</g>`;
  }

  function suitcase() {
    return box(13,60,10,14,'#897664')+box(15,62,6,12,'#151826')+box(7,70,23,26,'#9b7958')
      +box(8,70,20,23,'#b1916e')+box(12,72,2,20,'#917455')+box(23,72,2,20,'#917455')
      +box(9,96,4,3,steel)+box(24,96,4,3,steel)+box(21,74,6,4,'#dbbd8a');
  }
  function deck(){
    // A few very familiar consulting slides with Barcelona in the background.
    const sheet=(x,y,n)=>group(x,y,
      '<g class="deck-page page-'+n+'">'+box(0,0,94,58,['#404e66','#697d93','#bbcbd7'][n],2)
      +box(2,2,90,54,'#202d42')+box(9,24,76,1,'#495772')
      +label(33,18,'Deloitte',11.7,'#f2f7ff')+box(56,15,3,3,'#86bc25')
      +repeat(4,i=>box(10+i*8,49-[6,13,9,18][i],5,[6,13,9,18][i],i===3?'#98c94f':'#65809a'))
      +repeat(4,i=>box(49,31+5*i,i===3?19:35,2,'#536582'))+'</g>');
    return sheet(28,27,0)+sheet(19,34,1)+sheet(10,41,2);
  }

  function city(env) {
    let a=stars([[69,32],[47,50,.6],[128,23],[102,49],[196,30,.6],[220,46],[247,18],[236,26]])+cloud(81,40,.75)+cloud(214,55,.6);
    a+=group(48,0,land(5,206,99));
    if(env==='dubai'||env==='newyork') {
      const dubai=env==='dubai';
      a+=suitcase()+blocks(63,99,17,36,'#2c4151','#8c8169',8)+blocks(88,99,20,51,'#3e425f','#71685b',5)
        +blocks(116,99,11,27,'#324355','#8c8169',3)+blocks(193,99,22,44,'#293948','#8c8169',9)
        +blocks(225,99,14,25,'#253746','#71685b',8);
      if(dubai){
        a+=box(158,7,1.5,35,steel)+box(158,6,1.5,2,'#d7ad79');
        for(let i=0;i<7;i++)a+=box(156-i*2.35,20+10*i,5+i*4.4,79-i*10,'#374f61')+
          box(156-i*2.35,20+10*i,2,79-i*10,'#486374')+box(159+i*2,22+10*i,2,77-i*10,'#273a4d');
        a+=repeat(9,i=>box(154,49+i*5,3,1,i%3?'#718693':'#aa9275'))+desert();
      }else{
        a+=box(158,16,2,28,steel)+box(155,30,8,11,blue)+box(149,39,20,11,blue)+blocks(143,99,32,49,'#3b5163','#b39666',8)
          +box(155,42,8,57,'#40586a')+box(158,42,2,52,'#65798a')
          +`<g class="flight">${line('M16 43Q38 17 89 17','#637687',1,'3 4')+path('M91 15h4l-3-7h4l6 7h8l4 2-4 2h-8l-6 7h-4l3-7h-6l-3-7h3z',paper)}</g>`;
      }
    }else{
      a+=basilica(192,99,1.14)+palm(233,99,.78)+palm(140,99,.85);
      if(env==='drive')a+=group(28,92,box(0,-54,2,60,steel)
        +'<g class="flag">'+path('M2-52h16v1h12v-2h6v20h-8v2H14v-1H2z','#ff355e')+check(18,-42,1.12,'#fff')+'</g>');
      if(env==='barcelona')a+=deck();
    }
    return a;
  }
  const label=(x,y,t,size=11,c=paper)=>`<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="${size}" text-anchor="middle" fill="${c}" font-weight="700">${t}</text>`;
  function rack(){
    return line('M41 98V26h159v72M30 98h22m137 0h22',blue,3)+
      repeat(3,i=>group(68+i*52,27,line('M0 2v-5h4v6l-16 9h28L0 4',paper,1.7)
        +path('M-16 12h10v4H6v-4h10v4h4v5h4v10H13v22H-13V31h-11V21h4v-5h4z',['#649787','#ac8973','#6685a7'][i])
        +box(-10,47,20,2,'#ffffff33')+box(7,18,4,6,'#eed5b3')));
  }
  // A single, seated pose keeps the wrists and the keyboard on the same grid.
  function workbench(role,env) {
    const [main,dark,cuff]=shirts[role];
    const chair=box(12,45,11,30,'#32415d',2)+box(15,48,8,22,'#425473')
      +box(15,74,40,5,'#475977',2)+box(31,79,6,14,blue)
      +box(18,92,32,3,steel)+box(18,95,5,4,blue)+box(45,95,5,4,blue);
    const legs=path('M28 66h43v27H60V78H31z','#354463')
      +path('M27 67h31v27H48V78H27z','#536789')
      +box(48,91,10,5,'#dbe1e6')+box(60,91,11,5,light)
      +box(48,94,15,5,light)+box(64,94,12,5,'#91a7bb');
    const torso=path('M29 45h23v3h5v20H26V49h3z',dark)
      +box(31,45,21,22,main)+box(37,39,11,10,tone.hand)
      +path('M34 45h4v3h9v-3h4v5h-3v2H37v-2h-3z',cuff)
      +box(47,54,4,2,dark);
    const desk=box(53,66,106,5,'#99a5b9')+box(53,71,106,2,'#597087')
      +box(57,73,4,26,'#6e6970')+box(150,73,5,26,'#6e6970')
      +box(55,63,68,3,'#b0c5d6')+box(59,61,32,2,'#4e6378')
      +repeat(6,i=>box(59+i*5,61,3,1,'#93a9c5'));
    const far='<g class="typing-arm far">'+path('M50 47h6v4h4v5h11v6H55v-4h-5z',dark)
      +box(66,56,4,6,cuff)+box(70,57,9,5,tone.hand)+box(79,59,3,3,tone.face)+'</g>';
    const near='<g class="typing-arm near">'+path('M28 48h8v9h4v1h12v7H32v-2h-4z',main)
      +path('M28 52h2v9h4v2h16v2H32v-2h-4z',dark)
      +box(49,58,4,7,cuff)+box(53,59,9,5,tone.face)+box(62,61,4,3,tone.hand)+'</g>';
    const laptop=path('M91 39h43l-7 27H84z','#56708c')
      +path('M92 39h42l-6 25H86z','#849eb6')+box(106,49,6,5,'#d4e5ef')
      +box(139,54,12,12,'#72aea2')+line('M151 57h4v5h-4','#72aea2',2)
      +line('M143 50v-3h2v-3','#657993',1.5);
    const head=group(18,11,'<g class="head">'+face()+'</g>',2.08);
    return stagePicture('workbench','Oscar types on his laptop.','0 0 330 100',
      group(70,0,office(env))+chair+legs+torso+desk+far+near+head+laptop);
  }

  // Reuse the two portraits for the founding and the incorporation scenes.
  function cofounder(x,y,bearded,s) {
    const skin=bearded?'#f1bd96':'#f6c89e',hair=bearded?'#402e2c':'#855338';
    const shirt=bearded?'#669c97':'#6485ad',shade=bearded?'#3c726f':'#455c80';
    const trousers=box(-6,-14,12,6,'#374963')+[-6,1].map(n=>
      box(n,-10,5,9,'#51617b')+box(n-1,-2,6,2,paper)).join('');
    const body=box(-6,-24,12,11,shirt)+box(-5,-25,10,2,shirt)
      +box(-2,-27,4,4,skin)+box(-3,-24,1,2,light)+box(2,-24,1,2,light)+box(-2,-23,4,2,light)
      +[-9,6].map(n=>box(n,-23,3,7,shade)+box(n,-16,3,1,light)+box(n,-15,3,3,skin)).join('')
      +box(-5,-14,10,1,shade)+box(2,-20,2,1,light);
    const head=box(-6,-36,12,9,skin)+box(-5,-28,10,2,skin)
      +box(-7,-32,1,3,tone.hand)+box(6,-32,1,3,tone.hand)
      +box(-4,-33,2,1,hair)+box(2,-33,2,1,hair)
      +'<g class="blink">'+box(-4,-31,1.5,2,'#252432')+box(2,-31,1.5,2,'#252432')+'</g>'
      +(bearded?
        path('M-7-32v-5h1v-1h2v-1h7v1h3v2h1v5H5v-4H-5v3z',hair)
        +path('M-6-30h1v2h2v-1h6v1h2v-2h1v3H5v2H3v1h-6v-1h-2v-2h-1z',hair)
        +box(-2,-28,4,1,'#fff6dd')+box(-4,-38,5,1,'#674537'):
        path('M-7-32v-4h1v-2h2v-1h7v-1h2v2h2v6H5v-3H0v1h-5v2z',hair)
        +box(-4,-38,7,1,'#b78052')+box(-2,-28,4,1,'#9b6152'));
    return group(x,y,trousers+body+head,s,'friend cofounder '+(bearded?'bearded':'clean-shaven'));
  }


  function sheet(x,y,s=1){
    return group(x,y,box(0,0,40,47,paper,1)+box(5,6,16,4,'#41596f')+
      repeat(4,i=>box(5,16+i*5,i===3?17:29,2,'#607689'))+box(5,37,8,5,'#46756c'),s);
  }
  function workflow(env) {
    const panel=box(17,11,224,85,'#252a40',5)+line('M22 11H236Q241 11 241 16V91Q241 96 236 96H22Q17 96 17 91V16Q17 11 22 11z','#405060',1.2);
    if(env==='projects')return group(70,0,box(28,14,151,79,'#223142',3)+box(34,19,139,12,'#2e4057')
      +label(104,28,'Procurement KPIs',10,'#e1eaf4')
      +repeat(5,i=>box(39+11*i,72-[10,18,14,24,32][i],7,[10,18,14,24,32][i],i===4?coral:steel))
      +line('M38 77h57M103 32v47',blue,1.5)+repeat(3,i=>box(115,37+i*15,7,7,coral,1)+check(118,40+i*15,.37)+box(129,39+i*15,35,3,blue)))
      +group(0,0,box(11,14,8,83,'#353953')+box(31,35,7,64,'#3c455b')
        +box(11,19,8,5,'#af5b6d')+box(31,40,7,5,'#af5b6d')+line('M47 64V26h29v38','#536078',3)
        +path('M2 96V61l26-14v14l26-14v14l26-14v49z','#39445c')
        +repeat(6,i=>box(8+i*12,68,6,6,i%2?'#64718b':'#dfa578'))+box(3,81,77,15,'#2b334b'))
      +friend(36,99,0,1.01)+friend(66,99,1,1.22);
    return panel+line('M55 32h40v42H55M95 53H163V32h39M163 53V74h39','#537282',2)
      +[22,64].map(y=>box(36,y,27,21,'#405667',2)+box(202,y,21,21,'#f5657b',2)).join('')
      +`<g class="resolve">${box(111,38,36,31,'#f5657b',2)+check(129,54,1.42)}</g>`;
  }
  function friend(x,y,i,s=1) {
    const skin=['#ba8060','#ecbd94','#d7a278','#bd886a','#d7a889'][i%5];
    const shirt=[steel,'#699f91','#7d7797','#af956f','#567394'][i%5];
    const hair=['#342e30','#5c4436','#26343f','#443235','#746350'][i%5];
    return group(x,y,box(-6,-34,12,i%3===0?17:8,hair)+box(-4,-35,8,2,hair)
      +box(-4,-31,9,8,skin)+box(-2,-24,5,3,skin)+box(-2,-28,1,2,'#292d36')+box(2,-28,1,2,'#292d36')
      +box(-6,-22,12,11,shirt)+box(-8,-20,16,6,shirt)+box(-8,-14,2,3,skin)+box(6,-14,2,3,skin)
      +box(-6,-11,5,10,blue)+box(1,-11,5,10,blue)+box(-6,-2,5,2,paper)+box(1,-2,5,2,paper),s,'friend friend-'+i);
  }
  function logo(name,x,y,w) {
    return `<image href="assets/logos/${name}.webp" x="${x}" y="${y}" width="${w}" height="${w}" />`;
  }
  function office(env){
    if(env==='desk')return box(128,12,79,71,'#344757')+box(132,16,71,63,'#182431')+box(178,26,11,11,'#dfc894',6)
      +group(132,51,land(1,101,40),.7)+box(165,15,4,65,blue)+stars([[144,28],[156,39,.45],[192,23]]);
    if(env==='newsletter')return group(115,13,box(0,0,106,82,'#425568',2)+box(2,2,102,78,'#243343',1)
      +logo('built-in-europe',8,8,20)+label(66,21,'Built in Europe',8.4,light)
      +box(9,37,88,2,blue)+box(9,46,25,24,steel)+repeat(4,i=>box(41,47+i*6,i===3?40:54,3,blue)));
    if(env==='documents')return sheet(115,24,1.18)+sheet(127,34,1.18)+check(163,78,1.2,coral)+cofounder(205,99,true,1.52)+cofounder(240,99,false,1.62);
    return box(101,14,101,65,'#384a61',3)+box(105,18,94,5,'#25313d')
      +repeat(3,i=>box(107+i*4,19,2,2,light))
      +`<image href="assets/logos/anza30-banner.webp" x="105" y="23" width="93" height="52"/>`
      +line('M202 50h20V26h10M222 50v25h10',steel,1.5)+box(231,19,13,13,'#445ad4',2)+box(231,68,13,13,coral,2);
  }
  // A schematic North Atlantic map. The final short leg is enlarged for clarity.
  function internships(cities){
    const coast='#303b58', inlet='#242b40';
    const west=path('M0 10h32v4h13v6h6v7h7v7h10v6h-7v4H46v5h5v5h-9v7h-5v7h-9v5h-7v9h-5v10H8v-8H0z',coast)
      +path('M37 9h11v5h-6v8h-6v-5h-7V9zM3 47h12v3h8v4H9v-3H3z',inlet)
      +box(54,48,5,3,coast)+box(66,43,9,3,coast)+box(73,35,3,4,coast);
    const east=path('M156 94V80h12v-8h-5V61h-7v-4h11v-4h7v-6h10v-8h11v-8h4v11h16v-6h9v-7h14V19h20v73H241v-7h-10v7h-15v-6h-13v-7h-18v4h-11v11z',coast)
      +path('M147 24h7v7h-3v5h6v7h5v5h-7v3h-12v-3h4v-8h-4v-6h4zM131 36h9v9h-5v2h-6v-7h2zM204 8h13v6h-4v9h-5v9h-5v-8h-9v-5h6v-6h4z',coast)
      +path('M188 49h17v-2h10v7h5v8h6v8h-9v4h-19v-8h-7v-8h-6v-5h3z','#414b6a')
      +box(178,38,12,10,'#4e5e7d')+box(96,7,13,5,coast)+box(98,12,6,2,coast);
    const route='M37 63C83 -10 116 59 216 69Q233 39 184 41';
    const stops=[[37,63,38,86],[216,69,219,93],[184,41,189,19]];
    const pins=stops.map(([x,y,lx,ly],i)=>group(x,y,
      '<g class="stop stop-'+i+'">'+box(-8,-8,16,16,'#161b2c',5)+box(-6,-6,12,12,coral,3)
      +label(0,3.8,i+1,10,'#191e2f')+'</g>')+label(lx,ly,cities[i],13.3,'#e5eafa')).join('');
    const jet=path('M-9-2h3l-2-4h2l5 4h3l-4-7h3l6 7h3l4 2-4 2H7L1 9h-3l4-7h-3l-5 4h-2l2-4h-3z','#f6f7ff');
    return west+east+line('M74 66h14m-7 6h13m19 5h16m-7 5h9','#394963',1.4)
      +line(route,'#ff8599',1.8,'3.5 3.5')
      +'<g class="map-plane" style="offset-path:path(\''+route+'\')">'+jet+'</g>'+pins;
  }


  function meetup(){
    // An after-work conversation, with the episode playing in the background.
    function guest(x,variant,scale,flipped){
      const [skin,hair,shirt,shade]=[
        ['#efb08c','#7e4744','#9d8bd4','#615b97'],
        ['#b77957','#252333','#70aca4','#4d787b'],
        ['#ffcda0','#68432e','#dc836e','#a86156']
      ][variant];
      const style=[
        path('M-9-33h2v-3H5v2h2v4h1v14H5v-4h-9v5h-5z',hair),
        path('M-8-30v-6h2v-2h10v2h4v8h-4v-3H-4v3h-2v3h-2z',hair),
        path('M-7-28v-5h-2v-3h6v-2h8v2h3v7h-3v-2H1v2h-6v3h-2z',hair)
      ][variant];
      const glasses=variant===2?line('M-3-28h4v3h-4zM3-28h4v3H3zM1-27h2','#38445d',1.15):'';
      const body=box(-6,-13,5,12,'#51577b')+box(2,-13,5,12,'#51577b')
        +box(-6,-2,6,2,light)+box(2,-2,6,2,light)
        +path('M-6-21H6v2h2v8H-7v-8h1z',shade)+box(-4,-21,10,9,shirt)
        +box(-6,-19,2,6,shirt)+box(-7,-14,2,3,skin)+box(5,-16,5,2,skin)
        +box(8,-20,4,5,'#efddbb')+box(7.5,-21,5,1.5,'#a98c77')
        +box(-1,-23,4,3,skin);
      const head=box(-5,-33,12,10,skin)+box(-3,-24,8,2,skin)+box(-6,-28,2,3,skin)
        +box(0,-28,1.4,2,'#262632')+box(5,-28,1.4,2,'#262632')
        +path('M2-24h3v1H2z','#884f42')+glasses;
      const fringe=variant===0?path('M-7-32H5v1H2v1H0v2h-3v5h-2v5h-2z',hair):'';
      const person=(variant===0?style:'')+body+head+(variant===0?fringe:style);
      return group(x,99,'<g class="guest guest-'+variant+'"><g transform="scale('+(flipped?-1:1)+' 1)">'+person+'</g></g>',scale);
    }
    const sign=group(77,0,box(0,0,106,27,'#4b445e',3)+box(1,1,104,25,'#23273b',2)
      +repeat(7,i=>{const h=[3,6,10,6,13,9,5][i];return '<g class="sound" style="--lag:-'+i*107+'ms">'+box(7+i*2.7,13-h/2,1.65,h,coral)+'</g>'})
      +label(64,17.5,'Itnig Podcast',10.7,'#edeffa'));
    const lights=line('M1 3Q125 39 259 3','#49516a',1)
      +[9,28,47,66,194,213,232,251].map((x,i)=>{
        const y=4+Math.round(.28*Math.min(x,260-x)*(1-Math.min(x,260-x)/260));
        return group(x,y,box(-.6,0,1.2,4,steel)+box(-2,3,4,4,i%3?'#ffc38b':coral)+box(-1,7,2,1,'#ffb085'));
      }).join('');
    const chat=(x,y,n)=>group(x,y,'<g class="chat chat-'+n+'">'
      +path(n?'M0 0h24v12h-5v5l-5-5H0z':'M0 0h24v12H9l-5 5v-5H0z','#474e6e')
      +repeat(3,i=>box(5+i*6,5,2.7,2.7,i===0?coral:light))+'</g>');
    return lights+sign+chat(23,19,1)+chat(171,31,0)
      +guest(42,0,1.55,true)+guest(105,1,1.62,false)+guest(161,2,1.37,true)
      +group(214,99,box(-2,-30,4,29,'#896666')+box(-12,-2,24,2,'#ac846a')
       +box(-20,-32,40,4,'#c39775')+box(-14,-39,6,7,light)+box(-15,-40,8,2,steel)
       +box(8,-41,2,9,'#73ada1')+box(2,-44,7,4,'#5e958c')+box(10,-48,5,7,'#89bca0')+box(4,-38,11,6,'#a87466'));
  }

  function people(env){
    if(env==='podcast')return meetup();
    if(env==='partners')return cofounder(51,99,true,1.92)+cofounder(107,99,false,1.99)+line('M52 18V8h55v5M107 8h94v18',blue,1.5,'3 4')+logo('anza30',180,32,43);
    let a=env==='network'?sheet(15,38,.85)+sheet(21,43,.85)+logo('built-in-europe',30,50,16):
      env==='spain'?group(3,0,basilica(210,99,.98)+tower(40,99,.96),1)+logo('built-in-europe',103,9,20)+logo('anza30',134,9,20):
      logo('anza30',112,10,32);
    a+=line('M41 64H65V27H94V51H168V27H203V62H228',blue,1.3,'3 3');
    const xs=env==='community'?[19,50,81,112,143,174,205,236]:[74,105,136,167,198];
    return a+xs.map((x,i)=>friend(x,99,i,[1.15,1.43,1.32,1.1,1.29][i%5])).join('');
  }
  function bridge(){
    return stars([[108,11,.5],[28,41],[181,19],[229,30,.56]])+cloud(126,32,.8)
      +line('M3 83h248m-213 6h61m35 0h87m-104 7h34m39-1h43','#334959',1.5)
      +line('M3 69Q39 60 59 20Q126 94 194 20Q210 53 251 69','#a57462',2)
      +repeat(11,i=>{const y=20+Math.round(37*(1-((i-5)/6)**2));return box(71+i*11,y,1,68-y,'#855f55')})
      +[59,194].map(x=>box(x-5,17,3,66,'#aa7261')+box(x+2,17,3,66,'#ba8269')+repeat(4,i=>box(x-4,21+i*12,8,3,'#956353'))+box(x-7,79,14,5,blue)).join('')
      +box(3,67,249,3,'#ad7561');
  }
  function admission(){
    const envelope=path('M0 11h49v31H0z','#c5a176')
      +box(4,0,41,33,'#f1e7d5')+box(4,0,41,3,'#ecb852')
      +path('M21 7h7v3h3v7H18v-7h3z','#314e75')
      +check(24.5,12.5,.57,'#fff')+box(10,20,29,1.5,'#b3a78a')
      +path('M0 11l24.5 18L49 11v31H0z','#e3c9a8')
      +path('M0 42l24.5-16L49 42z','#efe0bd')+box(21.5,25,6,6,'#cf9450');
    return group(61,14,bridge(),.79)+group(1,37,envelope,1.12,'receive')
      +stars([[21,28,.77],[51,19,.49],[46,27]]);
  }
  // A shared contact point keeps both palms together on screens of any width.
  function highFiveSleeve(main,cuff,skin) {
    return group(18,20,'<g class="palm-up">'
      +path('M-1-1H5v-2h1v-1h4V2H8v1h-9z',main)
      +box(6,-5,4,2,cuff)+box(8,-10,3,5,skin)+box(9,-11,2,1,skin)
      +box(7,-8,1,3,skin)+box(6,-9,1,2,skin)
      +box(10.55,-10,.45,5,'#c17d56')+box(8,-5,2,1,'#ce8665')+'</g>');
  }

  function jordi() {
    const shirt='#e6e3db',shade='#afaead',skin=tone.hand,hair='#342529';
    const legs=box(6,30,12,4,'#3f485b')+[6,13].map(x=>
      box(x,33,5,8,'#465067')+box(x,34,1,6,'#323c50')
      +box(x,40,6,2,'#d7dbe0')+box(x,41,6,1,'#91a1ac')).join('');
    const body=path('M6 17h12v1h2v13H5V18h1z',shade)+box(6,18,13,13,shirt)
      +box(10,16,6,5,skin)+box(11,20,4,2,skin)+box(12,21,2,2,skin)
      +path('M7 17h2v1h1v1h1v2h1v1h-2v-1H7zM17 17h1v4h-2v1h-2v-1h1v-2h1v-1h1z','#fffaf0')
      +box(12,23,1,8,'#c7c7c4')+repeat(3,i=>box(13,23+i*3,1,1,'#949ba6'))
      +box(3,19,4,10,shade)+box(4,19,3,8,shirt)+box(3,27,4,2,'#faf6e9')
      +box(3,29,4,3,skin)+box(4,32,2,1,'#d99a74')
      +highFiveSleeve(shirt,'#fffaf0',skin);
    const head=path('M6 4h13v9h-1v3h-2v2H9v-1H7v-2H5V6h1z',tone.shadow)
      +box(4,9,3,4,tone.ear)+box(8,4,10,8,tone.face)+box(18,10,2,2,tone.edge)
      +path('M5 10H4V4h1V2h2V1h3V0h4v-1h3v1h2v1h1v3h-1v1h-2V4h-3V3h-3v1H9v1H8v2H7v3z',hair)
      +path('M5 5V3h2V2h3V1h2v1h-1v1H9v1H7v1zM14 1h3v1h-3z','#6c5145')
      +path('M5 6h1v2H5zM7 3h1v2H7zM11 1h1v1h-1zM17 2h2v1h-2z','#938378')
      +box(9,7,3,1,hair)+box(15,7,3,1,hair)
      +'<g class="blink">'+box(10,9,1.5,2,'#261e20')+box(16,9,1.5,2,'#261e20')+'</g>'
      +path('M6 9h1v2h1v2h2v-1h2v-1h4v1h2v1h1v4h-2v2h-2v1h-5v-1H8v-2H7v-2H6z',hair)
      +path('M7 14h1v2h1v1h2v2H9v-1H8v-1H7zM13 18h1v2h-1zM16 17h1v1h-1z','#605049')
      +box(9,16,1,1,'#927765')+box(15,18,1,1,'#827469')
      +box(11,13,6,2,'#793d38')+box(11,13,6,1,'#fff8e6')+box(12,14,4,1,'#ffecdb');
    return legs+body+head;
  }

  function closingScene() {
    const backdrop=stars([[7,20],[23,11,.4],[33,19],[46,5],[105,9],[115,23,.35],[145,7,.4],[149,27]])
      +group(0,28,land(8,99,47),.46)+group(103,28,land(7,106,47),.46)
      +basilica(129,50,.57)+palm(143,50,.49)+palm(111,50,.36)+palm(32,50,.43)
      +blocks(5,50,16,14,'#32364e','#ffad8e')+blocks(19,50,9,10,'#3b435b','#daa182')
      +box(14,18,.95,18,steel)+'<g class="flag">'+path('M15 18h6v1h7v8h-7v-1h-6z','#ff355e')+check(21,22.4,.51,'#fff')+'</g>';
    const runner=group(47,8,'<g class="sprint"><g class="oscar-five">'+spriteBody('oscar','closing')
      +box(11,14,4,1,'#fff4d8')+'</g></g>');
    const partner='<g transform="translate(105 8) scale(-1 1)"><g class="jordi">'+jordi()+'</g></g>';
    const impact=group(76,18,'<g class="impact">'+path('M-1-7h2v-4h-2zM-4-6h-2v-2h-2v-2h2v2h2zM4-6h2v-2h2v-2H6v2H4z','#ffd078')+'</g>');
    const sparks=[[39,16,.68],[55,4,.46],[83,6,.47],[102,2,.63],[110,15,.5],[69,6,.37],[46,8,.38],[102,22,.34]];
    const burst=sparks.map(([x,y,s],i)=>group(x,y,'<g class="confetti" style="--i:'+i+'">'+flash(0,0,s,[coral,'#ffce74','#fff6c4'][i%3])+'</g>')).join('');
    return stagePicture('finale','Oscar runs up to Jordi and they high-five.','0 0 152 51',backdrop+runner+partner+impact+burst);
  }

  function stagePicture(name,description,view,content) {
    return '<div class="stage '+name+'" role="img" aria-label="'+description+'">'
      +svg(view,content,'sprite').replace('<svg ','<svg preserveAspectRatio="xMidYMax meet" ')+'</div>';
  }


  // A pass, a parcel, then the first sale. All coordinates share the same pitch.
  function teammate(x,darker=false) {
    const hair=darker?'#2a232d':'#7b492b',skin=darker?'#b97b56':'#f1bc8e';
    const kit='#e66171',socks='#faf0dd';
    const shorts=box(-5,-10,10,4,'#405470')+[-5,1].map(x=>
      box(x,-7,4,6,skin)+box(x,-5,4,4,socks)+box(x-1,-1,5,1.8,'#94aec4')).join('');
    const shirt=path('M-5-21H5v1h2v6H5v5H-5v-6h-3v-4h3z',kit)
      +box(-2,-22,4,3,skin)+box(-2,-19,4,1,socks)+box(-3,-20,1,1,socks)+box(2,-20,1,1,socks)
      +box(-4,-17,2,2,socks)+box(-5,-10,10,1,'#a8445c')
      +box(5,-15,2,1,socks)+box(5,-14,2,4,skin)
      +(darker?box(-8,-15,3,1,socks)+box(-8,-14,3,3,skin):
        box(-10,-19,3,3,kit)+box(-11,-19,1,3,socks)+box(-13,-19,2,3,skin));
    const head=box(-6,-31,12,8,skin)+box(-5,-23,10,2,skin)
      +path('M-7-28v-4h2v-2h3v-1h5v1h3v1h1v7H5v-4H3v-1H0v1h-4v1z',hair)
      +box(-5,-33,6,1,darker?'#533d36':'#ac754e')+box(5,-26,2,2,skin)
      +'<g class="blink">'+box(-5,-27,1.5,2,'#282835')+box(0,-27,1.5,2,'#282835')+'</g>'
      +box(-4,-23,4,1,'#fff5de');
    return group(x,44,shorts+'<g class="teammate">'+shirt+head+'</g>');
  }

  function firstSale() {
    const town=stars([[7,13],[36,9,.33],[57,8],[66,15],[115,8],[146,9,.4]])
      +group(0,29,land(4,215,32),.47)+tower(56,44,.53)+palm(5,44,.57)
      +palm(139,44,.75)+group(122,21,goal(),.41);
    const parcel=group(45,34,'<g class="parcel">'
      +box(-10,0,20,10,'#b67c54')+box(-9,2,18,8,'#daa065')
      +box(-5,-4,12,3,'#6fa496')+box(-7,-2,13,3,'#b8d2ea')+box(-9,0,15,2,'#dd637b')
      +path('M-10 0H0l-3 4h-11zM0 0h10l4 4H3z','#f0c183')
      +box(-6,5,6,4,'#fff3d3')+box(-5,6,3,.9,'#876756')+box(-5,8,4,.65,'#876756')
      +box(6,5,1,3,'#8e5c46')+box(4,5,1,3,'#8e5c46')+'</g>');
    const top=group(74,26,'<g class="sale-shirt">'
      +path('M-5-7h3v2h4v-2h3v1h2v2h2v5H5v7H-5V1h-4v-5h2v-2h2z','#61acc8')
      +box(-5,6,10,2,'#397eaa')+box(-9,-1,4,2,'#b7eeec')+box(5,-1,4,2,'#b7eeec')
      +box(-2,-6,4,2,'#d4f1ef')+path('M-2-2h5v2H2v2H1v3h-2V1h1v-1h1v-.5h-3z','#ecfffc')+'</g>');
    const coin=group(36,21,'<g class="sale-coin">'
      +path('M-3-5h6v1h1v1h1v6H4v1H3v1h-6V4h-1V3h-1v-6h1v-1h1z','#d8862f')
      +path('M-2-5h4v1h1v1h1v5H3v1H2v1h-4V3h-1V2h-1v-5h1v-1h1z','#ffcf59')
      +box(-1,-3,2,5,'#c27a2e')+box(-3,-3,1,3,'#fff2b5')+'</g>');
    const football=group(30,40.5,'<g class="pitch-ball"><g class="spinning">'+group(-3.65,-3.65,ballArt(),.365)+'</g></g>');
    const saleSpark=group(36,21,'<g class="sale-flash">'+flash(-5,-6,.47,'#ffe9a3')+flash(7,3,.38,'#ffb964')+'</g>');
    return stagePicture('match','Oscar passes a football to a teammate, unpacks a shirt and sells it to him.',
      '0 0 158 46',town+group(10,2.4,spriteBody('child','valencia'))+teammate(111,true)+teammate(94)
      +parcel+football+top+coin+saleSpark);
  }


  function vignette(entry) {
    const {environment:env,character:role,achievement}=entry;
    let art='',extra='';
    if(env==='closing')return closingScene();
    if(env==='valencia')return firstSale();
    if(['newyork','barcelona','dubai','drive'].includes(env))art=city(env);
    if(env==='newyork')extra=boarding();
    if(env==='intern')art=internships(entry.route);
    if(env==='store')art=rack();
    if(['desk','newsletter','documents','tools'].includes(env))return workbench(role,env);
    if(['system','projects'].includes(env))art=workflow(env);
    if(['podcast','network','partners','community','spain'].includes(env))art=people(env);
    if(env==='letter')art=admission();
    if(env==='manager'||env==='senior')extra=promotion(achievement);
    if(['paths','choose'].includes(env)){
      const choice=env==='choose';
      extra=`<div class="routes ${choice?'selected':''}"><div><small>Path 01</small><span>Berkeley Haas <em>/ Silicon Valley</em></span></div>
        <div><small>Path 02</small><span>Factorial <em>/ Barcelona</em></span></div></div>`;
    }
    return `<div class="stage">${player(role,env)}${svg('0 0 260 100',art,'environment').replace('<svg ','<svg preserveAspectRatio="xMinYMax meet" ')}${extra}</div>`;
  }
  return {start,vignette};
})();
