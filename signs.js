// Signs used by questions.js. signs/*.png are official GOV.UK traffic sign images (Crown copyright, Open Government Licence v3.0).
// The set has no plain image for deadend and nowaiting, so those two and the traffic lights are drawn here.
{
const R='#c8102e',B='#0057b8',W='#fff',K='#111';
const svg=(b,h=110)=>`<svg viewBox="0 0 120 ${h}" aria-hidden="true">${b}</svg>`;
const tri=b=>svg(`<path d="M60 10 112 101H8Z" fill="${W}" stroke="${R}" stroke-width="10" stroke-linejoin="round"/>${b}`);
const ring=b=>svg(`<circle cx="60" cy="55" r="46" fill="${W}" stroke="${R}" stroke-width="10"/>${b}`);
const blue=b=>svg(`<circle cx="60" cy="55" r="50" fill="${B}"/><circle cx="60" cy="55" r="47" fill="none" stroke="${W}" stroke-width="2"/>${b}`);
const rect=b=>svg(`<rect x="18" y="3" width="84" height="104" rx="7" fill="${B}"/><rect x="21" y="6" width="78" height="98" rx="5" fill="none" stroke="${W}" stroke-width="2"/>${b}`);
const nowait=b=>svg(`<circle cx="60" cy="55" r="46" fill="${B}" stroke="${R}" stroke-width="10"/>${b}`);
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const up=(x,y1,y2,c,w,h)=>L(`M${x} ${y1}V${y2+h*.8}`,c,w)+`<path d="M${x} ${y2} ${x+h*.75} ${y2+h} ${x-h*.75} ${y2+h}Z" fill="${c}"/>`;
const down=(x,y1,y2,c,w,h)=>L(`M${x} ${y1}V${y2-h*.8}`,c,w)+`<path d="M${x} ${y2} ${x+h*.75} ${y2-h} ${x-h*.75} ${y2-h}Z" fill="${c}"/>`;
const spin=(cx,cy,r,c,w)=>[0,120,240].map(a=>`<g transform="rotate(${a} ${cx} ${cy})">${L(`M${cx} ${cy-r}A${r} ${r} 0 0 1 ${cx+r*.95} ${cy-r*.3}`,c,w)}<path d="M${cx+r*1.12} ${cy+r*.28} ${cx+r*1.38} ${cy-r*.42} ${cx+r*.5} ${cy-r*.22}Z" fill="${c}"/></g>`).join('');
const lamp=(on)=>svg(`<rect x="38" y="2" width="44" height="106" rx="10" fill="#1b1b1b"/>`+[['#e5231b','r'],['#ffb000','a'],['#12a150','g']].map(([c,k],i)=>`<circle cx="60" cy="${22+i*33}" r="13" fill="${on.includes(k)?c:'#3d3d3d'}"/>`).join(''));
window.DRAWN={
giveway:svg(`<path d="M8 10H112L60 101Z" fill="${W}" stroke="${R}" stroke-width="10" stroke-linejoin="round"/><text x="60" y="37" font-size="16">GIVE</text><text x="60" y="54" font-size="16">WAY</text>`),
stop:svg(`<path d="M39 4H81L111 34V76L81 106H39L9 76V34Z" fill="${R}"/><path d="M41 9H79L106 36V74L79 101H41L14 74V36Z" fill="none" stroke="${W}" stroke-width="3"/><text x="60" y="66" font-size="31" fill="${W}">STOP</text>`),
noentry:svg(`<circle cx="60" cy="55" r="51" fill="${R}"/><rect x="23" y="45" width="74" height="20" fill="${W}"/>`),
national:svg(`<circle cx="60" cy="55" r="50" fill="${W}" stroke="${K}" stroke-width="2"/>${L('M91 20 29 90',K,14)}`),
novehicles:ring(''),
mini:blue(spin(60,55,23,W,8)),
roundabout:tri(spin(60,71,14,K,5)),
ahead:blue(up(60,90,18,W,13,30)),
oneway:rect(up(60,92,17,W,15,32)),
min30:blue(`<text x="60" y="72" font-size="48" fill="${W}">30</text>`),
clearway:nowait(L('M28 23 92 87M92 23 28 87',R,10)),
nowaiting:nowait(L('M28 23 92 87',R,10)),
noright:ring(L('M48 84V56Q48 46 58 46H68',K,10)+`<path d="M66 30 88 46 66 62Z" fill="${K}"/>`+L('M28 23 92 87',R,9)),
crossroads:tri(L('M60 36V93',K,12)+L('M36 69H84',K,6)),
tjunction:tri(L('M36 62H84',K,12)+L('M60 62V93',K,6)),
deadend:rect(L('M60 94V38',W,15)+`<rect x="34" y="20" width="52" height="19" fill="${R}" stroke="${W}" stroke-width="2"/>`),
twoway:tri(up(49,92,48,K,7,15)+down(71,50,94,K,7,15)),
narrows:tri(L('M42 93V78L53 62V44M78 93V78L67 62V44',K,6)),
hump:tri(`<path d="M28 91H92V84C76 84 74 62 60 62S44 84 28 84Z" fill="${K}"/>`),
signals:tri(`<rect x="49" y="38" width="22" height="56" rx="5" fill="${K}"/><circle cx="60" cy="49" r="7" fill="#e5231b"/><circle cx="60" cy="66" r="7" fill="#ffb000"/><circle cx="60" cy="83" r="7" fill="#12a150"/>`),
priority:rect(up(46,92,17,W,13,30)+down(78,42,92,R,8,20)),
bends:tri(L('M66 94V82L50 70V62L64 52V46',K,7)+`<path d="M64 32 73 48H55Z" fill="${K}"/>`),
redamber:lamp('ra'),amber:lamp('a')};
window.SIGNS={...DRAWN};
for(const k of ['ahead','bends','clearway','crossroads','giveway','hump','min30','mini','narrows','national','noentry','noright','novehicles','oneway','priority','roundabout','signals','stop','tjunction','twoway'])SIGNS[k]=`<img src="signs/${k}.png" alt="">`;
}
