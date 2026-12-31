/* 321圣经讲义 · 记在心里（mem321.js，马可福音）
   把「读过」变成「记住」：每章一页记忆练习（一句带走、三字诀、一幅画面、阖上回想、对我说话、今天就做、讲给一个人），
   再加首页的「今日复习」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好间隔拉长，忘了就从头来。
   资料只存在这支手机（S.mem）。与主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；题目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第几次答对之后，隔几天再复习 */
const MEM_MAX = 12;                         /* 一天最多几张，约三分钟 */
const MEM_BANK = {
  1: { ask: ["耶稣宣传神的福音，说了甚么？",15,15], cloze: ["神的国近了","悔改","信福音"],
       keys: [["裂","天裂开，圣灵降下，父说：你是我的爱子，我喜悦你","1:9–13"],["近","神的国近了，要悔改，信福音，来跟从我","1:14–20"],["权","耶稣用权柄教训人、赶鬼、医病，并洁净大痲疯","1:21–45"]],
       pic: "约旦河的水面上，天空像布一样被轻轻撕开，一只鸽子降下；岸边两个打鱼的人，放下手中的网，抬头看见那一位向他们招手。" },
  2: { ask: ["安息日是为谁设立的？人子是甚么的主？",27,28], cloze: ["为人设立的","人子","安息日的主"],
       keys: [["洞","四个人拆开屋顶，把瘫子缒到耶稣面前；耶稣见他们的信心，赦免他的罪","2:1–12"],["召","耶稣召税吏利未，并说：我来本不是召义人，乃是召罪人","2:13–17"],["主","新酒要装在新皮袋里；人子也是安息日的主","2:18–28"]],
       pic: "一间挤满人的房子，屋顶被拆开一个大洞，四个人拉着绳子，慢慢把一张褥子放下去；底下的那一位，正抬头微笑。" },
  3: { ask: ["耶稣设立十二个人，目的是甚么？",14,15], cloze: ["十二个人","同在","传道"],
       keys: [["手","耶稣在安息日医治枯干的手，不顾人的反对","3:1–6"],["捆","必先捆住那壮士，才可以抢夺他的家；耶稣比壮士更强","3:20–30"],["亲","凡遵行神旨意的人就是我的弟兄姊妹和母亲","3:31–35"]],
       pic: "一个壮士被粗绳捆在门边，他的屋子被打开；站在门口的人，手上没有兵器，只有一双伸出来的手，给一只枯干的手。" },
  4: { ask: ["你们所听的要怎样？",24,24], cloze: ["所听的","要留心"],
       keys: [["种","撒种的比喻：路旁、石头地、荆棘、好土，听道的四种心","4:1–20"],["长","神的国如同种子，自己发芽渐长；芥菜种虽小，长起来比各样菜都大","4:26–34"],["风","耶稣在船尾睡觉，起来斥责风浪：住了吧！静了吧！","4:35–41"]],
       pic: "一个撒种的人，向田里撒出种子；田的尽头是一片海，一只小船在风浪里，船尾有一个枕着枕头睡觉的人。" },
  5: { ask: ["耶稣对那女人说了甚么？",34,34], cloze: ["你的信","救了你"],
       keys: [["群","耶稣赶出那一群污鬼，被释放的人回家去见证主所做的大事","5:1–20"],["摸","血漏十二年的女人摸耶稣的衣裳，耶稣转身说：你的信救了你","5:21–34"],["起","不要怕，只要信；耶稣拉着孩子的手说：我吩咐你起来","5:35–43"]],
       pic: "挤满人的街上，一只颤抖的手刚好碰到衣角；中间那位转过身，目光越过所有的人，停在她身上。" },
  6: { ask: ["耶稣在海面上对门徒说了甚么？",50,50], cloze: ["你们放心","不要怕"],
       keys: [["差","耶稣差遣十二个门徒，两个两个地出去传道","6:7–13"],["饼","五个饼，两条鱼，耶稣祝福擘开，五千人都吃饱了","6:30–44"],["海","夜里，耶稣在海面上走，对门徒说：是我，不要怕","6:45–52"]],
       pic: "夜里的湖面，一叶小舟在风里摇晃；海面上有一道光，一个人影正从远处走来。" },
  7: { ask: ["以赛亚预言，百姓是怎样尊敬神的？",6,6], cloze: ["嘴唇","远离我"],
       keys: [["心","神的话不是只用嘴唇尊敬，恶念是从人心里发出来的","7:1–23"],["渣","外邦妇人说：狗在桌子底下也吃孩子们的碎渣儿；耶稣因这句话医治她的女儿","7:24–30"],["开","耶稣对耳聋舌结的人说：以法大！开了吧！","7:31–37"]],
       pic: "一张长桌，孩子们围着坐；桌子底下，一只手悄悄接住一块掉下来的面包渣；旁边有一个人的耳朵，被一只手轻轻按开。" },
  8: { ask: ["耶稣问你们说我是谁？彼得怎么回答？",29,29], cloze: ["我是谁","你是基督"],
       keys: [["酵","防备法利赛人的酵和希律的酵；门徒还不明白","8:14–21"],["看","瞎子分两次才看清楚；彼得说：你是基督","8:22–30"],["架","人子必须受苦；要跟从的，就当舍己，背起十字架","8:31–38"]],
       pic: "一个瞎子被一只手领着，睁开眼，看见人像树木在走；再按一次手，眼前的世界变得清楚，所有人的面前，有一个十字架。" },
  9: { ask: ["孩子的父亲怎样向耶稣回答？",24,24], cloze: ["我的爱子","要听他"],
       keys: [["光","耶稣在山上变了形像，衣服放光，父说：这是我的爱子，你们要听他","9:2–8"],["信","我信！但我信不足，求主帮助","9:14–29"],["小","谁为大？作众人的用人；接待一个小孩子，就是接待我","9:33–37"]],
       pic: "高山上一个人的衣服像光一样洁白；山下，一位父亲抱着孩子，仰头对一位伸手的人说：我信，求你帮助我信不足。" },
  10: { ask: ["耶稣问瞎子巴底买甚么？他怎么回答？",51,51], cloze: ["服事人","舍命","赎价"],
       keys: [["财","有一个人跑来问怎样承受永生；他忧忧愁愁地走了，因为产业很多","10:17–31"],["仆","人子来，并不是要受人的服事，乃是要服事人，并且要舍命作多人的赎价","10:32–45"],["看","瞎子巴底买喊着求怜悯；耶稣问：要我为你做甚么？他说：我要能看见","10:46–52"]],
       pic: "路旁一个瞎子扔下外衣，向前跳起来；他面前那位转过身，双手张开，问他：要我为你做甚么？" },
  11: { ask: ["耶稣说，我的殿必称为甚么殿？",17,17], cloze: ["万国祷告的殿","贼窝"],
       keys: [["驴","耶稣骑着驴驹进耶路撒冷，众人喊：和散那！","11:1–11"],["殿","无花果树只有叶子；耶稣洁净圣殿：我的殿必称为万国祷告的殿","11:12–19"],["恕","有信心地祷告；站着祷告时，若想起有人得罪你，就当饶恕他","11:20–26"]],
       pic: "一棵满是绿叶的无花果树，树下却一颗果子也没有；树旁的殿里，桌子翻倒，鸽子飞走，一位站在门口的人，张开双手。" },
  12: { ask: ["该撒的物与神的物，耶稣怎么说？",17,17], cloze: ["归给该撒","神的物","归给神"],
       keys: [["园","园户杀了园主的爱子；匠人所弃的石头，已作了房角的头块石头","12:1–12"],["爱","第一要紧的是尽心、尽性、尽意、尽力爱主你的神；其次是爱人如己","12:28–34"],["寡","穷寡妇投了两个小钱，把她一切养生的都投上了","12:41–44"]],
       pic: "一枚银钱在掌心里，上面有一个头像；旁边的奉献箱前，一个穷寡妇投下两个小钱，所有的光都落在她的手上。" },
  13: { ask: ["耶稣吩咐我们要怎样，因为不知道家主什么时候来？",35,35], cloze: ["警醒","家主","鸡叫"],
       keys: [["殿","耶稣预告圣殿要被拆毁，没有一块石头留在石头上","13:1–2"],["慎","要谨慎，不要被迷惑；福音必须先传给万民；忍耐到底的必然得救","13:3–13"],["醒","那日子那时辰没有人知道，惟有父知道；所以要警醒","13:28–37"]],
       pic: "夜深了，一座大宅的门口，仆人手里拿着一盏灯，眼睛看着远方的路；天边，有一点微光，像是快要天亮。" },
  14: { ask: ["耶稣在客西马尼怎样祷告？",36,36], cloze: ["阿爸","将这杯撤去","从你的意思"],
       keys: [["膏","一个女人把真哪哒香膏浇在耶稣头上，是尽她所能的","14:3–9"],["杯","耶稣拿起饼和杯：这是我的身体，这是我立约的血","14:12–26"],["祷","客西马尼：阿爸，父啊；不要从我的意思，只要从你的意思","14:32–42"]],
       pic: "夜里的橄榄园，一个人俯伏在地，额头贴着土；不远处有三个睡着的人，天上有一颗很亮的星。" },
  15: { ask: ["百夫长看见耶稣这样喊叫断气，就说甚么？",38,39], cloze: ["幔子","从上到下","神的儿子"],
       keys: [["审","彼拉多为要叫众人喜悦，释放巴拉巴，将耶稣交给人钉十字架","15:1–15"],["钉","兵丁戏弄他，他们把他钉在十字架上，两个强盗与他同钉","15:16–32"],["幔","耶稣大声喊叫，气就断了；殿里的幔子从上到下裂为两半","15:33–47"]],
       pic: "三个十字架立在黑暗里，中间那一个上，没有挣扎；远处的圣殿，一块厚重的幔子，从顶到底被一只看不见的手撕开。" },
  16: { ask: ["那少年人要妇女去告诉谁？他在哪里见他们？",7,7], cloze: ["和彼得","往加利利去"],
       keys: [["石","石头原来很大，她们抬头一看，石头已经滚开了","16:1–4"],["复","他已经复活了，不在这里；请看安放他的地方","16:5–6"],["彼","你们可以去告诉他的门徒和彼得，他在你们以先往加利利去","16:7–8"]],
       pic: "天刚亮，三个妇女抬头，看见墓门的大石头已经滚在一旁；坟墓里，一道白光，照在折好的细麻布上。" }
};
const MEM_TIPS = [
  ['阖上再想', '读十遍不如阖上课文想一遍。想不起来也没关系，「用力想」的那一下，正是记忆在生根。'],
  ['隔几天再想', '刚读完的一两天忘得最快。在快忘未忘的时候拉回来一次，就能记得更久，所以复习要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只带走一句金句、三个字。抓得住的，才带得走。'],
  ['配一幅画面', '文字加上画面，记忆就多一个把手。想到那个画面，经文就跟着回来。'],
  ['连到自己', '问一句「这跟我有甚么关系」。与自己生命有关的，心会自动留下来。'],
  ['讲给一个人', '能讲给别人听，才是真的懂了。讲的时候，自己记得最牢。'],
  ['睡前三十秒', '睡前把金句在心里过一遍，睡着的时候，大脑会替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^可/, '马可福音 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '马可福音 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取经文（和合本），不另外改写 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章节也要记：出处一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎么说？连章节一起背出来。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章节', q:`「${m.mv.t}」这句话在圣经哪一卷、第几章第几节？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字诀', q:`第 ${n} 章的三个字是哪三个？各代表甚么？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'经文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想题', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入复习，明天开始'); render();
}
function memGrade(id, g){   /* g：2 记得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「记忆」分页 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮几个字 →（看答案）整句显示 →（再全部遮起来）整句遮住 →（看答案）整句显示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起来'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 点金句：整句遮住／恢复 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【马可福音 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三个字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的领受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的时候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321马可福音讲义';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已复制，贴给你想分享的那一位'); return; } catch(e){}
  prompt('请复制下面的内容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句带走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">点一下，金句和章节就一起遮住，试着连章节背出来；再点一下恢复。</p>
    <p class="muted" style="margin:0 0 6px">遮住几个字和章节，先在心里补上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 听金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字诀</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每个字代表甚么，再点开。点答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚么？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅画面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">闭上眼睛，把这幅画面在心里看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　阖上回想</p><p class="muted" style="margin:0 0 4px">不翻课文，先说出来（说出声音更好），再看答案。想不起来也没关系。</p>
    <p class="muted sm" style="margin:0 0 4px">看过答案后，点一下答案就遮住，默想、说出来；再点一下，对照自己说的对不对。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的话说：这一章最重要的一件事是甚么？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　这一章要我这一周做甚么？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　对我说话</p><p class="muted" style="margin:0 0 8px">这一章，神对我说了甚么？写一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="这一章，我最大的领受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">讲好时间和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚饭后、开会前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的时候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太说一句感谢" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　讲给一个人</p><p class="muted" style="margin:0 0 10px">把金句、三个字和你的领受，传给你的「2」或小家。讲过一次，自己记得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享这一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔几天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 这一章已加入复习。到期的卡片会出现在首页「今日复习」。</p><button class="btn" onclick="go('today')">回首页</button>`
             : `<p style="margin:0 0 10px">把这一章加入「今日复习」：明天、第 3 天、第 7 天、第 21 天、两个月后，各回想一次，每次约三分钟。</p><button class="btn pri" onclick="memOn(${n})">加入每日复习</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心里过一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>为甚么这样记得住？七个要诀</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是松土浇水，叫真理生根结果的是圣灵。「我将你的话藏在心里，免得我得罪你。」（诗篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 讲义分页最后的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">记在心里</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">点金句可连章节一起遮住／恢复</p>
    <p style="margin:0 0 12px">三个字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做这一课的记忆练习</button>
    <p class="muted sm" style="margin:10px 0 0">读完先别走：阖上课文想一遍，比再读一遍记得更久。</p></div>`;
}
/* 首页的「今日复习」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日复习</p><p style="margin:0 0 10px">读过容易忘。读完一章，到那一章的「记忆」分页做一次练习，再加入复习，真理就一步步存在心里。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的记忆练习</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日复习</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 张卡片到期，约三分钟。${sk ? `已连续 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">开始复习</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日复习</p><p style="margin:0">${memDoneToday() ? '✓ 今天的复习做完了。' : '今天没有到期的卡片。'}${sk ? `已连续 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天后'}。` : ''}</p></div>`;
}

/* ---------- 复习画面（盖在最上层） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天没有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混着复习 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日复习　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">关闭</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 选项每次换位置，免得只记住「第几个」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心里（或开口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你记得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">记得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答对了。' : '再记一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一张</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，这一轮最后再看一次（不重复计分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日复习</span><button class="btn" onclick="memClose()">关闭</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的复习做完了</p>
    <p>${MEM_ST.all} 张里记得 ${MEM_ST.ok} 张。${r.streak.n > 1 ? `已连续 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `还有 ${left} 张到期，可以明天再做。` : (nx ? `下一次复习：${dd <= 1 ? '明天' : dd + ' 天后'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我将你的话藏在心里，免得我得罪你。」（诗篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本档比主程式晚载入：首页已经画过一次，补画一次让「今日复习」出现 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
