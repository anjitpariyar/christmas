// The stylesheet, injected once. Public knobs are the --xmas-* properties;
// the --xm-* ones are set from JS options and act as their defaults.
export const STYLESHEET = `
.xm-layer{position:fixed;inset:0;pointer-events:none;overflow:hidden;contain:strict;
z-index:var(--xmas-z,var(--xm-z,9000));opacity:var(--xmas-opacity,var(--xm-opacity,1));
color:var(--xmas-ink,var(--xm-ink,currentColor));--s:var(--xmas-scale,var(--xm-scale,1))}
.xm-layer>*{position:absolute}
.xm-layer svg{display:block;overflow:visible}
.xm-defs{position:absolute}
.xm-still,.xm-still *{animation:none!important}

.xm-snow{inset:0;z-index:10}
.xm-snow i{position:absolute;top:0;width:calc(var(--size)*var(--s));height:calc(var(--size)*var(--s));border-radius:50%;
background:var(--xmas-snow,#fff);box-shadow:0 0 3px rgba(40,60,90,.5);animation:xm-fall linear infinite}
.xm-snow .xm-crystal{background:none;box-shadow:none;border-radius:0;color:var(--xmas-snow,#fff)}
.xm-crystal svg,.xm-glint svg,.xm-holly svg,.xm-sleigh svg,.xm-drifts svg,.xm-tree svg,.xm-presents svg,.xm-snowman svg{width:100%;height:100%}
@keyframes xm-fall{0%{transform:translate3d(0,-4vh,0) rotate(0)}
25%{transform:translate3d(calc(var(--wind)*.25 + var(--sway)),24vh,0) rotate(calc(var(--spin)*.25))}
50%{transform:translate3d(calc(var(--wind)*.5 - var(--sway)),50vh,0) rotate(calc(var(--spin)*.5))}
75%{transform:translate3d(calc(var(--wind)*.75 + var(--sway)),76vh,0) rotate(calc(var(--spin)*.75))}
100%{transform:translate3d(var(--wind),104vh,0) rotate(var(--spin))}}

.xm-sparkle{inset:0;z-index:11}
.xm-sparkle i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;opacity:0;
background:radial-gradient(circle,#fffbe8 0 35%,rgba(255,214,90,.9) 36% 55%,transparent 70%)}
.xm-sparkle .xm-mote-star{border-radius:0;width:12px;height:12px;left:-6px;top:-6px;background:#ffd968;
clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}

.xm-stars{inset:0;z-index:1}
.xm-stars i{position:absolute;width:var(--size);height:var(--size);border-radius:50%;background:#fff4c8;
box-shadow:0 0 6px 1px rgba(255,214,110,.7);animation:xm-twinkle ease-in-out infinite alternate}
.xm-stars .xm-glint{background:none;box-shadow:none;color:#ffd968;filter:drop-shadow(0 0 4px rgba(255,205,80,.85))}
@keyframes xm-twinkle{from{opacity:.25;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
.xm-meteor{z-index:1;width:calc(150px*var(--s));height:2px;border-radius:2px;transform-origin:0 50%;
background:linear-gradient(90deg,#fffbe6,rgba(255,236,190,.55) 30%,transparent);animation:xm-streak 1.3s ease-out forwards}
@keyframes xm-streak{0%{opacity:0;transform:rotate(var(--tilt)) translateX(0)}15%{opacity:1}
100%{opacity:0;transform:rotate(var(--tilt)) translateX(-38vw)}}

.xm-sleigh{left:0;top:0;z-index:2;width:calc(clamp(150px,30vw,250px)*var(--s));aspect-ratio:360/96;animation:xm-east 12s linear forwards}
.xm-west{animation-name:xm-westward}
.xm-west svg{transform:scaleX(-1)}
@keyframes xm-east{0%{transform:translate(-105%,var(--y0))}50%{transform:translate(calc(50vw - 50%),var(--ym))}100%{transform:translate(100vw,var(--y1))}}
@keyframes xm-westward{0%{transform:translate(100vw,var(--y0))}50%{transform:translate(calc(50vw - 50%),var(--ym))}100%{transform:translate(-105%,var(--y1))}}
.xm-dust path,.xm-nose,.xm-twinkle{animation:xm-flicker .9s ease-in-out infinite alternate}
@keyframes xm-flicker{from{opacity:.2}to{opacity:1}}

.xm-garland{top:0;left:0;z-index:4}
.xm-lights{top:0;left:0;z-index:5}
.xm-halo{animation:xm-glow 3s ease-in-out infinite alternate}
.xm-dim{opacity:0;animation:xm-fade 3s ease-in-out infinite alternate}
@keyframes xm-glow{from{opacity:1}to{opacity:.2}}
@keyframes xm-fade{from{opacity:0}to{opacity:.42}}
.xm-chase .xm-halo{animation:xm-chase-glow 1.4s linear infinite}
.xm-chase .xm-dim{animation:xm-chase-fade 1.4s linear infinite}
@keyframes xm-chase-glow{0%,45%{opacity:1}55%,100%{opacity:.1}}
@keyframes xm-chase-fade{0%,45%{opacity:0}55%,100%{opacity:.48}}

.xm-holly{top:0;left:0;z-index:6;width:calc(clamp(70px,12vw,130px)*var(--s));aspect-ratio:1}
.xm-holly.xm-mirror{left:auto;right:0;transform:scaleX(-1)}

.xm-baubles{inset:0;z-index:3}
.xm-bauble{position:absolute;top:0;--w:calc(clamp(26px,3.6vw,40px)*var(--s));width:var(--w);margin-left:calc(var(--w)/-2)}
.with-garland .xm-bauble{top:calc(12px*var(--s))}
.xm-swing{transform-origin:50% 0;animation:xm-pendulum ease-in-out infinite alternate}
.xm-thread{display:block;margin:0 auto;width:1.5px;height:var(--len);background:currentColor;opacity:.6}
.xm-bauble svg{width:100%;height:auto;margin-top:-3px}
@keyframes xm-pendulum{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}

.with-drifts{--ground:calc(clamp(34px,7vh,80px)*var(--s)*.38)}
.xm-drifts{left:0;right:0;bottom:0;z-index:7;height:calc(clamp(34px,7vh,80px)*var(--s));animation:xm-settle 1.4s ease-out both}
.xm-drifts i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;
box-shadow:0 0 4px 1px rgba(190,225,255,.9);animation:xm-twinkle 2.6s ease-in-out infinite alternate}
@keyframes xm-settle{from{transform:translateY(100%)}to{transform:none}}

.xm-tree{left:2vw;bottom:var(--ground,0px);z-index:8;width:calc(clamp(70px,14vw,150px)*var(--s));aspect-ratio:120/160}
.xm-topper{transform-box:fill-box;transform-origin:center;animation:xm-pulse 2.4s ease-in-out infinite}
@keyframes xm-pulse{50%{transform:scale(1.18)}}
.xm-presents{left:2vw;bottom:calc(var(--ground,0px) - 2px);z-index:9;width:calc(clamp(56px,10vw,112px)*var(--s));aspect-ratio:130/92}
.with-tree .xm-presents{left:calc(2vw + clamp(70px,14vw,150px)*var(--s)*.82)}
.xm-wiggle{transform-origin:37px 36px;animation:xm-wiggle 7s ease-in-out infinite}
@keyframes xm-wiggle{0%,84%,100%{transform:none}87%{transform:rotate(-6deg)}90%{transform:rotate(5deg)}93%{transform:rotate(-3deg)}}
.xm-snowman{right:3vw;bottom:calc(var(--ground,0px) - 4px);z-index:8;width:calc(clamp(60px,11vw,110px)*var(--s));aspect-ratio:100/130}
.xm-wave{transform-origin:67px 62px;animation:xm-wave 6s ease-in-out infinite}
@keyframes xm-wave{0%,58%,100%{transform:none}66%{transform:rotate(-16deg)}74%{transform:rotate(6deg)}82%{transform:rotate(-12deg)}90%{transform:rotate(2deg)}}
.xm-hat{transform-origin:66px 23px;animation:xm-tip 9s ease-in-out infinite}
@keyframes xm-tip{0%,78%,100%{transform:none}84%,90%{transform:translateY(-3px) rotate(-14deg)}}
.xm-blink{transform-origin:50px 33px;animation:xm-blink 4.6s infinite}
@keyframes xm-blink{0%,95%,100%{transform:none}97%{transform:scaleY(.1)}}
.xm-scarf{transform-origin:57px 50px;animation:xm-flutter 2.2s ease-in-out infinite alternate}
@keyframes xm-flutter{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
`;
