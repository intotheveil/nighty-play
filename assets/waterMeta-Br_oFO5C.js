import{M as e,P as t,b as n,j as r,lt as i,ut as a}from"./index-DiGG_5Il.js";var o=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,s={s:`sieve`,j:`jar`,c:`cork`,k:`key`,g:`great`,i:`ice`,w:`spring`,b:`scales`,m:`mill`,"^":`crown`};function c(e,t,n){return e.findIndex(e=>e.y===n&&(e.x===t||e.mod===`great`&&e.x+1===t))}function l(e){return e.mod===`great`?[[e.x,e.y],[e.x+1,e.y]]:[[e.x,e.y]]}function u(e,t){let n=[];for(let[r,a]of l(t))for(let[t,o]of i(r,a)){let r=c(e,t,o);r>=0&&!n.includes(r)&&n.push(r)}return n}function d(e,t,n,r,i,c){let l=[],d=new Map;for(let t of i.trim().split(`
`)){let[n,...r]=t.trim().split(/\s+/),i=Number(n.replace(`:`,``));r.forEach((t,n)=>{if(t===`.`)return;if(t===`=`){let t=l[l.length-1];if(!t||t.mod!==`great`||t.y!==i||t.x+1!==n)throw Error(`W${e}: "=" at ${n},${i} does not follow a great bowl`);return}let c=/^(?:(\d{1,2})\/(\d{1,2})|\*(\d))([LR])?(s|j|c|k|g|i|w|b|m|\^|y\d)?$/.exec(t);if(!c||!a(n,i))throw Error(`W${e}: bad cell "${t}" at ${n},${i}`);let u=c[3]!==void 0,f=Number(u?c[3]:c[2]),p=u?0:Number(c[1]),m=c[5],h=m===`g`;if(!(u?f>=1&&f<=5:h?f>=8&&f<=12&&p<f:f>=3&&f<=6&&(m===`j`?p<=f:p<f)))throw Error(`W${e}: "${t}" is out of range`);if(m!==void 0&&(m===`k`||m===`^`)!==u)throw Error(`W${e}: "${t}": the suffix does not fit the piece`);if((m===`c`||m===`i`)&&p!==0)throw Error(`W${e}: a corked or ice bowl starts dry ("${t}")`);if(m===`m`&&(p!==0||f!==3))throw Error(`W${e}: a mill is written 0/3 ("${t}")`);if(h&&(!a(n+1,i)||r[n+1]!==`=`))throw Error(`W${e}: a great bowl at ${n},${i} needs "=" in the cell to its right`);let g={id:o[l.length],kind:u?`flower`:`bowl`,cap:f,fill0:p,lean0:c[4]===`R`?`R`:`L`,x:n,y:i,out:[]};m&&(g.mod=s[m]??`yoke`,g.mod===`yoke`&&d.set(m,[...d.get(m)??[],l.length])),l.push(g)})}for(let e of l)e.out=u(l,e);for(let[t,n]of d){if(n.length!==2)throw Error(`W${e}: yoke ${t} needs exactly two bowls`);l[n[0]].mate=n[1],l[n[1]].mate=n[0]}if(l.some(e=>e.mod===`sieve`&&e.out.length!==2))throw Error(`W${e}: a sieve needs two lower neighbours`);if(l.filter(e=>e.mod===`key`).length>1)throw Error(`W${e}: one lily key at most`);if(l.some(e=>e.mod===`cork`)&&!l.some(e=>e.mod===`key`))throw Error(`W${e}: corks need a lily key`);let f=l.filter(e=>e.mod===`spring`).length;if(f>1)throw Error(`W${e}: one spring at most`);if(f>0&&r>0&&r<=f+1)throw Error(`W${e}: a spring needs a basin price over ${f+1}`);let p=l.filter(e=>e.mod===`scales`);if(p.length>2)throw Error(`W${e}: two scales at most`);let m=new Set;for(let t of p){if(t.out.length!==2)throw Error(`W${e}: a scales needs two lower neighbours`);for(let n of t.out){let t=l[n];if(t.kind!==`bowl`||t.mod===`mill`)throw Error(`W${e}: a scales' lower neighbour must be a bowl, not a flower or a mill`);if(m.has(n))throw Error(`W${e}: two scales share a partner`);m.add(n)}let n=l[t.out[1]].fill0<l[t.out[0]].fill0?`R`:`L`;if(t.lean0!==n)throw Error(`W${e}: the scales at ${t.x},${t.y} must lean ${n} (the lighter lower bowl, a tie to the left)`)}if(l.filter(e=>e.mod===`mill`).length>1)throw Error(`W${e}: one mill at most`);let h=l.filter(e=>e.mod===`crown`),g=l.filter(e=>e.kind===`flower`).length,_=g;if(h.length){if(_=g-h.length,h.length>2||_<2)throw Error(`W${e}: a crown board has 1-2 crown flowers and at least 2 others`);let t=Math.min(...l.filter(e=>e.kind===`flower`).map(e=>e.y));if(l.some(e=>e.kind===`flower`&&e.y===t!=(e.mod===`crown`)))throw Error(`W${e}: the crown flowers (^) are exactly the flowers of the highest flower row`)}if(c!==void 0&&!(Number.isInteger(c)&&c>=1&&c<=_))throw Error(`W${e}: goal ${c} of ${_} flowers`);let v={n:e,name:t,hops:n,B:r,pieces:l};return c!==void 0&&(v.goal=c),v}d(1,`Tip it`,2,0,`
    4: . . 3/4 . .
    5: . *3 . .`),d(2,`The other side`,4,0,`
    3: . 2/4 . .
    4: . . 3/4L . .
    5: . *3 *2 .`),d(3,`One too many`,2,0,`
    2: . . 2/4 . .
    3: . 2/3 . .
    4: . . 2/4 . .
    5: . *3 . .
    6: . . *3 . .`),d(4,`Which first`,3,0,`
    2: . . 5/6R . .
    3: . 1/3R 4/5R .
    4: . 3/6R *2L 2/5R .
    5: . *2R *5L .`),d(5,`Twins`,4,0,`
    2: . 4/6R . 2/4L .
    3: . 2/4L 1/3R .
    4: . 2/3L *4R 2/5R .
    5: . *4L *4L .`),d(6,`Five to feed`,5,0,`
    2: . 4/6L 3/4R 4/5L .
    3: . 3/5L 5/6R .
    4: . *2L 3/4R *5R .
    5: *2R 1/4L 1/6L *2R
    6: . . *5L . .`),d(7,`Save the top`,4,0,`
    1: . 4/5R 4/5R .
    2: . 3/5L 1/3L 2/4R .
    3: 2/6L *3L *3L 2/4L
    4: . 4/5L 3/5R 2/5R .
    5: . *4R *5L .`),d(8,`The basin`,4,8,`
    1: . 2/4L 2/3R .
    2: . 3/5L 3/5L 5/6R .
    3: *3R 2/3R 1/3L *3L
    4: . 1/3R *3R 4/6R .
    5: . 0/4R 0/3R .
    6: . *4L . *2L .`),d(9,`Full house`,6,0,`
    0: . 2/4L . 4/5L .
    1: 2/3R 3/4L 2/4L 3/6L
    2: 4/6L *3R 2/3L *2R 1/3R
    3: . 2/4L 2/4R .
    4: . 5/6L *3L 2/4R .
    5: *4L 0/6L 0/3L *2R
    6: . . *2R . .`),d(10,`The flood`,5,0,`
    0: . 4/6L 2/5R 5/6R .
    1: 2/4R 5/6L 3/6R 4/5R
    2: *2L 2/3L 3/5L 1/4R *4R
    3: 4/6L 4/5R 2/3L 2/5L
    4: . 5/6L *4L 2/3R .
    5: *2R 0/4L 0/5R *2R
    6: . *3L . *4R .`),[`A`,`B A B`,`A`,`C A`,`B C A`,`A B C E`,`A E B`,`A D B H`,`A D E P B`,`C D A E`].map(e=>e.split(` `));var f=[{id:501,name:`First tip`,slot:`normal`,hops:4,B:0,stars:{s2:1,s3:3},board:`
    1: 2/3L . . 3/5L
    2: 2/4L . . *2L .`},{id:502,name:`Lean left`,slot:`normal`,hops:6,B:0,stars:{s2:1,s3:2},board:`
    0: . 3/4L . 4/5L .
    1: . 2/4R 3/4R .
    2: . *1L *2R 2/4L .
    3: . 3/4L *1L .
    4: . 2/3L . *5L .
    5: . *5L . .`},{id:503,name:`Over the brim`,slot:`normal`,hops:6,B:0,stars:{s2:1,s3:2},board:`
    0: . . . 4/5L 5/6L
    1: . 4/5L . *4L
    2: . 2/5L . 4/6L .
    3: . 4/6R . 3/4L
    4: . *2L *4L . *3L`},{id:504,name:`Two sips`,slot:`normal`,hops:5,B:0,stars:{s2:1,s3:2},board:`
    0: . 3/4L . . .
    1: 4/6L 3/4L . .
    2: . *5R . . .
    3: 3/5L 2/3L . .
    4: . *4R . . .
    5: *3L *3L . .`},{id:505,name:`Down the drain`,slot:`hard`,hops:6,B:0,stars:{s2:1,s3:1},board:`
    1: 2/4L 2/5L 4/5L .
    2: . 2/5L 4/5R . .
    3: 4/5L *2R 4/6L .
    4: . 3/4L 2/4R . .
    5: *3L *3L *3L .`},{id:506,name:`Pay day`,slot:`relief`,hops:5,B:8,stars:{s2:2,s3:4},board:`
    0: . . 4/6L . 2/3L
    1: . 2/4L . 5/6L
    2: . *3L 2/3L *2L .`},{id:507,name:`Rain barrel`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    0: 3/6L 3/6R . . .
    1: 3/6L 2/5L 2/3L 2/4R
    2: 4/5L *2L . 4/5L *1L
    3: . *5L *3L .`},{id:508,name:`Gutter song`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    1: . . . 2/5R
    2: 2/3L 2/3L . 2/4L 3/4L
    3: 3/6L . . *2R
    4: 4/6L *1L . *2L *1L`},{id:509,name:`Puddle jump`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: . . 2/3L 2/3L .
    1: 2/3L *1L 3/5R 3/5L
    2: . 4/5L 3/4L 3/4L .
    3: *4L *5L 4/5L *4L`},{id:510,name:`Hollow crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . . . 2/3L .
    1: 1/3L 3/5L 2/3L .
    2: . *1L . 4/6L .
    3: *2L 3/4L *3L .
    4: . 3/5R . 4/5L .
    5: *4L 2/4L . *2L`},{id:511,name:`Dripstone`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/6R . 4/6L .
    1: 4/5L 4/5L 4/5L .
    2: . *4R . 2/3L .
    3: *2L *3L . *3L`},{id:512,name:`Overflow row`,slot:`normal`,hops:4,B:8,stars:{s2:2,s3:4},board:`
    1: . . 4/5L .
    2: . . 2/4L . .
    3: . *1L . .
    4: . . 3/4L . .`},{id:513,name:`Water butt`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    1: 3/5L . . .
    2: . 2/5L . 4/6L 3/6L
    3: . . . 2/4R
    4: 4/5L 2/6L . *4L *3L
    5: *2L . . 4/5L`},{id:514,name:`Rivulet`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    1: . 2/4L 2/4L 3/6L
    2: . 3/4L . 2/6L .
    3: *2L 2/4L 3/4L *2L
    4: . *4L 3/5L *1L .`},{id:515,name:`Cistern`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 2/5L 4/5L . . .
    1: 1/3L . 3/4L 2/4L
    2: 3/6L *2L . *5L .
    3: 2/4R . . 2/3L
    4: *3L 3/4L . . .`},{id:516,name:`Downspout`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: 2/3L . . 4/5L .
    1: 3/6R . *2L .
    2: *1L 3/5L . 3/4L .`},{id:517,name:`Mossy steps`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    1: . . . 4/5L
    2: . 4/5L . . 4/5L
    3: 3/6R . . 3/4R
    4: 3/5L 3/4L . *1L *4L
    5: 4/6L . . *2L`},{id:518,name:`Spring cleaning`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: 2/5L . 5/6L 3/4L .
    1: 3/5R . 2/3L .
    2: 2/4L 2/6L . 2/4L .
    3: *2L . 2/5L .
    4: *1L *2L 1/3L *4L .`},{id:519,name:`Brook bend`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . . 2/4L 3/4L .
    1: . 3/4L 3/4L .
    2: . 4/5L 2/3L 3/6L .
    3: . *2L 3/4L .
    4: . *2L *3L *2L .
    5: . 3/5L *2L .`},{id:520,name:`Trickle Hollow`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/5L 3/4L . .
    1: . 4/6L . 5/6L
    2: . . *5L 1/3L .
    3: . 2/3L . 3/4L
    4: . . *4L 4/6L *3L
    5: . *4L . 4/5L`},{id:521,name:`Sieve me`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    2: 2/3L 5/6Rs . 2/5L .
    3: *2L *2L . 3/4L`},{id:522,name:`Half and half`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/4Ls 3/4L . .
    1: 3/5L 2/4R . .
    2: *2L *3L *2L 4/6Rs .
    3: . . *1L 2/4L`},{id:523,name:`Colander`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    1: . . 1/3Ls .
    2: . 3/5Ls 3/5L 3/5Rs 3/6L
    3: 2/5L 2/3R *1L 3/5L
    4: 4/6L *3L *4L . *3L`},{id:524,name:`Spray`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    1: . 2/3L . .
    2: . 4/6Rs 3/4Ls . .
    3: *2L 2/3L 3/4R .
    4: 4/6L *3L 2/3R 4/6Ls .
    5: *2L *3L *5L *1L`},{id:525,name:`Fine mist`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/3R 3/5L . .
    1: 4/5Ls *2R . .
    2: 2/5L *4R 5/6Rs . 3/4L
    3: 2/3L 2/4Rs 4/6L 2/4L
    4: 4/5L *3L *3L . *3L`},{id:526,name:`Splash zone`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 1/3L 2/3L 2/3Ls 2/4L
    1: . *3L 1/3Rs 3/4L
    2: . . *1L *4L .`},{id:527,name:`Cascade`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    1: . 4/5L . .
    2: . 2/3R . . .
    3: 5/6Rs 5/6Rs 2/4Rs 3/4L
    4: *3L *3L *1L 4/5L .`},{id:528,name:`Fanlight`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    2: . . 4/6L 3/4L .
    3: . 2/3Rs . 2/4R
    4: . 2/4Ls *1L *3L 2/4L
    5: *2L 2/4L . *1L`},{id:529,name:`Peacock falls`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    1: . . 2/3L .
    2: . . 2/3L . .
    3: . 4/6R *2L 4/6L
    4: . 3/5Ls 4/6Rs 1/3R .
    5: *1R 4/6L *3L *1R
    6: 3/4L 3/6L . 3/4L *4L`},{id:530,name:`Sieve crown`,slot:`superhard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: 3/4L 3/5Rs 2/3Rs 4/5Rs 2/5L
    1: 3/5L *2L 4/6L 2/5L
    2: 2/4L *5L . *3L .
    3: 2/4L . 2/5L .
    4: . *2L *1L . .`},{id:531,name:`Rainbow spray`,slot:`relief`,hops:5,B:8,stars:{s2:2,s3:4},board:`
    0: 2/4L 4/5L 3/6L 4/5Rs 3/5L
    1: 3/5Rs . 2/4Rs *1L
    2: 3/6L *4L 3/4L *3L .
    3: . *2L . .`},{id:532,name:`Sieve and basin`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    1: . 3/4Ls 2/4Rs .
    2: . *2L *2L 2/5L .`},{id:533,name:`Watering can`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/4L 4/5L .
    1: . 3/6Rs . 4/5R
    2: 2/4L 3/6Rs *3L *3L 1/3L
    3: 3/4L *3L . .`},{id:534,name:`Waterfall steps`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 2/4Ls . .
    1: 2/4Rs 4/5L 4/6R 3/5R
    2: 3/4L *1L *1L 3/4L *3L`},{id:535,name:`Drizzle`,slot:`hard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: 2/3L 2/3R 5/6R 4/6Rs .
    1: 2/4Ls 2/4R 4/5R 4/5L
    2: 3/6L *4R *1L *2L .
    3: *3L *2L *2L .
    4: . 2/4L . . .
    5: . *3L . .`},{id:536,name:`Sprinkler`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    2: . 2/4L 3/6L . .
    3: 2/5Ls . *3L 4/6Ls
    4: *1L *2L . 2/3L 2/5L`},{id:537,name:`Fan palm`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . . 4/5L . .
    1: . . 4/6R .
    2: 3/6L . 2/6Rs 5/6R 3/5L
    3: *2L *3L 4/5L *1L`},{id:538,name:`Mist net`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    1: . 3/6L . .
    2: . *2L 3/4L . .
    3: 2/4L . 2/3R .
    4: 2/5L . *1L 2/3L .
    5: *4L *2L 2/4Ls 5/6Ls
    6: . *1L 3/5L *3L *2L`},{id:539,name:`Silver veil`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/5L 3/5Rs . .
    1: *2R 3/4Rs 4/5R .
    2: 3/5L 3/5R 3/6L 3/5L .
    3: 5/6R *2R . 3/5L
    4: *3L *1L *2L 2/4L .`},{id:540,name:`Fan Falls`,slot:`superhard`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    2: . 3/4L 4/6Rs 3/6R .
    3: 3/5R 4/5Ls 2/4L 3/5L
    4: *2L 3/5Ls *5L . 2/3L
    5: *3L *4L 4/6L *2L`},{id:541,name:`Tall jar`,slot:`normal`,hops:5,B:8,stars:{s2:2,s3:4},board:`
    0: . 2/3L 6/6Lj . .
    1: . *2L . .
    2: . . 2/4R . .
    3: . *1L 3/5L .`},{id:542,name:`Rain store`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/4R 4/6Lj . .
    1: 3/6L 1/3R . .
    2: . 4/5L *2L . .
    3: . 3/4L 4/6Rj .
    4: . . *1L 4/5L .
    5: . *2L 3/4Rj .
    6: . . *1L *3L .
    7: . . *2L *2L`},{id:543,name:`Storage jar`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: . 4/5Lj 3/4Lj 4/5L .
    1: 2/4L *2L 5/6Lj .
    2: . . 3/5L *2L 2/5L
    3: . *3L *1L 2/3R
    4: . . . 3/5L *3L
    5: . . *5L *2L`},{id:544,name:`Terrace beds`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: 1/3L 3/5R . . .
    1: 3/4L 4/5Lj . .
    2: . 3/5L *4L . .
    3: . *1L 4/6Rj .
    4: . . 4/6L 3/4R .
    5: . . *3L *1L`},{id:545,name:`Hold it`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/6L 2/5L 4/5L .
    1: . *1L 3/5Lj 3/5L
    2: 3/5L 4/5Rj 2/3R . .
    3: *3R 3/5L *5L .
    4: *3L *1L . . .
    5: *2L . . .
    6: 2/4L . . . .
    7: 4/6L . . .`},{id:546,name:`Pitcher`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/3L . . .
    1: 4/6Lj 3/4L . .
    2: . . *2L 2/5L .
    3: . . 1/3L .
    4: . . . 5/6Lj 2/3L
    5: . . *3L *4L`},{id:547,name:`Amphora`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: 5/6Lj 2/4Rs 3/5L . .
    1: *2L 4/6R . .
    2: . 5/6L *2L 6/6Lj .
    3: . 3/6L . 4/6L
    4: . . 2/3L *3L *3L`},{id:548,name:`Wine cellar`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/3L 3/4Ls .
    1: . . 4/5Rj 2/3L
    2: . 2/4Lj 3/5L 3/5L .
    3: . 2/5Rj *3L .
    4: 5/6L *3L *5L . .
    5: *5L 3/4L . .`},{id:549,name:`Slow release`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/4Lj 4/5Rs . .
    1: 3/4L *2L 3/5L .
    2: . *2L . 3/3Lj .
    3: . 3/5L *3L 3/6R
    4: . . 2/3L *2L 3/4Lj
    5: . . *4L *2L`},{id:550,name:`Jar crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . . 3/6Rs . 2/5L
    1: . 2/3L 4/5Rj 3/5L
    2: . *1L 3/4R 5/6Lj .
    3: 3/6L *3L *5L .
    4: . 2/3Rs 3/4L . .
    5: *3L *2L . .
    6: . 2/3L . . .
    7: 2/4L . . .`},{id:551,name:`Stepped garden`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . . 3/4L . .
    1: 3/4L 4/5Lj 1/3Rj .
    2: . *5L *1L 2/3L .
    3: . 4/5L *3L .
    4: . . . 3/6Lj .`},{id:552,name:`Jar and sieve`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/4Lj . 3/4L .
    1: *4L . 4/6Ls .
    2: . . 3/4L *2L .`},{id:553,name:`Flower pot`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: . . . 3/4L 3/4L
    1: . . . 4/6L
    2: . . 1/3Ls 4/6L .
    3: . 3/6L *4L .
    4: . *2L . . .
    5: 2/3Lj 3/3Lj . .
    6: *3L *4L . . .`},{id:554,name:`Ceramic row`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: 2/5L . 2/3L . .
    1: 3/4L 3/5Rs . .
    2: . *3L *2R 3/6L .
    3: . 2/4L 3/5L .
    4: . . . 2/4Lj 4/4Lj
    5: . . . *3R
    6: . . . *5L *3L`},{id:555,name:`Urn`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: . . . 3/6L 3/3Lj
    1: . . 4/5Lj *2L
    2: . . . 4/6L .
    3: . . 4/6L *2L
    4: . . 2/4R . .
    5: . 3/4Rs 3/5L .
    6: . *1L 2/3L . .
    7: . *2L *5L .`},{id:556,name:`Rice terraces`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/5Rs 2/4L . .
    1: 3/4L 5/5Lj . .
    2: . . *1L 3/6L .
    3: . 5/6Lj *5L .
    4: . . . *2L 2/4L
    5: . . . *3L
    6: . . . . 2/4L`},{id:557,name:`Pot shelf`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: 2/4L 2/3Ls 4/4Lj . .
    1: 3/4L 3/6Lj 1/3L .
    2: . 2/5L 3/4L . .
    3: . 2/3L *1R .
    4: . *3L *2L *2L .`},{id:558,name:`Overstock`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . . . 2/3R 2/4Lj
    1: . . 3/5R *2L
    2: . . 2/4R 5/5Rj .
    3: . 2/4Rs *3L 3/5L
    4: . 3/5L 3/4R *3L .
    5: . *2L 4/6L .
    6: . 5/6L *4L . .`},{id:559,name:`Garden wall`,slot:`hard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: . . 4/6L . 2/3L
    1: . . 2/3L 3/4L
    2: . . . 4/6Rs .
    3: . 4/4Lj *3R *3L
    4: . *3L 2/5L *3L .
    5: . 2/5R . .
    6: . 3/4Rj *2R . .
    7: *1L 2/6L *5L .`},{id:560,name:`Terrace Gardens`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6Rj 2/5L . .
    1: 4/6L *2R . .
    2: . 2/3L 2/4Lj 2/3L .
    3: . *1L *3R .
    4: . . *1L 2/5R .
    5: . . 2/3R 3/4Ls
    6: . . 2/4L *5L 3/6L
    7: . . . 3/4L`},{id:561,name:`Lily key`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    1: . 3/4L . 2/3R
    2: . 0/5Lc 3/4L 2/4L *2L
    3: . *4Lk . *2L`},{id:562,name:`Corked spring`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    1: . 2/3L 4/6L 1/3L
    2: . . *2L . 2/5L
    3: . 4/6L 0/6Rc 0/6Rc
    4: . . *2Rk 3/5R *2L
    5: . 3/5L 4/5L *3L`},{id:563,name:`Pull the cork`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    1: 2/5R 2/3L 2/5L 3/5L
    2: 2/3L 2/5L . 3/6L .
    3: 3/5L . *3L *1L
    4: *3L *1L . 3/4L .
    5: 0/3Lc . . *3L
    6: *2Lk . . 0/6Lc .`},{id:564,name:`Bottle neck`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 2/4L 5/6L 2/3L 3/6L .
    1: 3/5L . 3/5L .
    2: . 0/4Lc 0/5Lc . .
    3: 3/4R . *2L .
    4: *5Lk 3/4L *4L *2L .`},{id:565,name:`Wine press`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    1: 4/5L 3/4R . .
    2: 3/5L 4/6L 0/4Lc . .
    3: *5Lk 4/6R . .
    4: 3/4L 2/4L 0/5Rc . .
    5: *4L 4/6L *3L .
    6: 2/3L . 4/6L . .
    7: *1L *1L *2L .`},{id:566,name:`Shut gate`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: 3/5L 2/5L 4/5L 2/5R .
    1: 0/6Lc . 0/6Lc 1/3L
    2: . *3Lk . 0/6Lc .
    3: *2L . . *4L`},{id:567,name:`Lily pad`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    1: . . 5/6L 4/6Lj
    2: . 4/5Lj 3/5R 2/3R .
    3: . 0/5Lc 0/4Lc *4L
    4: . *3L . 2/3R .
    5: . *3Lk 1/3L 3/6L
    6: . *1L *3L . .`},{id:568,name:`Sluice`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/6L 3/5Lj 2/4L
    1: . *2L . 3/4R
    2: . 0/5Rc . 3/4L *5L
    3: 3/4L 3/4L . 1/3R
    4: . *2R . *1Lk 1/3L
    5: *1L *1L . 2/3L`},{id:569,name:`Wrong order`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    1: . 2/4L 2/4R 3/4Rj
    2: . . 2/4L 2/3L *2L
    3: . . . *3R
    4: . 5/6L 2/5L 0/4Lc 3/3Lj
    5: . *4Lk . 4/5R
    6: . 3/6L *2L *1L *2L`},{id:570,name:`Gatekeeper crown`,slot:`superhard`,hops:8,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/6R 2/6Lj 3/6L .
    1: 2/3L 3/6L . 0/6Lc
    2: . *3L . *1L 2/6L
    3: *2L . . *2L
    4: . 3/4L . *1L 3/6L
    5: *3L *2Lk . 3/5L
    6: . 2/4L . 4/6L *3L`},{id:571,name:`Spring door`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    1: 3/5L 4/6L 3/5L 3/5R
    2: . 0/5Lc . 3/4L *1L
    3: *3L . . 4/6L
    4: . 2/3L . 2/3L 4/5L
    5: 0/3Lc *1Lk . *3L`},{id:572,name:`Key and jar`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    1: . 3/4Lj 5/6L 2/3L
    2: 2/4L 0/5Lc . *2Lk .
    3: *3L . . .`},{id:573,name:`Cork row`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    1: . 4/6Ls 2/3L .
    2: 3/6L 0/6Lc *2L 2/4L .
    3: *2R . 2/3L .
    4: 5/6L *1L . 2/3L .
    5: 3/5L . 3/5Lj .
    6: *4L *1L 0/5Lc *1Lk .
    7: *3L . . .`},{id:574,name:`Locked spring`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/3Rs 2/4L 3/4Lj 2/3L
    1: 3/5L *1L . 3/4Rs
    2: . 4/5L . *4L 0/5Lc
    3: . *3Lk . 4/5L
    4: . *5L . . 4/5L`},{id:575,name:`Stopper`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    1: 3/4L . 3/6L 3/4L
    2: . 2/4L . 4/5Lj .
    3: *1R . *4L .
    4: 2/4Lj *2L . 2/4R .
    5: 2/4Ls . *3L 3/5L
    6: 0/4Lc *1Lk . *2L .
    7: 4/6L . *1L 0/5Lc`},{id:576,name:`Lily pond`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    1: 4/5L 4/6R 2/5R .
    2: . 4/6L *1L 2/3L .
    3: 2/3L . 0/6Lc .
    4: . *5Lk *2L . .
    5: *3L 3/4Lj 4/6L .
    6: . *2L 2/3L 3/4L .`},{id:577,name:`Water gate`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/3Rs 2/4L 5/5Lj 3/4L
    1: 3/6L 0/4Lc . 4/6Ls
    2: . 3/4R . 4/5L *4L
    3: *2L *5Lk . *1L
    4: . . . *1L .`},{id:578,name:`Key and fan`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    1: 2/4L 3/4Lj 2/4L .
    2: . 0/5Lc . *1Rk .
    3: . 3/5L 3/4L 2/3L
    4: . 3/4L . 4/5Rs .
    5: . 3/5L *2L *3L
    6: . *2L . *5L .`},{id:579,name:`Last cork`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    1: 4/5Lj 3/4L 4/6L 4/6Rs
    2: . 2/4L . 2/3L 3/6L
    3: 1/3L . . *5L
    4: . *3L . . 4/6L
    5: 0/6Lc *2L . *4R
    6: . *2L . 2/5L 3/5L
    7: *1Lk . . *5L`},{id:580,name:`Gatekeeper Springs`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 5/6Lj 4/5L 3/5L 2/4Rj .
    1: 3/4R . 5/6L 0/6Lc
    2: 3/5L 2/3L . *1L .
    3: 3/5Rs . *2L 4/6L
    4: 2/3L *4L . *3L .
    5: *4L . *3Lk *4L`},{id:581,name:`The yoke`,slot:`normal`,hops:4,B:8,stars:{s2:2,s3:4},board:`
    0: . 3/4Ry1 . 2/6Ly1 .
    1: 1/3L 4/6L 3/4L 4/6L
    2: . *1L . *3L .`},{id:582,name:`Two buckets`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: 2/3L 2/4R . . .
    1: 2/3Ry1 3/6L 2/3L 4/6L
    2: *2L 2/4L . *2L .
    3: . *4L 4/6L 2/5L
    4: . *1L . 2/3Ly1 .`},{id:583,name:`Seesaw`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 2/3L . . 4/5L 4/5L
    1: 2/3Ly1 . . *5R
    2: 2/3L *2L . 3/4L *3L
    3: 3/5R . . *2R
    4: 2/4L *2R . 3/4Ly1 4/5L
    5: 2/3L *1L 2/3L 2/3L`},{id:584,name:`Well pair`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: 4/5Ly1 . . . 3/4L
    1: 2/3L . . 2/4L
    2: 1/3L *4L . 3/5L .
    3: 3/5Ry1 . . *1L
    4: 2/6L *4L . 3/4L *3L`},{id:585,name:`Balance pole`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: 3/4L 3/5L . 3/5L .
    1: 4/5L . . 2/4Ry1
    2: 1/3L 1/3R . 4/5Ry1 2/4L
    3: *2L 2/3L *3L 3/4L
    4: *5L *3L . . *3L`},{id:586,name:`Milk maids`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: 4/6L . . 2/5L 4/6Ly1
    1: *3L 4/5L 2/5L 2/4R
    2: 3/5Ly1 *1L . *2L *3L`},{id:587,name:`Yoke and cork`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: 2/3L 3/4Ly1 . 2/5L 3/4L
    1: 2/4Ry1 0/4Lc . 2/3L
    2: *1L 2/3R . *2L .
    3: *3Lk *1L 2/5L .`},{id:588,name:`Twin taps`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: 2/4L 3/5L . . .
    1: 3/6L . . .
    2: *1L . . 3/5R 3/6Ly1
    3: 3/6R . 4/5Ly1 0/6Lc
    4: *1L *3Lk . *4L *3L`},{id:589,name:`Pair of jars`,slot:`hard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: 2/3L 2/5L . 4/6L .
    1: *3L . 3/5L .
    2: 2/4L 0/6Lc . 4/6R .
    3: 3/5Ly1 . *3L 0/4Lc
    4: *3L *3L . 1/3R .
    5: . . *1L 2/5L
    6: . 3/5Ly1 . *3R .
    7: *2L . *3Lk 3/6L`},{id:590,name:`Yoke crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 3/6L . . .
    1: 2/4L . . 4/6L
    2: 3/5Ly1 . . 3/5Ly1 0/6Lc
    3: 3/4R . . 0/6Rc
    4: *1L 3/6L . 0/4Lc 4/6L
    5: *2L . . *4Lk
    6: *4L *1L . 3/5L *3L
    7: . . . *4L`},{id:591,name:`Oxen`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/6L . . .
    1: . 2/4Ly1 2/3L .
    2: 1/3L 4/5Ly1 . 2/5L .
    3: 3/5R . *2L .
    4: *1L *1L . *2L .`},{id:592,name:`Yoke and sieve`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/4L . . .
    1: . 0/6Lc 4/5Ly1 .
    2: . . . *1L .
    3: 5/6Ly1 2/4L *3Lk .
    4: . *2L . . .`},{id:593,name:`Double bucket`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: . . . 2/4L .
    1: 2/3R 2/3L 0/4Lc .
    2: 3/6Ly1 2/3Ly1 . 3/5Lj .
    3: *3L *3L *2L *2Rk
    4: *2L . . 4/5L 3/6L`},{id:594,name:`Counterweight`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/3Ry1 . . .
    1: 4/6L *2Lk 4/5Ly1 .
    2: 5/5Lj . . 0/3Lc .
    3: *3L . 4/6L .
    4: *2L 2/5R . 2/4R .
    5: *2L 2/3L 2/3L 1/3L`},{id:595,name:`Pulley`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/3L . . .
    1: 3/5Lj . 2/4L .
    2: . 2/4L . 4/6Lj .
    3: *2Lk *2L 2/5L .
    4: . 3/4R . *2L .
    5: 2/3Ly1 *4L 0/4Lc .
    6: . 2/3Ry1 . *1L .
    7: *2L 2/3L 3/4L .`},{id:596,name:`Twin springs`,slot:`relief`,hops:6,B:8,stars:{s2:2,s3:4},board:`
    0: . 2/6Ly1 . 1/3L .
    1: 3/6L 0/5Lc 3/4L .
    2: . 3/5R . . .
    3: *2L 3/4L 4/6L .
    4: . *3Rk . 3/4Ly1 .
    5: 3/4L *1L *3L .`},{id:597,name:`Pendulum`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 3/6L 3/6R . . .
    1: 3/3Lj 3/6Lj 2/4L .
    2: . 0/5Lc . 4/5L .
    3: *2R 2/4Ly1 1/3L 2/3L
    4: *3L *1L . 2/4L .
    5: 2/3L *3Lk 2/3Ly1 *4L`},{id:598,name:`Wishing wells`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 4/5L 3/5L . . .
    1: 3/4R . . 3/4L
    2: *4L 3/4L . . 3/5L
    3: . *4L 4/6Lj *3R
    4: 4/6Ly1 0/4Lc . 2/4L 4/6Lj
    5: *3L . *3Lk 1/3Ry1
    6: *2L *2L . 2/4L *5L`},{id:599,name:`Mirror pool`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 3/5L 2/4L . . .
    1: *3R . 4/5L 2/4L
    2: 2/4Ly1 0/5Lc . 3/4Ly1 .
    3: *2L . *5Lk .
    4: . *2L . 4/5Lj .
    5: 5/6L . 2/3L 2/5L
    6: 4/5L . . *5L .`},{id:600,name:`Twin Wells`,slot:`superhard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: 3/5L 3/4R . . .
    1: *2R 4/5L . 4/6L
    2: 0/4Lc *5R . 3/4Ly1 2/4L
    3: 1/3L 2/5Ly1 4/5Lj 0/3Lc
    4: . *3L . 3/5L *1L
    5: . *3L 4/6L *4Lk`}],p=[{id:601,name:`The great bowl`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . . 3/4L . .
    1: . . 8/12Lg =
    2: . 2/3L . *1L *2L
    3: . 3/4L . *5L`},{id:602,name:`Big dipper`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6L 2/4R 3/4L .
    1: . *2R 3/5L .
    2: . 3/5R *2L . .
    3: 3/4L 2/3R . 2/4L
    4: . *1L 5/12Lg = .
    5: . 2/3L *2L .`},{id:603,name:`Three spouts`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: . . 4/5L . .
    1: . *2L . .
    2: . 7/9Rg = . .
    3: . 2/3R *1L .
    4: . 3/4L 4/5L 3/4L .
    5: . 2/4L . .
    6: . 2/4L 3/4L . .
    7: . *5L *3L .`},{id:604,name:`Cauldron`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . . 3/6R 4/6L .
    1: . 2/4L *3L 2/5L
    2: . . 8/12Lg = .
    3: . *2L 3/4L *2L
    4: . . 1/3R . .
    5: . 3/4L *4L 2/3L
    6: . . *3L 2/5L .`},{id:605,name:`Giant steps`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/5L 2/3L 3/4L .
    1: 7/9Rg = 2/4R 2/4R
    2: 3/5L 2/3L *2L 2/4L 2/3L
    3: 2/3L *3L *2L *3L
    4: . *3L *2L *3L .
    5: . 2/3L 4/5L .`},{id:606,name:`Pond life`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/4L . .
    1: 3/6L . 2/5R .
    2: . 3/5L 2/5L 2/3L .
    3: *5L 7/12Rg = .
    4: . *1L 2/4L *1L .
    5: . *2L . .`},{id:607,name:`Round the giant`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    0: . . 2/3L . .
    1: . 7/12Rg = .
    2: . 3/4Rj 1/3L *1R .
    3: *2L *3L 2/5L 5/6L
    4: . . 2/4Lj *2L .
    5: . *2L 2/5L .`},{id:608,name:`Washtub`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/4Ly1 . .
    1: . *1R . .
    2: . 3/6L 2/5L 2/4Ly1 .
    3: 2/3L 5/9Rg = .
    4: . 1/3R *1L *2L .
    5: *2L 3/5L . 4/6L
    6: . . *2L 4/5L .`},{id:609,name:`Brimming over`,slot:`hard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: . . . 3/5L .
    1: . 4/6Lj 6/9Rg =
    2: . *1L 3/3Lj 3/5R 2/4L
    3: . . 2/5R *4L
    4: . 2/4L *2L 4/6L *3L
    5: . *3L . *3L
    6: . . 4/5L *4L .`},{id:610,name:`Giant crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/4L 3/5L .
    1: 7/11Lg = . 2/3L
    2: . *3L *2L 1/3R .
    3: *1L . 4/5L 2/4L
    4: . 3/4Ly1 3/4Ly2 3/5L .
    5: *3L 4/6Ry1 3/4R *1L
    6: . 1/3Ly2 *4L *2L .`},{id:611,name:`Village well`,slot:`relief`,hops:6,B:8,stars:{s2:2,s3:4},board:`
    0: . . 2/3L . .
    1: . . 3/4L .
    2: . . 2/4L 4/5L .
    3: . 5/8Rg = .
    4: . 2/4L *4R . .
    5: . *3L 2/3L .
    6: . *3L *2R . .
    7: . 2/5L *2L .`},{id:612,name:`Giant and jar`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/5L 3/5Ly1 .
    1: 2/3L 6/8Lg = 4/6L
    2: . 5/6Ly1 *2L . .
    3: . *3L . .`},{id:613,name:`Rain tank`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: 3/4L 3/5Rs 3/5Ls 5/6L .
    1: 4/6L 3/5L 4/5L .
    2: . *2L 5/9Rg = .
    3: *4L . *2L *1L
    4: . . . *2L .`},{id:614,name:`Reservoir`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: . . 2/3R 1/3L .
    1: . 2/3R 5/11Rg =
    2: . 4/6L *4L 3/4L *2Lk
    3: *1L . 1/3L *1R
    4: . . *2L 3/5L 0/6Lc
    5: . 4/5L . *3L`},{id:615,name:`Mill pond`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 1/3L 2/4Ls . .
    1: 2/5L 4/6L 2/3L .
    2: 6/12Rg = . 4/6L .
    3: *5L *3R 3/4Ls .
    4: 4/6L 3/5L *2L *3L .
    5: *1L 3/5L . .`},{id:616,name:`Bathhouse`,slot:`relief`,hops:8,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/5L 2/4L . .
    1: *3L 5/10Lg = 3/4L
    2: . 3/5L . *3Lk .
    3: 3/6L . 0/6Lc .
    4: 3/5L . . *1L .`},{id:617,name:`Water tower`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6Ly1 3/5L . .
    1: 4/5Ly1 . 2/4L .
    2: 2/4L *2L . 2/3L .
    3: 2/3R . *2L .
    4: *3L 4/9Rg = . .
    5: *4L 4/5R *3L .
    6: . 2/3L 4/5L . .`},{id:618,name:`Font`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . . 4/6L . .
    1: . 6/8Rg = .
    2: . 3/6L 2/3L 3/4R .
    3: *1Lk . 0/6Lc *1L
    4: . 3/6L . 2/4L .
    5: 0/6Lc 0/6Rc . *3L
    6: . *2L *1L *4L .`},{id:619,name:`Deep end`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: . . 3/4L . .
    1: . 6/12Rg = .
    2: . *2L . 2/3R .
    3: 2/5L 2/4Ly1 *2R 4/6L
    4: . 4/6Ly1 2/4Ly2 *3L .
    5: *4L *4L 3/5R 2/3Ly2
    6: . 3/5L 3/4R *3L .
    7: . 2/4L *3L .`},{id:620,name:`Great Basin`,slot:`superhard`,hops:9,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/4L 2/3L 2/3L .
    1: . 4/10Rg = .
    2: . 3/5R 2/3L 4/4Lj .
    3: *1L *3L *2R *4L
    4: . . *1L 2/4L .
    5: 3/4L . *3L .
    6: . *1L 5/6Rj . .
    7: . 4/5L *2L .`},{id:621,name:`Pick your flowers`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},goal:2,board:`
    0: 3/4L . . . .
    1: *1L . . .
    2: 1/3L . . . 3/4L
    3: . 4/6L . 4/6L
    4: . . *3L . *5L`},{id:622,name:`Islands`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},goal:6,board:`
    2: 3/5L 3/5L 4/6L . 5/6L
    3: *3R 3/6R . *2L
    4: 3/4L *4R 5/6L . 4/5L
    5: 2/4R *3R . .
    6: *3L *3L *3L . .`},{id:623,name:`Stepping stones`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    1: . . 3/6L 2/4L
    2: 5/6L 2/4L . 1/3R .
    3: 2/4L . 3/4L 3/4L
    4: *2L 2/4L . 1/3L .
    5: 4/5R . *2L *3L
    6: *5L *5L . . .`},{id:624,name:`Atoll`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . . 2/4R . .
    1: . 2/4L 4/5L .
    2: . . *2L . .
    3: . . 3/4L .
    4: 2/4L 3/4L . . 1/3L
    5: 2/4R . . *2L
    6: *2L *5L . . 4/6L
    7: . . . *2L`},{id:625,name:`Sandbar`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:6,board:`
    1: . 3/5R 3/4R .
    2: . *5L 2/5L 3/5L .
    3: . *4L 2/5L 5/6R
    4: 3/6L . . 2/4L *2L
    5: 3/6L . 3/5L *4L
    6: *3L 1/3L . 2/4L *3L
    7: *3L . . *1L`},{id:626,name:`Lagoon`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: 2/3L . 2/4L . .
    1: 2/4R *2R 3/4L 2/5L
    2: 2/3L *3L *1L . 2/4L
    3: . . . .
    4: . . . . 3/6L
    5: . . . *2L`},{id:627,name:`Reef`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},goal:4,board:`
    1: 3/4R . . .
    2: 4/6L 3/5L . 4/5R 4/5L
    3: 3/5L . 3/6L 0/4Rc
    4: . . 3/4L 3/5L 2/3L
    5: . . *4R .
    6: . 2/5L *2Lk *2L .
    7: . *5L *3L .`},{id:628,name:`Island chain`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . . 3/4L 2/3R 4/5Ly1
    1: . . 3/5Ry1 3/6L
    2: . . *3L 3/5L 4/6L
    3: . . *3L 3/5L
    4: 1/3L . *1L *2L .
    5: *2L . . .`},{id:629,name:`Two shores`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . . 4/6L . .
    1: . 4/9Rg = .
    2: . *1R 3/6L 3/4L 3/6L
    3: 2/3L 3/5L . *1L
    4: . . 2/4L 5/6L *1L
    5: 4/5L . . *3L
    6: 1/3L . . . 2/4L
    7: *3L . . .`},{id:630,name:`Isle crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},goal:5,board:`
    0: 2/5L 4/5Rs . . .
    1: 3/4L 4/5L . .
    2: 5/6L *2L . . .
    3: 2/3L . 2/5L 2/4Ls
    4: . . *3R *3L 2/4L
    5: . 3/5L 2/5Ls *2L
    6: . . *3L 2/3R .
    7: . . *2L *3L`},{id:631,name:`Ferry`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},goal:3,board:`
    0: 2/5L . . . .
    1: 3/5L . . .
    2: 2/4L . . . .
    3: . . . 4/6L
    4: . . . . 4/6L
    5: . 2/4L 2/3L 2/3R
    6: . *4L 3/6L 3/6L 3/4L
    7: . *3L *5L *3L`},{id:632,name:`Choose wisely`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/6L . . 2/3L
    1: 0/5Lc . . 2/4L
    2: . *2Lk . . *1L
    3: . . . 3/5L
    4: . . . . 2/5L`},{id:633,name:`Driftwood`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: 3/5L . . . .
    1: *3L . . .
    2: 2/3L . . . .
    3: . 3/5Ly1 3/6L 2/4L
    4: . . *3L *3L .
    5: . 4/6Ly1 . 5/6L
    6: . . 9/11Lg = 2/5L
    7: . 4/5L *1L *2L`},{id:634,name:`Tide pools`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . . . . 3/4Ly1
    1: . 3/4L 4/9Lg =
    2: . . *3L *1L 2/5L
    3: 3/4Ly1 . . 4/5L
    4: *1L 4/5L . . *4L
    5: 3/4L *2L . .
    6: . 2/3L . . .`},{id:635,name:`Castaway`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: 3/4L 5/6L . . 3/5L
    1: 4/6Rs . . *3L
    2: 2/4L 3/4L . . 2/4L
    3: *5R . . .
    4: *1L *4L 2/4Ls . .
    5: . *2L 3/6L .
    6: . 9/12Rg = . .
    7: . *2L *3L .`},{id:636,name:`Harbour`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},goal:4,board:`
    2: . . 4/6L . .
    3: . *1L 4/5L 3/4R
    4: . . *4L 2/4L 2/3L
    5: 2/3L *1Lk . .
    6: 2/5L 3/4L 0/4Lc . 2/3L
    7: *4L . . *3L`},{id:637,name:`Seashell`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},goal:3,board:`
    2: 3/4L 2/4Ry1 2/4L . .
    3: 3/5R 0/4Rc 0/4Lc .
    4: *3L *2L *2L . 3/6L
    5: . . . 2/5R
    6: . . . *4Lk 3/6Ly1
    7: . . . 3/4L`},{id:638,name:`Island hop`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 3/5L . . 2/4Ly1 2/5L
    1: 3/5Ly1 . *2L 3/5R
    2: . 3/6L . 3/6L *2L
    3: *2L . . 2/4L
    4: 4/5L . . . .
    5: . 3/5L 2/4L .
    6: . *1L 4/10Lg = .
    7: . *4L *1L .`},{id:639,name:`Lighthouse`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:5,board:`
    0: . . 4/5L . .
    1: . 5/10Rg = .
    2: . . 4/6L 1/3L 3/4L
    3: 2/4L . . *2L
    4: 3/5L *2R . *2L 3/6L
    5: *1L *3L . 2/3Rs
    6: 4/6L *2L . 3/4L *2L`},{id:640,name:`Lily Isles`,slot:`superhard`,hops:6,B:8,stars:{s2:1,s3:2},goal:6,board:`
    0: . . 4/5Rs . .
    1: 2/5L 4/4Rj 2/3R .
    2: *5L 2/5Rj 3/5R *2L .
    3: 3/4Rs *1R 4/5L .
    4: 3/5Lj *5L *2L . 3/5L
    5: *3L . . 2/4R
    6: . . . *2L 2/5L
    7: . . . *3L`},{id:641,name:`Thin ice`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: 3/4L 2/5L . . .
    1: 2/3L . . .
    2: . *2L . . .
    3: . *2L . .
    4: . . 0/3Li 2/4L .
    5: . . *1L .`},{id:642,name:`Thaw`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/4R 4/5L . .
    1: 0/3Li 0/5Li 3/4L .
    2: . *3L 4/6L 3/6L .
    3: . *1L . .
    4: . . *4L 2/5L 5/6L
    5: . . . 1/3R
    6: . . . *1L 2/4L`},{id:643,name:`Icicle`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/4L 2/3L 2/3L
    1: . 2/3L 0/5Li 5/6L
    2: 2/3L *1L 3/6R . .
    3: *2R 0/6Li 0/4Li .
    4: *2L *3L . . .`},{id:644,name:`Frost step`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . . . 3/6L .
    1: . 4/5L 0/5Li *1L
    2: . *3L 2/3L 0/4Li .
    3: . 2/4L 0/4Li .
    4: . *1L 3/5R . .
    5: 2/3L *2L 2/5L .
    6: 4/5L . *3L . .`},{id:645,name:`Cold snap`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/6L 3/5L 3/6R .
    1: . *2L 4/6L 2/3L
    2: 5/6L 2/3L 0/4Li . .
    3: 2/3R 3/4L . .
    4: 3/4L *1L *1L . .
    5: *2L . . .
    6: 3/5L *4L . . .`},{id:646,name:`Snowmelt`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    1: . . 2/3L 4/5L
    2: . . 4/5R . 0/5Li
    3: . 3/6L *3L .
    4: . . . 0/6Li .
    5: 3/5L 2/5L . *3L
    6: *1L . 2/5L . .
    7: 0/4Li . *2L .`},{id:647,name:`Ice and sieve`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    1: . 2/3L 3/5L 3/6L
    2: . . *3L 0/5Li .
    3: . 3/5L 3/5L .
    4: . 5/6L *2L . .
    5: 7/12Lg = . .
    6: *4L 0/5Ri *2L . .
    7: *2L *2L . .`},{id:648,name:`Hoarfrost`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/4L 4/6Rs 4/5R .
    1: . *2L 5/6L 3/5L
    2: 2/3L 0/3Li . . .
    3: 2/4R . . .
    4: *2L 2/3R . . .
    5: *2L *3L . .
    6: 3/6L . . . .`},{id:649,name:`Glacier`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},goal:4,board:`
    0: . 2/3L . . .
    1: 0/5Li 3/5L . .
    2: . *2L *3L 3/5R .
    3: . 2/3L 4/5Rj 2/5R
    4: . . *4L 2/4R *2L
    5: . . *3L 3/6L
    6: . . . . 1/3L
    7: . . . 2/5L`},{id:650,name:`Frost crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . . 3/4L 2/4R 3/4L
    1: . . 0/5Li *1L
    2: . . 1/3R 0/3Lc .
    3: 3/5L *1L 3/5L .
    4: . 3/4R 2/3L . .
    5: *3Rk 3/5L . .
    6: 0/6Lc *2L . . .
    7: *2L . . .`},{id:651,name:`Slush`,slot:`relief`,hops:8,B:8,stars:{s2:2,s3:4},board:`
    0: 3/6L . . . .
    1: 0/6Li 4/6L . .
    2: . *3L 3/5L . .
    3: 2/6L . *2L .
    4: . *4L 3/6R 3/5L .
    5: . 4/5L 2/4R .
    6: . . 3/4R *2L .
    7: . *3L *5L 2/3L`},{id:652,name:`Ice and giant`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    1: . 5/9Lg = .
    2: . . *3L 3/5L .
    3: . . 3/5L .
    4: . . . *2L 4/6L
    5: . . . 0/4Li
    6: . . . . *3L`},{id:653,name:`Winter stair`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . . . 2/3Ls 4/5L
    1: . . 5/6Rs 0/3Li
    2: . . *3L *4L .
    3: . . 0/5Li .
    4: . 2/4L *1L . .
    5: 4/9Rg = . 3/6L
    6: *3L *1L . 2/3L .`},{id:654,name:`Sleet`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . . 2/5L . 4/6L
    1: . 1/3L . 3/4L
    2: . 0/6Li . 0/5Li .
    3: 2/4Lj 3/3Rj 2/5L .
    4: *1Lk *3R 3/5L . .
    5: *1L 0/4Lc . .
    6: *5L 2/3L . . .
    7: *1L . . .`},{id:655,name:`Frozen fall`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: 2/3L 2/4R 3/4R . .
    1: 3/4L 4/5Ry1 3/5Ly1 .
    2: . *4L 2/4L . .
    3: . . *2L 3/4L
    4: . . *2L 0/6Lc 3/4L
    5: . . . *4Lk
    6: . . . 0/4Li *1L`},{id:656,name:`Meltwater`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/4L 2/4L .
    1: . . 4/8Rg =
    2: . 3/4L *2R 0/6Li .
    3: . *1L 2/5L .
    4: . . *2L . .
    5: 4/5R . 3/4L .
    6: 0/3Li *2L . . .`},{id:657,name:`Permafrost`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 2/4L 3/4Rs 4/5L . .
    1: *2L *3L . .
    2: . 0/4Li . 4/6L .
    3: . 6/12Lg = .
    4: . . 3/5L *1R 3/6L
    5: . . *3L 2/4Rs
    6: . . . 1/3L *3L`},{id:658,name:`Ice bridge`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 2/3L 2/4R 2/4Rj . .
    1: *2L 4/6R 2/5R .
    2: . *2L 3/6R 3/4R .
    3: . 1/3L 4/6L *4L
    4: . . . 2/4Ls .
    5: . . *1L *2L
    6: . . . . 0/6Li`},{id:659,name:`Rime`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:4,board:`
    0: 5/6L 1/3R 3/4L . .
    1: 0/5Lc 0/3Li . .
    2: . . *2R 2/4Lj 3/6L
    3: . *1L 0/4Li 3/5L
    4: . . . 3/4L *1Lk
    5: . . 2/4L *2L
    6: . . . . *3L
    7: . . . *2L`},{id:660,name:`Frostfall Stairs`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . . . 3/4Ry1 .
    1: . 4/5L 0/5Li 0/6Li
    2: . 8/12Lg = 4/5L .
    3: *2R 3/4R *2L .
    4: 4/5L *4R *5L . .
    5: *3R 2/4L . .
    6: *4L 4/6Ly1 . . .
    7: 2/3L . . .`},{id:661,name:`Sands of time`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . . 4/5L 3/5Ly1 .
    1: . *1L *2L .
    2: . . . . .
    3: . 3/5Ly1 2/5L .
    4: . *3L . 4/6L .`},{id:662,name:`Pinch point`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    0: . 5/6L 3/5Ry1 3/5R 3/6L
    1: . *1L *3L 4/6L
    2: . . . *3L .
    3: . . *3L .
    4: . . . *2L .
    5: . . 3/6R .
    6: . 5/6R *2L 3/4L 3/4L
    7: 3/5Ly1 2/3L 3/4L 4/6L`},{id:663,name:`Narrow neck`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 2/4L . 4/6L 2/4L 1/3L
    1: *2L 4/5L 4/6L 4/6L
    2: . . *2L . .
    3: 4/5L . 5/12Lg =
    4: . *2L *5L . *4L`},{id:664,name:`Waist`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},goal:5,board:`
    0: . 2/4L 2/3R 2/3L .
    1: . *3L 5/6L .
    2: . . *1L . .
    3: . 4/6L . .
    4: . . *2L 3/5L .
    5: 3/6L . 6/11Rg =
    6: *3L *3L *3L 1/3L *5L`},{id:665,name:`Trickle down`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 5/6L 3/4L 5/6L 4/6L
    1: . 3/5L . *5L
    2: . . 3/4L 3/4L .
    3: . . *3L .
    4: . . 7/11Rg = .
    5: . 2/5L 4/5L *3L
    6: 3/5L . 2/3L . *2L
    7: *1L *3L *1L *4L`},{id:666,name:`Sand clock`,slot:`relief`,hops:7,B:8,stars:{s2:2,s3:4},board:`
    0: 3/6L 4/6L . 2/5L .
    1: *5L . 0/6Li .
    2: . 0/5Li 4/6L . .
    3: . 2/3L . .
    4: . 0/3Li 4/6R . .
    5: *2L *2L *2L .`},{id:667,name:`Grand mix`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: 4/6L 2/5R 3/6R 2/4R 3/6Ly1
    1: 4/6L 0/4Li 0/5Li 4/6L
    2: . . . 3/5L .
    3: . . 3/4Ly1 .
    4: . . 2/3R *1L .
    5: 3/4L *5L *1R .
    6: 2/3L . *2L *2L .`},{id:668,name:`Two chambers`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    0: . 4/5L 5/6Ly1 . 3/5L
    1: . 3/4L 0/3Li 2/5L
    2: . . *2L 0/6Li .
    3: . . *5L .
    4: . . . *5R .
    5: . 3/5L 3/4L 2/3R
    6: . 3/5R . *4L *2L
    7: *2L 3/5L 3/5Ly1 .`},{id:669,name:`Turnover`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},goal:5,board:`
    0: 3/4L . 2/4R 3/5R 2/3L
    1: *3L *5L 0/5Li 3/6L
    2: . 2/4L 3/6R . .
    3: . *4L 2/4L .
    4: . . *3L . .
    5: . 6/8Rg = .
    6: . *3R . *4L .
    7: 0/4Li 4/5L *3L 2/4L`},{id:670,name:`Mastery crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 2/4L 5/6L . . 3/5L
    1: 3/5L 0/6Li 2/3R *3L
    2: . 4/6L 3/5R *2L .
    3: . 2/3R *1R .
    4: . *3L *3L 0/3Ri .
    5: *1L 4/10Rg = 3/4L
    6: *2L . 3/5L 0/4Li .`},{id:671,name:`Egg timer`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: 3/4L 1/3L . 4/6L .
    1: *2L 2/3L 3/5L .
    2: . . 0/6Ri . .
    3: 3/4L 2/3R *2L .
    4: 0/4Li 3/4L 3/5R *1R .
    5: . *2L *1L 3/4L`},{id:672,name:`Old hands`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/3L 2/4L .
    1: . . 2/5L .
    2: . . . . .
    3: . . 3/5Ls .
    4: . . 0/6Li *1L .
    5: . . *2L 2/4L`},{id:673,name:`Every trick`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/4L 3/4Ls 3/4R 3/5L
    1: . 0/4Li 3/4R 0/6Li
    2: . . *4L 3/6L .
    3: . . *4L .
    4: . . . . .
    5: . . 2/3L .
    6: . . 3/5Rs 4/6Ls .
    7: . *2L *4L 3/5L`},{id:674,name:`Grain by grain`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},goal:3,board:`
    0: . . 3/4L 2/4L .
    1: . 2/4L 3/6L .
    2: . . *3L . .
    3: . . . .
    4: . . 4/5L . .
    5: . 0/3Ri 2/4Ls .
    6: . *1L 3/4L 2/3R .
    7: . *4L *2L 2/3L`},{id:675,name:`Squeeze`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6L 4/5R 5/6L .
    1: . 0/6Li 5/6Lj .
    2: . . *2L . .
    3: . 3/6L 3/6L .
    4: . *2R . 1/3R .
    5: *2L 4/5L 4/6R *3L
    6: 3/5L *3L *3L *2L .`},{id:676,name:`Funnel cake`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . 5/6Lj 2/3R 4/4Lj .
    1: . *5L 3/5L .
    2: . . *5L . .
    3: . 0/4Ri . .
    4: . 2/3L 0/3Ri 4/6R .
    5: . 2/4L *2L *3L`},{id:677,name:`Half time`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/4L 3/4R 3/4R 3/4L
    1: . *1L 2/4L 1/3L
    2: . . *3L 0/5Li .
    3: . *2L . 2/3L
    4: . 5/6Rj . 2/3R *1L
    5: *1L 3/4L *2L *2L`},{id:678,name:`Twist`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/5L . . 4/6L
    1: . 0/6Lc 1/3Ls 3/4L
    2: . . 3/4L 2/3L .
    3: . . *3L .
    4: . . 2/3L 3/4L .
    5: . *2R . *2L
    6: . *1L 3/5L 0/5Lc *3L
    7: *2Lk . *2L 2/4L`},{id:679,name:`Last grain`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:5,board:`
    0: 2/4L 2/4R 4/6L 4/5L .
    1: 4/6L *2L *4L .
    2: . 0/4Lc 2/4L . .
    3: . 3/4L . .
    4: . *2R 2/3L . .
    5: *4R 2/6Rs *3L .
    6: *2Lk 3/5L *3L . .`},{id:680,name:`Hourglass Mill`,slot:`superhard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: 2/3L 3/5L 3/5R 4/6R .
    1: 3/6L 0/5Rc 3/6Ls *3L
    2: . 3/5L *3R 3/5L .
    3: . *4R 0/3Rc .
    4: . 0/5Lc *5L 4/6R .
    5: *2Lk 3/4L *1L *2L`},{id:681,name:`Wellspring`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    1: 2/4L 3/5Rw 2/4R 3/4L
    2: . *3L *1L 4/5L .
    3: 3/4L . . *1L`},{id:682,name:`Bubbling up`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: 4/5Lw . . 3/4L 4/5L
    1: 4/5R 2/4R *1L 1/3L
    2: *5L 2/3R *4L . *3L
    3: 3/4L *1L . 3/4L`},{id:683,name:`Fresh water`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: 2/5L 5/6L . 2/3L .
    1: 3/5R . 2/4Lw 2/5L
    2: *3L 4/6L *1R 5/6L .
    3: . 2/4L *3L *1L
    4: . *2L 4/5L . .`},{id:684,name:`Artesian`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},goal:5,board:`
    0: 2/4Lw 3/6L . 3/6L 4/6L
    1: *1L . 2/3L 2/4L
    2: *2L . . *3R 3/5L
    3: 4/6R . 2/3R 3/6R
    4: *3L 3/4L *2L 4/5L *1L`},{id:685,name:`Hot spring`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/4Lw 4/5L 4/6L 2/3L
    1: 2/3L 2/4L . 2/4L
    2: . 4/5L *3L *3L .
    3: 2/5L 3/6L 2/3L *4L
    4: . *4L . *1L .`},{id:686,name:`Shallows`,slot:`relief`,hops:8,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/4L 2/4L 3/4Lw 2/3L
    1: *2L 2/4L . 2/4R
    2: . 3/6L . *2L *5L
    3: *3L . *1L .`},{id:687,name:`Spring and key`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6L . 3/4L .
    1: . 2/4L 1/3L 3/4Rw
    2: . 5/6L . 2/5R *2L
    3: *1L 0/6Li *3R 0/3Ri
    4: . . 2/5L 2/3L *4L`},{id:688,name:`Marsh`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6R 2/4L . 4/6L
    1: 3/4Rw 2/3L . 3/5L
    2: 4/5L 2/3R *2R . *4L
    3: *5L *1L 0/6Li 3/5L`},{id:689,name:`Wetland`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:2},goal:6,board:`
    0: . 2/3L 1/3R 4/5Rw 3/4L
    1: . 0/4Ri *2L 4/5L
    2: . 3/5R 2/4L . 3/4L
    3: *2L 2/3L 2/4R *3R
    4: . *3R 0/6Li *5L *2L
    5: *1L *3L . .`},{id:690,name:`Spring crown`,slot:`superhard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/4Lw . 2/5L .
    1: *3L 1/3L . 3/5L
    2: . 4/5R . 2/4R .
    3: *3L *3R *2R 5/6L
    4: . 0/4Ri 4/6R 2/3R .
    5: 3/4L 3/5L *3L *1L`},{id:691,name:`Puddles`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/5L 3/5L 4/5R .
    1: 2/6L 3/5L 1/3Lw 3/4L
    2: . 3/5L *3L *3R .
    3: . . *2L *1L`},{id:692,name:`Spring and giant`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/6Rw . . .
    1: *3L *2L 4/5L 2/4L
    2: . 2/3L *1L 3/4L .
    3: . 0/3Li . *5L`},{id:693,name:`Paddy field`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/6L . 1/3R 4/6L
    1: 3/5L . 5/6R 3/5R
    2: . 0/3Li 3/5Lw 0/4Li 3/5L
    3: *4L 2/5Ls . *2L
    4: . *1L *5L *2L .`},{id:694,name:`Estuary`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},goal:6,board:`
    0: . . 2/4R . 3/5Lw
    1: . 3/5Ls *2L *2L
    2: . 3/5L 2/3L 1/3L *3L
    3: *3L . *2R *1L
    4: . 2/4L *3L 2/4L 0/4Li`},{id:695,name:`Flood plain`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: 1/3L 4/6L 3/5Ls 2/3L .
    1: 3/4L 3/6Lw 2/4L 4/6L
    2: 0/3Li *1R . . .
    3: 3/5R *3R . 4/5L
    4: *1L 2/5L *2L *4L .`},{id:696,name:`Delta`,slot:`relief`,hops:8,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/5Lj . 4/5Lw 3/4L
    1: . 2/3R *5R 2/4L
    2: . 2/4L 3/4Lj *2R .
    3: 4/6L *1L *4L 2/4L`},{id:697,name:`Oxbow`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . . . 3/5L
    1: 3/6L . 3/5Lw 3/6L
    2: . 4/6L 3/5L 3/4R 2/3Lj
    3: . 3/5L *2R *4R
    4: . *2L 0/4Li *2L *3L`},{id:698,name:`Wide water`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 3/4L . 4/6R 3/4L
    1: 3/5Lj . 0/5Li 3/4L
    2: . 3/5L 2/4Lw *2R 2/3L
    3: . . 3/6R *3R
    4: . 2/4L *2L *2L *2L
    5: 3/5L 3/6L *2L .`},{id:699,name:`Upwelling`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},goal:4,board:`
    0: 3/4L 2/4Rs 2/3R 3/4Rs 2/3L
    1: 0/5Rc *3R 2/3Lw 2/3R
    2: *4L 4/6L 2/5L *1L *2L
    3: . *3L *4Lk 3/5L`},{id:700,name:`Wellspring Flats`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 2/4L 3/5Rw . 3/6L .
    1: *5L 2/3Ls 2/4L 3/4L
    2: *1L 2/4L *3L 1/3L .
    3: 2/4Ls *3Lk 0/3Lc 2/4L
    4: *2L *2L . 0/4Lc .`}],m=[{id:701,name:`The crown`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . . 3/6L . .
    1: . . 2/6L .
    2: . . *3L^ . .
    3: . . 2/4L .
    4: . . *1L . .
    5: . *2L 3/5L 2/4L`},{id:702,name:`High water`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    1: . . . 3/4L
    2: . . . 3/5L .
    3: . . . *3L^
    4: 3/4L 2/3L . 4/6L .
    5: 5/6L 3/6R . 3/5L
    6: *1L 2/3L 5/6R . 3/6L
    7: *5L 4/6L *2L *1L`},{id:703,name:`Twin summits`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/4L . .
    1: . . 2/3L .
    2: . . 2/4L . .
    3: . 4/6R *3L 3/5L
    4: 5/6L 4/6R *1R 2/3L .
    5: *3L *3L *3L 3/4L`},{id:704,name:`Ridge line`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},goal:3,board:`
    0: . . . 4/5L .
    1: . 4/6L . 3/5L
    2: . 3/6L . 2/3L .
    3: . *1L . 2/3L
    4: . *4L . 2/4L *4L
    5: *3L 2/4L 2/4L 3/5L`},{id:705,name:`Scree`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 2/5L . . .
    1: . 2/3R . .
    2: . 2/4L 2/4L 2/4L 2/6L
    3: . *5L^ 3/4R .
    4: . 4/6L 2/4L 4/6L 2/5L
    5: . 4/6L *4L *1L
    6: . . 4/5L 2/3R 3/5L
    7: . *3L *3L *1L`},{id:706,name:`Foothills`,slot:`relief`,hops:6,B:8,stars:{s2:2,s3:4},board:`
    0: . . 3/5L . .
    1: . . 3/4L .
    2: . . 3/6L . .
    3: . . 2/5L 1/3L
    4: . 2/3L 3/6L . .
    5: . *1L 2/4R 2/4L
    6: . *4L *1L 4/5R .
    7: . . *3L *2L`},{id:707,name:`Crown of rain`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    1: . 4/5L . .
    2: . 3/4L . . .
    3: . *3L^ . 2/4Rs
    4: . 2/4L . 3/5Rs 2/3L
    5: . 4/6L 3/5Rs *1L
    6: . *2L 2/4L *2L .
    7: . *4L . *3L`},{id:708,name:`Snowcap`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 4/6L . .
    1: . . 3/5L .
    2: . . *3L^ . .
    3: . . 2/3Rs .
    4: . . 2/4Rs 2/4R 2/4L
    5: . 4/5L 2/3L *2L
    6: 2/4L *3L . *2L *1L`},{id:709,name:`Two peaks`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:1},goal:6,board:`
    0: . . 3/6L . .
    1: . . 1/3L .
    2: . . 3/4L . .
    3: . . 2/5L .
    4: 1/3L 2/5R *3L . .
    5: *1L *2L . 3/4L
    6: 3/6Lw 3/5L *2L 2/3L .
    7: *3L *2L 2/5L *2L`},{id:710,name:`Peak crown`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . . . 3/6L .
    1: . 3/5L . 2/3L
    2: . 3/4L . 3/5L .
    3: . *3L^ . 2/3L
    4: . *3L 4/5L 4/5R .
    5: . . *1L *2R
    6: . 2/4Lw *3L 2/3L 4/6L
    7: . *4L 1/3L 1/3L`},{id:711,name:`Meadow`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . . . 2/4L .
    1: . . . 3/5L
    2: . . . *4L .
    3: . . 2/4L 3/4R
    4: 3/5L . 3/6L 3/4R *2L
    5: 3/4L . 2/3R *3L
    6: *3L . 2/4L *3L 1/3L`},{id:712,name:`Three, then the crown`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},goal:2,board:`
    2: . . 4/6L . .
    3: . . 4/6R .
    4: . . 3/5L *4L^ 2/3L
    5: 2/5L *2L *1L *2L`},{id:713,name:`Crag`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . . 4/6L . .
    1: . . 1/3L .
    2: . . *3L^ . .
    3: . . 4/6L .
    4: . . *2L . 4/6L
    5: . 3/5R 5/10Rg =
    6: 3/5L 3/5Lj *3R 4/5R *2L
    7: *1L 2/4L *2L *2L`},{id:714,name:`Summit pool`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},goal:4,board:`
    1: . . 3/4L .
    2: . . 2/4L . .
    3: . . *3L^ .
    4: . 3/4Lj 5/11Rg = 2/3Lj
    5: . *2L 4/6L *3R
    6: . *2L . *3R 2/4L
    7: . . *3L 2/3L`},{id:715,name:`Avalanche`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    1: 2/4L . . .
    2: 3/5L . . 2/5R 2/5L
    3: 3/4Ry1 . 4/6L 3/4Rs
    4: 2/4L 2/5Ly2 2/5Ly1 2/3L 2/4L
    5: *4L^ 2/3Ly2 2/5Rs 2/4R
    6: *1L *2L *5L *2L *4L`},{id:716,name:`Alpine lake`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    1: . 3/4L . .
    2: . 3/4L . . .
    3: . 2/4R . .
    4: 3/5L 2/4L 3/5L . 3/4L
    5: *2Rk 2/5L 4/6L .
    6: *1L *1R *2R . 3/5L
    7: 4/5L 0/3Lc *2L .`},{id:717,name:`Cornice`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . . . 1/3L .
    1: . 3/5Lw . 2/3L
    2: . 4/5L . 2/4L .
    3: . *3R^ . 3/6L
    4: 2/3L 3/4L 3/4L 3/5R .
    5: *3L 3/4R 0/3Rc *4L
    6: *5Lk *1L *3L *2L .`},{id:718,name:`Saddle`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    1: 3/6L . . .
    2: 2/3L . . . 4/6L
    3: 2/4L . . 4/6L
    4: 3/5L . 3/4Lw *4R^ .
    5: *2R 4/4Lj 3/5L 2/4R
    6: 4/5L 3/5Rj *3L 2/3R 3/4L
    7: *5L *4L 4/4Lj *3L`},{id:719,name:`Eagle rest`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:4,board:`
    0: 2/5L . . . .
    1: 3/4L . . .
    2: 2/5L . . . .
    3: *4L^ 4/6Rs . .
    4: *3L 0/3Li 4/5L . 3/4L
    5: 3/4L 2/3R . *3R
    6: . 3/5R *2R 3/6L *2L
    7: 2/5L *5L *4L 3/4L`},{id:720,name:`Coronet Peaks`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . . 4/5L . .
    1: . . 4/6L .
    2: . . 3/3Lj . 4/5L
    3: . . *3L^ *4L^
    4: . 1/3L 2/3R 2/4L 2/4L
    5: . 1/3Ls 3/4R 3/5Ls
    6: . *2L *1L 3/5L 2/3L
    7: . *1L *3L *3L`},{id:721,name:`The scales`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . 5/6L 4/6R . .
    1: . 2/3Rb . .
    2: 3/4L 2/4L 1/4R 2/4R .
    3: *3L *3L *3R .
    4: . *1L *1R . .`},{id:722,name:`Lighter side`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/5L 4/6Lb 4/5R .
    1: 4/6L 3/4L 3/4R 4/6R
    2: . 2/4L . *4L^ .
    3: . *4L *4R .
    4: . . . . .
    5: . 3/4L 1/4R .`},{id:723,name:`Even keel`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:2},board:`
    0: 1/3L 2/3R 2/3L 1/3R .
    1: 2/3L *2L 2/3Rb .
    2: 3/5L 2/4L 2/4R 1/5R .
    3: . *3L . .
    4: . *2L *2R . .`},{id:724,name:`Looking glass`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: 2/4L 2/5L 5/6Lb 4/5R 1/4R
    1: . 4/6R 4/5L .
    2: 2/4L 3/6L 4/6L 5/6R 3/4R
    3: 2/3R . . *5L
    4: *2L *1L . *1R *2R`},{id:725,name:`Tip the balance`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: 2/4L 4/5Lb . 4/5R 2/4R
    1: 2/5R 3/4L 1/4R 3/5L
    2: 4/5L 2/3R *4L 2/3L 4/5R
    3: 2/3L *1L *1R 2/3R
    4: *3L . . . *3R
    5: *3L . . *3R`},{id:726,name:`Still water`,slot:`relief`,hops:8,B:8,stars:{s2:1,s3:3},board:`
    0: . . 3/5R 4/5Rb .
    1: . 2/3R 3/5R 2/3L
    2: . 3/5L *4L *4R 4/5R
    3: . *2L *2L *2R`},{id:727,name:`Weighbridge`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 2/4L . .
    1: . 3/4Ly1 2/3R .
    2: . . *3R^ . .
    3: . 4/5L 4/5R .
    4: . . 4/6Lb . .
    5: . 3/4R 3/4L .
    6: . 3/4L 2/4Ly1 *3L .
    7: . *1L *1R .`},{id:728,name:`Double take`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/6Lb . .
    1: 4/6L 2/3L 2/3R 5/6R
    2: . *2R *3R *2L .
    3: 0/5Lc 4/5L 2/5R *2L
    4: . *1Lk 3/6L *1R .`},{id:729,name:`Reflection`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: . 3/5L 2/4Lb 1/5R .
    1: . 3/6R 4/6L .
    2: . 2/4L 2/5L 2/4R .
    3: 4/5L . . 2/5R
    4: . *4L . *4R .
    5: 0/6Lc . . 4/6R
    6: *2L *4L . *4R *2Rk`},{id:730,name:`Balance point`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/4L 2/4Lj 2/4R .
    1: . 3/5L 2/5R .
    2: . . 3/5Lb . .
    3: 3/5R 2/5L 2/5R 3/5L
    4: 3/5L 2/5L 3/5L 1/5R 4/5R
    5: *2L *1L *1R *2R
    6: . *3L . *3R .`},{id:731,name:`Calm mere`,slot:`relief`,hops:8,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/4L 2/4R . .
    1: . 2/4Rb . .
    2: . 2/4L 1/4R . .
    3: *1R 4/5R 2/4R .
    4: *2L *1L *1R *2R .`},{id:732,name:`Heavy jar`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . . 4/6L 5/6Lb .
    1: . 3/5L 3/5Lj 4/5R
    2: . *3L . . *3R
    3: . *2L . *2R
    4: . 4/5L . . 4/5R`},{id:733,name:`Left or right`,slot:`normal`,hops:8,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/4L 4/8Rg = 3/4R
    1: . *2L 2/3Rb *2R
    2: . . 3/5L 1/5R .
    3: . *2L 4/5Rw *2R
    4: . . *3L *4R .
    5: . . . .
    6: . . 2/4L 1/4R .
    7: . *1L . *1R`},{id:734,name:`Twin gables`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},goal:5,board:`
    0: . . 2/4Lw . .
    1: . *2L *2R .
    2: . . 3/5Rb . .
    3: . 5/6R 4/6L .
    4: . *5R 2/5Lb *5L .
    5: 4/6L 2/3L 2/3Ry1 2/6R
    6: 2/4Ly1 *1L 4/5L *1R 2/3R`},{id:735,name:`Weigh-in`,slot:`hard`,hops:7,B:8,stars:{s2:1,s3:1},board:`
    0: . . 3/5Rb . .
    1: 3/4L 3/5Ly1 1/5R 3/4Lb
    2: 2/3L 3/5R *3L 1/5L 2/3R
    3: *3L 3/5Ly1 3/5R *3R
    4: . 2/3R . 1/3L .
    5: *1L *3L *3R *1R`},{id:736,name:`Ripple`,slot:`relief`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/4L 2/5Rb .
    1: . 2/3L 3/4R 1/3R
    2: . 2/4L *2L *2R 1/4R
    3: . . *1L .
    4: . 4/6L . . 5/6R`},{id:737,name:`Mirror image`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/5R 2/3R 3/5Lj .
    1: 3/6R *2R *1L 5/6Rb
    2: 2/4L 4/6L 4/6L 4/6R 2/4R
    3: . *3R *3L .
    4: . *1L 5/6L *1R .
    5: *2L . . *2R`},{id:738,name:`Counterpoise`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/5Lb 2/4L 3/4R .
    1: 3/6Lj 7/12Lg = 5/6R
    2: 2/4L *1L . *1R 3/4R
    3: 4/5L . . 2/5R
    4: *3L *2L . *2R *3R
    5: *3L . . *3R`},{id:739,name:`Fair shares`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:9,board:`
    0: 2/4L 3/4R 3/4Lb 3/4L 3/4R
    1: *3L 1/3Ly1 2/3R *3R
    2: 3/5L *1L . *1R 3/5R
    3: 4/6L 3/4Ly1 3/4R 5/6R
    4: . 2/4Rs . 2/4L .
    5: *4L *2L *2R *4R
    6: . *4L . *4R .`},{id:740,name:`Mirrormere`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 3/6L 3/5Lb 2/6R .
    1: 2/4L 2/3L 2/3R 0/4Rc
    2: *3L 0/4Rc *3L 2/4L *2R
    3: 4/5L 3/4L 3/4R 4/5R
    4: *3Lk . *2L . *3R`},{id:741,name:`One big tap`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/3L 3/4L 3/4L .
    1: . 3/4R *1L 5/6L
    2: . 2/3L *4L 3/4R .
    3: . 5/6L *2L *2L
    4: . 2/3L . *2L .`},{id:742,name:`Downpour`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 5/6L 3/4L . .
    1: . *4L^ . 4/6L
    2: . . 2/3L 2/3L .
    3: 4/6L 4/6R 4/6R 2/3L
    4: . 2/3L 3/5L *3R .
    5: *2L *5R *2L 4/6L
    6: . *3L *3L 3/4L .`},{id:743,name:`Torrent`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},board:`
    0: 5/6L . 4/5R 2/3L .
    1: 3/5L 4/6R 3/5L 3/5L
    2: 4/6L 3/4L 3/4L 4/5L .
    3: 2/4L *2L 3/4R .
    4: *2L 3/5L 3/4R *5L .
    5: . *2R *1R .
    6: . *2L *4L 3/6L .`},{id:744,name:`Deluge`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},goal:7,board:`
    0: . 2/3L 4/6R 3/4L .
    1: . *3L 2/4L .
    2: . 3/4L 2/3L *2L .
    3: . 2/3R 3/4R .
    4: . 4/5L *4R *2L .
    5: . *3L 3/4R .
    6: . 4/5L 2/3L *2L .
    7: . *2L *2L .`},{id:745,name:`Flash flood`,slot:`hard`,hops:3,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/5L . 3/5L .
    1: 3/5L 2/3L 3/4R .
    2: . *1R 4/5R 4/6L .
    3: 5/6L 4/5R *4L 3/5L
    4: . *4L 2/3R . .
    5: . *3R *1R 2/3L
    6: . 4/5L 4/5L 4/6L .
    7: 3/4L . *4L *2L`},{id:746,name:`Soft rain`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/5L 2/3L 2/4L .
    1: . *3L 4/5R 4/6L
    2: . 3/4L 5/6R *2L .
    3: . 2/3R *4L 4/5L
    4: . 3/5L *1L . .
    5: . 4/5L 2/3L .
    6: . *1L . *5L .`},{id:747,name:`Monsoon`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: 2/3L 2/3L 5/6R . .
    1: . 3/4L 4/5L 4/5L
    2: 3/5L 4/5R 3/5R *3R^ .
    3: 3/5R 4/6R *1L 3/5L
    4: 4/6L 3/4L *3L *2R .
    5: 3/4L . *2L *2L`},{id:748,name:`Burst bank`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/3L 2/3L 4/6L .
    1: . *2R 2/4L 4/6L
    2: . 4/5L 3/6L 2/4L .
    3: . . *2L 3/4L
    4: . 7/8Rg = . .
    5: . *3L 5/6R 2/3L
    6: . . *1L *1R .
    7: . *1L *2L 2/3L`},{id:749,name:`Spate`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:6,board:`
    0: 4/5L 4/5L 2/4R 2/3L .
    1: . 0/5Lc 2/3L .
    2: 3/4L 3/5L 3/4L *3L .
    3: 2/3L 2/4L . .
    4: *1L 2/3L *2Rk . .
    5: . *4L 5/6L .
    6: 2/4L 2/4L 0/5Lc 3/4L .
    7: *5L *5L *2L .`},{id:750,name:`Cloudburst`,slot:`superhard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 5/5Rj 3/5L 3/5L 5/6L
    1: 2/3L 3/4R . 3/4L
    2: . 3/4L 3/5L . .
    3: 2/3L *2L 4/5R 4/5R
    4: . *2L *5L *4L *1L
    5: . *2R 4/6R *1R
    6: . 3/4L 2/4L 2/3L *2L`},{id:751,name:`Rain shower`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/5R . 4/5L .
    1: 3/4L 2/3R *2L .
    2: . 3/5R 3/5R . .
    3: 3/5L 4/6R 4/5L .
    4: . *2R *5L . .
    5: *2L *3L *5R .
    6: . *2L 4/5L 4/6L .`},{id:752,name:`The flood pays`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/4L 4/5R 5/6L .
    1: 4/5L 2/3R *2L .
    2: . 4/5L 2/3R . .
    3: *3L *3L 4/5R .
    4: . 2/3L *1L *2L .`},{id:753,name:`Tidal bore`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . . 3/5L .
    1: 3/4Lj 5/6L *1L .
    2: . 3/5Lj 0/3Ri 2/3L .
    3: . 3/5R 3/5L .
    4: . 4/5L *4R *1L .
    5: 4/5L *3R 3/4R .
    6: . 4/5L 2/3L *5L .
    7: *3L . 5/6L .`},{id:754,name:`Rapids`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:3},goal:5,board:`
    0: . . 5/6L 2/4L .
    1: 4/5L 4/5R . .
    2: . 2/3L 2/3L . .
    3: 4/5L *4L 2/4R .
    4: . . 2/3Lb *3L .
    5: 5/6Ly1 2/4L 3/5Ry1 .
    6: . 4/6R *3R *1L .
    7: *3L *2L 2/3L .`},{id:755,name:`Breaker`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: 4/5L . 5/6L 5/5Lj .
    1: 3/5L 2/3R 3/4L .
    2: 3/5L 3/5R *2R 3/5L .
    3: *2R 2/3R 3/4L 4/6L
    4: 3/4L 4/5L 3/4R *3R .
    5: *2L *5L *3L *1L
    6: . . *1L *3L .
    7: . *3L 2/3L *4L`},{id:756,name:`Light rain`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/3R 5/6Rs .
    1: 3/4L 4/6L 4/5Rs 2/3L
    2: . *2L 4/6L *1L .
    3: 2/3L . *2L *3L
    4: . . *1L *3R .
    5: 4/5L 2/4L 3/4L *3L`},{id:757,name:`Overspill`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/3R 4/5R 3/6Lb 4/6L
    1: 2/3L 3/4Ry1 2/3R 2/3Ry1
    2: . 3/4L 4/5R 5/6R *3L^
    3: *2L 2/4R *3L 4/5L
    4: . 3/6L *3L 4/6R *2L
    5: *3L . *2L *1L`},{id:758,name:`Thunderhead`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: 2/4L 3/5L 4/6L 5/6L .
    1: . 2/4L *3L 3/5L
    2: 5/6L . 3/4R . .
    3: 5/6L 3/4L 2/3R .
    4: 2/4L 0/4Li *2R 6/6Rj .
    5: *1R 3/4R *5R 1/3L
    6: *4L 3/4L *4L 2/4R .
    7: . *2L 3/5L *5L`},{id:759,name:`Great flood`,slot:`hard`,hops:3,B:8,stars:{s2:1,s3:1},goal:8,board:`
    0: 5/6L 2/3L . 3/4L .
    1: 3/5L . . 5/6L
    2: . *3R 2/4L *3L .
    3: *3L 3/4Rs 2/4L *1L
    4: 2/3L 4/5L *5L . .
    5: 8/9Rg = 3/5L 4/5L
    6: *2L 3/5L 2/4L *1L .
    7: . *5L *5L 4/5L`},{id:760,name:`Cloudburst Commons`,slot:`superhard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/5L 4/5L 5/6Lb 4/5L
    1: . . 2/3L 2/3R
    2: . 3/5L 2/4R *3L *2L
    3: . *3Lk 3/5L *1L
    4: . *2L *4L 3/5R 2/3L
    5: 5/6L 2/3R 0/6Rc *4L
    6: . 0/4Lc 0/4Lc *2L .`},{id:761,name:`The mill`,slot:`normal`,hops:5,B:8,stars:{s2:2,s3:4},board:`
    0: . 4/6R 2/3L 4/6L .
    1: 3/5L *3L . *1L
    2: . 0/3Lm . *1L .
    3: *2L . . 5/6L
    4: . 1/3L 2/4L 4/6L .`},{id:762,name:`Three splashes`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 4/6L 4/6R 4/5R .
    1: . 2/4L 4/5L 2/4L
    2: . *3L^ . 3/6L .
    3: . *2L *3L .
    4: . . 0/3Lm . .
    5: . . *2L 3/6L
    6: . 2/4L *3L . .`},{id:763,name:`Round about`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/5L 3/5L 3/4L 4/6L
    1: . 2/3R 2/4L 3/6L
    2: . 2/4L 2/4L . 2/4L
    3: . 0/3Lm . *3L
    4: . . *2L 2/3L .
    5: . *1L *2L *3L`},{id:764,name:`Weir`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},goal:4,board:`
    0: . . 1/3L 2/5L 1/3L
    1: . 4/6R . 2/3R
    2: . *2L 3/4R *2L 2/3L
    3: . 2/4R *2L .
    4: . *3L 0/3Lm . 3/5L
    5: . . *5L *2L`},{id:765,name:`Paddle wheel`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: . . 2/3R 3/6R 2/4L
    1: . 2/4R 2/4L 2/3R
    2: . 5/6L 3/4L 3/6L *3L
    3: . 0/3Lm . .
    4: . . 3/6L 1/3R .
    5: . *3L *3L 2/4L
    6: . *2L . . *1L
    7: . *3L 3/5L *1L`},{id:766,name:`Lazy river`,slot:`relief`,hops:6,B:8,stars:{s2:2,s3:4},board:`
    0: . 4/6L 2/3L . .
    1: 4/6L 3/5R . .
    2: . 2/5L 3/5L 4/5L .
    3: *3L . 0/3Lm .
    4: . *1L *4R . .
    5: *4L *3L *2L .
    6: . . 3/5L . .`},{id:767,name:`Halo`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/5L 3/4Lb . .
    1: . 2/4L 3/4L 2/3L
    2: . *3L^ . 0/3Lm .
    3: 3/4L . . 3/5L
    4: . *2L . *1L .
    5: . 3/4L *3L *2L`},{id:768,name:`Wheel and axle`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: 5/6L 3/5L 5/6L 3/5L .
    1: 2/4Rb . *1L 4/5L
    2: 3/4L 2/4L . 1/3R .
    3: *4R *2R *2L 2/5L
    4: 3/4L *2R *3L 3/4L .
    5: *4L 0/3Lm . .`},{id:769,name:`Ring of stones`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:2},goal:7,board:`
    0: . . 3/6L 4/6R 2/5L
    1: 3/4L 4/6L 2/4L *3L
    2: . . 3/5L 3/5L 2/3L
    3: 2/4L 4/6L 2/3L 1/3L
    4: . *2R . *2L *3L
    5: 3/6L *2R . 0/3Rm
    6: . 3/5L *3L *1L *3L`},{id:770,name:`Millrace`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/6L 2/3R . .
    1: . 3/5L 2/3R 3/5L
    2: . 3/4L *2R 4/6Ls .
    3: . 3/6L 3/5L *2L
    4: . *2L . 0/3Lm .
    5: . 2/3L . 3/5L
    6: . *1L . 3/4R .
    7: . *3L *4L *2L`},{id:771,name:`Quiet ring`,slot:`relief`,hops:6,B:8,stars:{s2:2,s3:4},board:`
    0: . 3/4L 3/5R 3/4L .
    1: 3/5L 3/6R 2/3L .
    2: . *1L 0/3Lm . .
    3: *4L *3L . .
    4: 3/4L . *3L 2/3L .
    5: 2/5L *2L . .`},{id:772,name:`Sieve and mill`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/5L 2/4Rs . .
    1: . *1L 1/3L .
    2: . 3/5L . *2L .
    3: . 3/5L 3/4Ls .
    4: . . *3L 3/4L .
    5: . . 0/3Lm .`},{id:773,name:`Grindstone`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 3/5L 2/3L 3/6L .
    1: . . 2/4Ly1 .
    2: . . 3/4Lb . .
    3: . 3/4R 3/4L .
    4: . *3L *2L . .
    5: . 0/3Lm *2L .
    6: . *3L . 3/4L .
    7: . *2L 2/5Ly1 .`},{id:774,name:`Bracelet`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},goal:6,board:`
    0: . 2/5L 3/5L . .
    1: 3/5L . *1L .
    2: . 2/3Lw *5Rk . .
    3: . 0/3Lm 2/3L .
    4: . . 4/5L 0/4Lc .
    5: 3/4L . *1L .
    6: . *2L *2R 3/4L .
    7: 2/6L *1L *3L .`},{id:775,name:`Wheelhouse`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: . 3/4R 2/3L . .
    1: 3/4L 1/3L 2/3Rs .
    2: . . *2R 4/5L .
    3: 4/5L 4/6L 0/3Lm .
    4: . 2/3R . 2/5L .
    5: *2L 2/5Ls 3/4L .
    6: . *1L *4L *3L .`},{id:776,name:`Slow turn`,slot:`relief`,hops:8,B:8,stars:{s2:1,s3:3},board:`
    0: . . 2/3L . .
    1: . . 2/5R 1/3L
    2: . 4/6L 3/4L 0/3Lc .
    3: . *5Lk *3L 3/6L
    4: . 3/5L . 0/3Lm .
    5: . *4L *5L .`},{id:777,name:`Hoop`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . 4/5L 3/6L 3/6Lw .
    1: . 3/6L . 2/6L
    2: . 3/4L . *3L^ .
    3: . 1/3L *2R .
    4: . . 2/3R 4/4Rj .
    5: . *2L 0/3Lm *4L`},{id:778,name:`Mill chase`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 1/3L 2/4R 3/6L 3/4L
    1: . *1L 1/3Rb 3/4L
    2: . 4/6L 4/5L 2/4L 2/3L
    3: . 0/3Lm . 4/5L
    4: . *5L . *1L .
    5: . *3L . 2/4L
    6: . . *3L *5L .`},{id:779,name:`Loop the loop`,slot:`hard`,hops:7,B:8,stars:{s2:1,s3:2},goal:8,board:`
    0: . 2/5R 1/3R 4/6Lw .
    1: 4/5L 0/4Lc *3L .
    2: . . 4/5L *2Lk .
    3: 3/5L . 0/3Rm .
    4: . *3L 3/4L 3/4L .
    5: *3L . 2/3L .
    6: . 2/4L *2R *2L .
    7: *2L *5L *2L .`},{id:780,name:`Waterwheel Weir`,slot:`superhard`,hops:5,B:8,stars:{s2:1,s3:1},board:`
    0: . 4/6L 2/3L 3/5L .
    1: 3/4L 3/4L . *1L
    2: . *2L . 3/6L .
    3: . 2/5R 3/4Lj *2L
    4: . *3L 0/3Rm . .
    5: . *3L *4R .
    6: . . *2L 2/4L .`},{id:781,name:`Everything flows`,slot:`normal`,hops:5,B:8,stars:{s2:2,s3:4},board:`
    0: . 4/5Lb . . 3/5L
    1: 3/6L 3/4L . *1R
    2: . . 2/3L 2/3R *1L
    3: . . *3L 3/4L
    4: . . . 0/3Lm .`},{id:782,name:`Crossroads`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},board:`
    0: 2/3L . . . 4/5L
    1: 2/4L 5/6L . 5/6L
    2: . 3/5L . *3L^ 3/4Lj
    3: . 3/5L 2/4Rs 3/6L
    4: . . 2/5Lj 4/5Rs .
    5: . . *3L 4/6L
    6: . 2/4Rs 3/5L . *1L
    7: *1L *4L . *1L`},{id:783,name:`X marks`,slot:`normal`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/4L 4/6Rb 2/5L .
    1: . 4/5R 0/6Rc .
    2: . 2/4R *1Lk 3/4L .
    3: *2R *3L . 4/6L
    4: 5/6L *2L . *3L .
    5: 2/4L . . *3L
    6: 0/5Lc . . . .`},{id:784,name:`Saltire`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},goal:4,board:`
    0: 2/4L . 5/5Lj . .
    1: *1R 3/4Lj 3/5L .
    2: *1L 0/3Rm . . .
    3: 4/6L *4L . .
    4: . 3/5R 3/4L . .
    5: *3L *3L . .
    6: *3L . 3/6L 1/3L .`},{id:785,name:`Crosscurrent`,slot:`hard`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: . . . 2/4L 4/5L
    1: 4/6L . . 2/3L
    2: 2/4Lw 2/3L 2/5Lj 2/3L .
    3: 3/5L 2/4L . .
    4: . *4L . . .
    5: 3/4R 2/3L 4/5L .
    6: *1L *1L *3L 3/4R .
    7: *2L . *4L *2L`},{id:786,name:`Plaza fountain`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/5L . . 3/6L
    1: . 2/3L 2/5L 2/3L
    2: . . . *3L 3/5L
    3: . . . 0/3Lm
    4: . . 7/12Lg = 3/5L
    5: . 5/6L *1L *3L
    6: . . *3L . *2L`},{id:787,name:`Criss-cross`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 3/5Lj 4/6R . . .
    1: 2/3L 2/4Ry1 2/4L .
    2: . 2/3Ry1 2/4Rj . .
    3: *2L 2/4R *2L .
    4: . *4L *1L *2R .
    5: *2L . *3L 4/5L
    6: 3/5L . . . 3/6L
    7: . . . 3/4L`},{id:788,name:`Overpass`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . . 3/5Ry1 . 4/6Ly1
    1: . 3/4L 4/5R 2/4L
    2: . . 3/6R 2/4L .
    3: . 2/3R *2L *3L
    4: . *3R 0/3Lm . 3/4L
    5: 3/4L *4L . *2L`},{id:789,name:`Junction`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:1},goal:6,board:`
    0: . 3/4L . . .
    1: . *1L 2/4L 3/4L
    2: . . 4/5L 3/4L *1L
    3: . . 3/5Lj .
    4: . . 3/5R *2L .
    5: . 1/3Rw 2/4L 5/6L
    6: . 3/6R *4L . *2L
    7: *2L *1L . .`},{id:790,name:`Grand crossing`,slot:`superhard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: 3/6L 3/4R . 3/4L 3/6L
    1: *3L 3/5Ly1 *1R 2/3L
    2: . *2L 2/3L *3L .
    3: . 3/5L 2/4L .
    4: . 3/4L 2/3Ly1 *3L .
    5: *3R . *1L 2/4R
    6: 2/3L *5L . 0/3Lm *1L`},{id:791,name:`Footbridge`,slot:`relief`,hops:5,B:8,stars:{s2:1,s3:3},board:`
    0: . 2/3L 2/5L . .
    1: . 2/4L . .
    2: . . *3L 4/5Ls .
    3: 2/5L 3/6L *2L 5/6Rs
    4: . 2/3L . *3L 0/6Li
    5: 4/6L . . 0/5Li
    6: *3L . . . *2L`},{id:792,name:`Mill and crown`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:3},board:`
    0: 4/5L 5/6L . 3/5R 3/5L
    1: 3/6L . 4/5L 1/3L
    2: . 3/5L . 0/3Lm .
    3: . *3L^ 5/6R .
    4: . *5L *1L *1L .`},{id:793,name:`Lattice`,slot:`normal`,hops:6,B:8,stars:{s2:1,s3:2},board:`
    0: 4/5L . . . 3/6L
    1: 0/5Li . . 3/6L
    2: 1/3L . . 3/5Ls *3L
    3: *5L 2/4L 0/4Li *2L
    4: . . 2/4Ls 3/4L .
    5: . *2L *4L .`},{id:794,name:`Weave`,slot:`normal`,hops:4,B:8,stars:{s2:1,s3:2},goal:4,board:`
    0: 5/6L . 4/6R 2/4L .
    1: 3/4L 4/6Lb 0/5Lc .
    2: . 3/4L 3/5L . .
    3: *2L 4/5L *3L .
    4: . *1L . 0/4Lc .
    5: *1Lk . *2L .`},{id:795,name:`Switchback`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},board:`
    0: 4/6L . . . .
    1: 0/5Li 3/6L . 5/6Ls
    2: . 1/3L 2/4Ls 2/4R *2L
    3: . *2L 2/4R 0/4Li
    4: . . *3R 2/4L .
    5: . *1L 4/6Rs .
    6: . *2L 2/4L *2L 5/6L`},{id:796,name:`Town well`,slot:`relief`,hops:7,B:8,stars:{s2:1,s3:3},board:`
    0: 1/3L . . 3/4L .
    1: 0/5Rc 5/6Rb 3/4L .
    2: 3/5L 2/5R 0/5Lc . .
    3: *3L *4R . .
    4: *1L 0/4Lc *2Rk . .
    5: . *3L *2L .`},{id:797,name:`Braid`,slot:`normal`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/3L . . 4/5L
    1: . 2/4L 2/4Rs 2/3L
    2: . . *3L^ 5/6R .
    3: . . *5R 3/5L
    4: . . 2/5L *2L 3/4L
    5: . 4/5Rs . 0/3Lm
    6: . *3L *3L . 3/5L
    7: 4/6L . . .`},{id:798,name:`Knot garden`,slot:`hard`,hops:5,B:8,stars:{s2:1,s3:2},board:`
    0: . 2/3L 2/4L 2/5L 2/4L
    1: . 4/5L 3/6L .
    2: . . 3/6Lb 3/4L .
    3: . 0/3Lc 4/5R .
    4: . *2Rk 0/6Lc 2/5L 2/6L
    5: *2R *4L . *1L
    6: 2/3L *3L . . *1L
    7: *2L . . .`},{id:799,name:`Last crossing`,slot:`hard`,hops:4,B:8,stars:{s2:1,s3:1},goal:5,board:`
    0: 2/4L . . 2/5L 4/5L
    1: *1R . . 3/6L
    2: 3/5L 1/3L 4/5R 3/4L .
    3: . *1R *1L .
    4: . *1L 0/3Lm . .
    5: 4/10Lg = . .
    6: *4L *3L *2L 3/4L .`},{id:800,name:`Crosswater Plaza`,slot:`superhard`,hops:6,B:8,stars:{s2:1,s3:1},board:`
    0: 2/4L . . . 2/3L
    1: 2/3R . . *1L
    2: 6/6Lj 3/5L . 4/6R 2/3Ly1
    3: *4L 2/3Ry1 4/5R 2/3L
    4: . 3/5L 2/4R *2L .
    5: . *4R 4/5L .
    6: . 2/3L *2R 4/6L .
    7: *2L *3L *4L *3L`}],h=[...f,...p,...m];function g(e){return d(e.id,e.name,e.hops,e.B,e.board,e.goal)}var _=e=>`${e.hops}|${e.fill.join(``)}|${e.lean.join(``)}`;function v(e){let t=e.pieces.some(e=>e.mod===`ice`),n=e.pieces.some(e=>e.mod===`spring`),r=e.pieces.some(e=>e.mod===`great`),i=e.pieces.flatMap((e,t)=>e.mod===`mill`?[t]:[]);return!t&&!n&&!r&&!i.length?_:r=>`${r.hops}|${r.fill.join(`,`)}|${r.lean.join(``)}|${t?(r.frozen??[]).map(e=>+!!e).join(``):``}|${n&&e.B?r.basin%e.B:``}${i.length?`|${i.map(e=>r.turns?.[e]??0).join(``)}`:``}`}function y(t,n=r(t),i=4e5){let a=v(t),o=new Map,s=n=>{if(n.status!==`playing`)return n.status===`won`?n.hops:-1;let r=a(n),c=o.get(r);if(c)return c.best;if(o.size>=i)throw Error(`W${t.n}: over ${i} states`);let l=-1,u=-1;for(let r=0;r<t.pieces.length;r++){let i=e(t,n,r);if(!i.ok)continue;let a=s(i.state);a>l&&(l=a,u=r)}return o.set(r,{best:l,next:u}),l},c=s(n),l=[],u=[],d=n;for(;c>=0&&d.status===`playing`;){let n=o.get(a(d)).next,r=e(t,d,n);if(!r.ok)throw Error(`solver plan broke`);l.push(t.pieces[n].id),u.push(r.links),d=r.state}return{best:c,plan:l,links:u,states:o.size}}function b(e,t){return t>=e.stars.s3?3:t>=e.stars.s2?2:1}function x(e,n,r=0,i=0){let a=0;if(e.B>0){let i=Math.floor(n.basin/e.B),o=r>0&&e.B>r?Math.floor((e.B*(n.hops-i)+t(n))/(e.B-r)):0;a=Math.floor((t(n)+r*o)/e.B)-i}return b(e,Math.max(0,n.hops-1)+a+i)}function S(e,t){return e.pieces.findIndex(e=>e.id===t)}function C(e,t,n,r){if(t.status!==`playing`)return null;if(r!==null&&n.every((t,n)=>S(e,r[n]??``)===t)&&n.length<r.length){let t=S(e,r[n.length]);if(t>=0)return t}try{let n=y(e,t,6e4);return n.best>=0&&n.plan.length>0?S(e,n.plan[0]):null}catch{return null}}var w={601:{title:`The great bowl`,line:`Two cells wide: it holds a lot and pours left, middle, right in turn`},621:{title:`Bloom some`,line:`Not every flower: open as many as the goal asks`},641:{title:`Ice`,line:`A frozen bowl lets the first splash go past, then it thaws`},661:{title:`Old friends`,line:`No new piece: everything you have learned, together`},681:{title:`The spring`,line:`It gains a drop after every tap, up to one short of the brim`},701:{title:`The crown`,line:`The crown drinks last.`},712:{title:`Crown and bloom`,line:`{n} flowers, then the crown.`},721:{title:`The scales`,line:`Scales pour to the lighter bowl.`},732:{title:`The heavy jar`,line:`A full jar pushes the scales away.`},741:{title:`The flood`,line:`One big tap.`},752:{title:`The flood pays`,line:`A big flood pays a tap.`},761:{title:`The mill`,line:`Three splashes: one free tap.`},772:{title:`Sieve and mill`,line:`A sieve makes two splashes.`},781:{title:`Mastery`,line:`Everything you know.`},792:{title:`Mill and crown`,line:`Turn the mill, then the crown.`}},T=`Keep water above the crown.`;function E(e,t){let n=Math.max(0,t.goal??t.pieces.filter(e=>e.kind===`flower`&&e.mod!==`crown`).length);return e.replace(/\{n\} flowers?/,n===1?`1 flower`:`${n} flowers`)}var D=e=>n(e).length>0,O=[1,2,3];function k(e,t){if(t.status===`won`)return null;let n=e.n>=701?e.hops-1:1/0;for(let r of O){if(r>n)break;try{if(y(e,{...t,status:`playing`,hops:t.hops+r},6e4).best>=0)return r}catch{return null}}return null}export{C as a,b as c,m as d,p as f,D as i,h as l,l as m,w as n,E as o,f as p,k as r,x as s,T as t,g as u};