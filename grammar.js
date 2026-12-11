/* Learning English by Noc — rule-based grammar & tense helper (no server, no AI).
   GR.analyze(text) -> sentences with detected tenses/structures
   GR.check(text)   -> list of likely mistakes with Vietnamese/English explanations
   GR.html(text,{check:true}) -> ready-made HTML block */
(function(){
const IRR=`be was/were been|become became become|begin began begun|bend bent bent|bet bet bet|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|burn burnt/burned burnt/burned|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|cut cut cut|deal dealt dealt|dig dug dug|do did done|draw drew drawn|dream dreamt/dreamed dreamt/dreamed|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got got/gotten|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|know knew known|lay laid laid|lead led led|learn learnt/learned learnt/learned|leave left left|lend lent lent|let let let|lie lay lain|light lit lit|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|put put put|quit quit quit|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|seek sought sought|sell sold sold|send sent sent|set set set|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|slide slid slid|speak spoke spoken|spend spent spent|spill spilt/spilled spilt/spilled|split split split|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck|sting stung stung|strike struck struck|swear swore sworn|sweep swept swept|swim swam swum|swing swung swung|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written|overcome overcame overcome|undertake undertook undertaken|withdraw withdrew withdrawn|arise arose arisen|bear bore born/borne|bind bound bound|breed bred bred|broadcast broadcast broadcast|feed fed fed|flee fled fled|forbid forbade forbidden|grind ground ground|kneel knelt knelt|leap leapt leapt|mislead misled misled|mistake mistook mistaken|overtake overtook overtaken|rebuild rebuilt rebuilt|rewrite rewrote rewritten|shrink shrank shrunk|spin spun spun|stink stank stunk|upset upset upset|weep wept wept|wind wound wound`;
const V2={},V3={},BASE={},PAST=new Set(),PP=new Set();
IRR.split('|').forEach(r=>{const [b,p,pp]=r.split(' ');p.split('/').forEach(x=>{PAST.add(x);BASE[x]=b});pp.split('/').forEach(x=>{PP.add(x);BASE[x]=BASE[x]||b});V2[b]=p.split('/')[0];V3[b]=pp.split('/')[0]});
['was','were'].forEach(x=>PAST.add(x));
const NOTV=new Set('need indeed seed speed feed bleed breed weed reed greed deed bed red shed sled led fed wed hundred kindred sacred naked wicked rugged ragged crooked beloved learned aged blessed dogged hatred bread head dead dread instead ahead spread thread tread lead read said paid laid'.split(' '));
const isPastReg=w=>/^[a-z]{2,}ed$/.test(w)&&!NOTV.has(w);
const isPast=w=>PAST.has(w)||isPastReg(w);
const isPP=w=>PP.has(w)||isPastReg(w);
const isIng=w=>/^[a-z]{2,}ing$/.test(w)&&!/^(thing|nothing|something|anything|everything|king|ring|sing|bring|spring|string|wing|morning|evening|ceiling|building|meaning|feeling|wedding|during|ping|sing)$/.test(w);
const SUBJ3=new Set(['he','she','it','this','that','everyone','everybody','someone','somebody','nobody','no one','each','every','one']);
const PRON=new Set(['i','you','we','they','he','she','it']);
const T={
 pres_simple:['Hiện tại đơn','Present simple','S + V(s/es) · do/does not','Thói quen, sự thật, lịch trình cố định.','Habits, facts and fixed timetables.','always, usually, every day, often','#2563eb'],
 pres_cont:['Hiện tại tiếp diễn','Present continuous','am/is/are + V-ing','Việc đang xảy ra lúc nói, xu hướng hiện tại, kế hoạch đã sắp xếp.','Happening now, current trends, fixed plans.','now, at the moment, currently, these days','#0891b2'],
 pres_perf:['Hiện tại hoàn thành','Present perfect','have/has + V3','Trải nghiệm, việc vừa xong, việc từ quá khứ kéo dài đến nay.','Experiences, recent results, past-to-now.','already, yet, ever, never, since, for, recently','#7c3aed'],
 pres_perf_cont:['Hiện tại hoàn thành tiếp diễn','Present perfect continuous','have/has been + V-ing','Nhấn mạnh quá trình kéo dài đến hiện tại.','Stresses an activity continuing up to now.','for, since, all day, lately','#6d28d9'],
 past_simple:['Quá khứ đơn','Past simple','V2/V-ed · did not + V','Việc đã kết thúc tại thời điểm xác định trong quá khứ.','Finished actions at a stated past time.','yesterday, last…, …ago, in 2019, when I was…','#dc2626'],
 past_cont:['Quá khứ tiếp diễn','Past continuous','was/were + V-ing','Việc đang diễn ra tại một thời điểm trong quá khứ, thường bị việc khác xen vào.','An action in progress in the past, often interrupted.','while, when, at 8 p.m. yesterday','#ea580c'],
 past_perf:['Quá khứ hoàn thành','Past perfect','had + V3','Việc xảy ra trước một mốc/việc khác trong quá khứ.','An action before another past point.','by the time, before, after, already','#b91c1c'],
 future_will:['Tương lai đơn (will)','Future with will','will + V','Quyết định tức thì, dự đoán, lời hứa.','Instant decisions, predictions, promises.','tomorrow, next…, I think, probably','#059669'],
 going_to:['Dự định (be going to)','be going to','am/is/are going to + V','Kế hoạch đã có từ trước, dự đoán có căn cứ.','Plans made earlier, predictions with evidence.','next week, this summer','#16a34a'],
 passive:['Câu bị động','Passive voice','be + V3 (+ by …)','Nhấn mạnh hành động/đối tượng chịu tác động hơn là người làm.','Focuses on the action or object, not the doer.','by …, is made, was built','#a21caf'],
 modal:['Động từ khuyết thiếu','Modal verb','can/could/should/must/may/might/would + V','Khả năng, lời khuyên, sự cho phép, bắt buộc, giả định.','Ability, advice, permission, obligation, possibility.','can, should, must, might','#0f766e'],
 cond:['Câu điều kiện','Conditional','If + …, … will/would …','Điều kiện và kết quả (loại 1: có thể xảy ra; loại 2: giả định).','Condition and result (type 1 real; type 2 imaginary).','if, unless, as long as','#9333ea'],
 used_to:['used to','used to','used to + V','Thói quen/trạng thái trong quá khứ nay không còn.','Past habits or states that are no longer true.','used to, when I was a child','#c2410c'],
 imper:['Câu mệnh lệnh','Imperative','V (nguyên mẫu) … / Don\'t + V','Hướng dẫn, yêu cầu, lời khuyên.','Instructions, requests, advice.','please, don\'t','#475569']
};
const words=s=>s.toLowerCase().replace(/[’']/g,"'").match(/[a-z']+/g)||[];
function splitSent(text){return String(text).replace(/\s+/g,' ').trim().replace(/([.!?]["”]?)\s+(?=["“A-Z0-9])/g,'$1\u0001').split('\u0001').filter(Boolean)}
const AUXBE=new Set(['am','is','are','was','were',"'m","'re","'s",'be','been','being']);
const exp=s=>s.replace(/[’]/g,"'").replace(/\b(I|you|we|they|he|she|it|that|there|what|who)'(m|re|s|ve|d|ll)\b/gi,(m,a,b)=>a+' '+({m:'am',re:'are',s:'is',ve:'have',d:'would',ll:'will'})[b.toLowerCase()]).replace(/n't\b/g,' not').replace(/\bcan not\b/gi,'can not').replace(/\bwo not\b/gi,'will not').replace(/\bai not\b/gi,'am not');
function analyzeSentence(raw){
  const s=exp(raw);const w=words(s);const tags=new Set();const hits=[];
  const add=(k,ph)=>{tags.add(k);if(ph&&!hits.some(h=>h[1]===ph))hits.push([k,ph])};
  const isVerbForm=x=>x&&!/^(not|very|so|really|also|always|never|just|already|still|often|usually|ever|being|been)$/.test(x);
  for(let i=0;i<w.length;i++){
    const a=w[i],b=w[i+1]||'',c=w[i+2]||'',d=w[i+3]||'';
    const skipAdv=j=>{let k=j;while(/^(not|never|always|already|just|still|also|often|usually|ever|really|very|probably|recently|only|even|sometimes|rarely|seldom)$/.test(w[k]||''))k++;return k};
    if(a==='if'||a==='unless')add('cond','if');
    if(a==='used'&&b==='to'&&c&&!isIng(c))add('used_to','used to '+c);
    if((a==='have'||a==='has')&&(()=>{const k=skipAdv(i+1);return w[k]==='been'&&isIng(w[k+1]||'')})()){const k=skipAdv(i+1);add('pres_perf_cont',a+' been '+w[k+1]);continue}
    if((a==='have'||a==='has'||a==='had')){const k=skipAdv(i+1);const v=w[k]||'';
      if(v==='been'&&isPP(w[k+1]||'')&&w[k+1]!=='been'){add('passive',a+' been '+w[k+1]);add(a==='had'?'past_perf':'pres_perf',a+' been');continue}
      if(v&&isPP(v)&&v!=='to'&&!(v==='got'&&w[k+1]==='to')){add(a==='had'?'past_perf':'pres_perf',a+' '+v);continue}}
    if(a==='will'||a==='shall'){const k=skipAdv(i+1);const v=w[k]||'';if(v==='be'&&isPP(w[k+1]||'')){add('passive','will be '+w[k+1]);add('future_will','will be')}else if(v&&v!=='be'||v==='be')add('future_will','will '+v);continue}
    if(/^(can|could|should|must|may|might|would|ought)$/.test(a)){const k=skipAdv(i+1);const v=w[k]||'';if(v==='be'&&isPP(w[k+1]||''))add('passive',a+' be '+w[k+1]);if(a==='would'&&tags.has('cond')){}add('modal',a+' '+v);continue}
    if(AUXBE.has(a)&&a!=='be'&&a!=='been'&&a!=='being'){const k=skipAdv(i+1);const v=w[k]||'';
      if(v==='going'&&w[k+1]==='to'&&w[k+2]&&!/^(the|a|an|my|his|her|school|work|bed)$/.test(w[k+2])){add('going_to',a+' going to '+w[k+2]);continue}
      if(isIng(v)&&v!=='going'||v==='going'){add(/^(was|were)$/.test(a)?'past_cont':'pres_cont',a+' '+v);continue}
      if(v==='being'&&isPP(w[k+1]||'')){add('passive',a+' being '+w[k+1]);continue}
      if(isPP(v)&&!/^(tired|interested|bored|excited|worried|married|surprised|pleased|scared|located|based|supposed|used|born|done)$/.test(v)||(v==='born')){add('passive',a+' '+v);add(/^(was|were)$/.test(a)?'past_simple':'pres_simple',a);continue}
      add(/^(was|were)$/.test(a)?'past_simple':'pres_simple',a);continue}
    if(a==='did'||(a==='do'||a==='does')&&b==='not'){add(a==='did'?'past_simple':'pres_simple',a+(b==='not'?' not':''));if(b==='not')i++;continue}
    if(PRON.has(a)||/^(people|students|children|everyone|nobody|someone|my|our|the)$/.test(a)){
      const k=skipAdv(i+1);const v=w[k]||'';
      const nx=w[k+1]||'';const auxLike=AUXBE.has(v)||/^(had|did|have|has|do|does)$/.test(v)||(v==='used'&&nx==='to');
      if(!auxLike&&v&&(isPast(v)&&!PP.has(v)||isPastReg(v)&&PRON.has(a)||PAST.has(v)&&PRON.has(a))){add('past_simple',v);continue}
      if(PRON.has(a)&&v&&!auxLike&&/^[a-z]+$/.test(v)&&!AUXBE.has(v)&&!/^(will|would|can|could|should|must|may|might|have|has|had|do|does|did|not|to|and|or|the|a|an)$/.test(v)){add('pres_simple',v)}
    }
  }
  const first=w[0]||'';
  if(/^(don't|do)$/.test(first)&&w[1]==='not'||/^(please)$/.test(first)||(/^[a-z]+$/.test(first)&&V2[first]&&!PRON.has(first)&&!/\?$/.test(raw.trim()))&&!tags.size)add('imper',first);
  if(!tags.size&&w.some(x=>/^(is|are|am|do|does)$/.test(x)))add('pres_simple','');
  return {s:raw,tags:[...tags],hits};
}
function analyze(text){return splitSent(text).map(analyzeSentence)}
/* ---------- mistakes ---------- */
const UNC='information|advice|furniture|equipment|luggage|baggage|homework|knowledge|news|research|traffic|money|bread|water|rice|evidence|feedback|progress|work|music|weather|accommodation|scenery|vocabulary|software|pollution|transport'.split('|');
const RULES=[
 [/\b(he|she|it)\s+(go|do|have|want|like|need|make|take|play|live|work|study|watch|say|get|think|know|come|see|eat|drink|try|use|love|hate|enjoy|feel|look|seem|teach|wash|finish)\b/gi,(m,s,v)=>[`${s} ${v.match(/(ch|sh|s|x|o)$/)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v==='have'?'has':v+'s'}`,'Chủ ngữ ngôi thứ ba số ít (he/she/it) ở hiện tại đơn: động từ thêm -s/-es (have → has).','With he/she/it in the present simple, add -s/-es to the verb (have → has).'],(t,i)=>!/\b(did|does|do|will|would|can|could|should|must|may|might|to|not|let|make|help)\s+$/i.test(t.slice(Math.max(0,i-12),i))],
 [/\b(people|they|we|i|you|children|students)\s+(is|was|has|does|goes|wants|likes|needs|thinks)\b/gi,(m,s,v)=>[`${s} ${({is:'are',was:'were',has:'have',does:'do',goes:'go',wants:'want',likes:'like',needs:'need',thinks:'think'})[v.toLowerCase()]}`,`"${s}" là chủ ngữ số nhiều (hoặc I/you) nên động từ không thêm -s, dùng are/were/have/do.`,`"${s}" takes a plural verb: are/were/have/do, no -s.`]],
 [/\b(i|you|we|they)\s+(am|is|are)\s+(agree|disagree|live|work|study|think|like|want|need|go|come|have|know)\b/gi,(m,s,b,v)=>[`${s} ${v}`,`Không dùng "${b}" trước động từ thường ở hiện tại đơn. Ví dụ: "I agree" (không phải "I am agree").`,`Don't use "${b}" before a normal verb in the present simple: "I agree", not "I am agree".`]],
 [/\b(didn't|did not|does not|doesn't|don't|do not|can|could|should|must|will|would|may|might|to)\s+(went|saw|came|took|gave|ate|bought|made|got|did|had|was|were|told|said|thought|found|left|wrote|goes|has|does|wants|likes|played|watched|worked|studied|visited|stayed)\b/gi,(m,a,v)=>{const low=v.toLowerCase();const base=BASE[low]||({goes:'go',has:'have',does:'do',wants:'want',likes:'like'})[low]||low.replace(/ied$/,'y').replace(/ed$/,'');return [`${a} ${base}`,`Sau "${a}" động từ phải ở dạng nguyên mẫu (${base}).`,`After "${a}", use the base form (${base}).`]}],
 [/\b(have|has|had)\s+(went|came|saw|ate|took|gave|wrote|did|began|drank|spoke|broke|chose|drove|flew|forgot|knew|rode|ran|sang|swam|grew|threw|wore)\b/gi,(m,a,v)=>[`${a} ${V3[BASE[v.toLowerCase()]]||v}`,`Thì hoàn thành dùng V3 (quá khứ phân từ): ${BASE[v.toLowerCase()]} – ${V2[BASE[v.toLowerCase()]]} – ${V3[BASE[v.toLowerCase()]]}.`,`Perfect tenses need the past participle: ${BASE[v.toLowerCase()]} – ${V2[BASE[v.toLowerCase()]]} – ${V3[BASE[v.toLowerCase()]]}.`]],
 [/\b(yesterday|last (?:week|month|year|night|summer|weekend|time)|\d+ (?:days|weeks|months|years) ago|in 20[01]\d)\b[^.!?]*?\b(i|we|they|he|she|you)\s+(go|come|see|buy|eat|have|take|make|get|do|visit|play|watch|meet|stay|travel)\b/gi,(m,tm,s,v)=>[m.replace(new RegExp('\\b'+s+'\\s+'+v+'\\b','i'),`${s} ${V2[v.toLowerCase()]||ved(v)}`),`Có mốc thời gian quá khứ ("${tm}") nên động từ phải chia quá khứ đơn.`,`A past time marker ("${tm}") needs the past simple.`]],
 [/\b(i|we|they|he|she|you)\s+(go|come|see|buy|eat|have|take|make|get|do|visit|play|watch|meet|stay|travel)\b[^.!?]*?\b(yesterday|last (?:week|month|year|night|summer|weekend)|\d+ (?:days|weeks|months|years) ago)\b/gi,(m,s,v,tm)=>[m.replace(new RegExp('\\b'+s+'\\s+'+v+'\\b','i'),`${s} ${V2[v.toLowerCase()]||ved(v)}`),`Có mốc thời gian quá khứ ("${tm}") nên động từ phải chia quá khứ đơn.`,`A past time marker ("${tm}") needs the past simple.`]],
 [/\bsince\s+(\d+|two|three|four|five|six|ten|many|several)\s+(years|months|weeks|days|hours)\b/gi,(m,n,u)=>[`for ${n} ${u}`,'Dùng "for" + khoảng thời gian (for 3 years); "since" + mốc thời gian (since 2020).','Use "for" + a period (for 3 years) and "since" + a point in time (since 2020).']],
 [/\b(i|we|they|he|she)\s+(live|work|study|know|learn)\s+(?:here|there|in [A-Z]?\w+)?\s*(since|for)\b/gi,(m,s,v,p)=>[`${s} ${/^(he|she)$/i.test(s)?'has':'have'} ${ved(v)} … ${p}`,`Với "${p}" chỉ khoảng thời gian kéo dài đến hiện tại, dùng hiện tại hoàn thành (I have lived here since 2020).`,`With "${p}" for a period up to now, use the present perfect (I have lived here since 2020).`]],
 [new RegExp('\\b(a lot of|many|several|some|these|those)\\s+('+UNC.join('|')+')s\\b','gi'),(m,q,n)=>[`${q.toLowerCase()==='many'||q.toLowerCase()==='several'?'a lot of':q} ${n}`,`"${n}" là danh từ không đếm được – không thêm -s, không dùng "many".`,`"${n}" is uncountable — no -s and no "many".`]],
 [new RegExp('\\b(an?)\\s+('+UNC.join('|')+')\\b','gi'),(m,a,n)=>[`${n==='advice'||n==='information'||n==='news'?'a piece of '+n:'some '+n}`,`"${n}" không đếm được nên không dùng a/an. Dùng "some ${n}" hoặc "a piece of ${n}".`,`"${n}" is uncountable — use "some ${n}" or "a piece of ${n}", not a/an.`]],
 [/\bmany\s+(information|advice|money|time|traffic|homework|furniture|pollution|water|rice)\b/gi,(m,n)=>[`much ${n} / a lot of ${n}`,`"${n}" không đếm được: dùng "much" hoặc "a lot of", không dùng "many".`,`"${n}" is uncountable: use "much" or "a lot of", not "many".`]],
 [/\ba\s+(hour|honest|honour|heir|MBA|MC|FAQ)\b/gi,(m,n)=>[`an ${n}`,`"${n}" bắt đầu bằng nguyên âm khi đọc nên dùng "an".`,`"${n}" starts with a vowel sound, so use "an".`]],
 [/\ban\s+(university|uniform|union|unit|user|European|one|useful|unique|usual)\b/gi,(m,n)=>[`a ${n}`,`"${n}" đọc bắt đầu bằng âm /j/ hoặc /w/ nên dùng "a".`,`"${n}" starts with a /j/ or /w/ sound, so use "a".`]],
 [/\bmore\s+(better|worse|bigger|smaller|easier|cheaper|faster|older|younger|happier|higher|lower|larger)\b/gi,(m,a)=>[a,`"${a}" đã là so sánh hơn, không thêm "more".`,`"${a}" is already comparative — drop "more".`]],
 [/\bthe most\s+(best|biggest|largest|smallest|easiest|cheapest|highest|worst)\b/gi,(m,a)=>[`the ${a}`,`"${a}" đã là so sánh nhất, không thêm "most".`,`"${a}" is already superlative — drop "most".`]],
 [/\b(can|must|should|will|might|may|could|would)\s+to\s+(\w+)/gi,(m,a,v)=>[`${a} ${v}`,`Sau động từ khuyết thiếu "${a}" không dùng "to".`,`No "to" after the modal "${a}".`]],
 [/\b(want|need|plan|decide|hope|would like|try|learn|forget|promise|agree|refuse|expect)\s+(go|do|buy|be|have|make|get|see|study|work|travel|visit|learn|eat|take)\b/gi,(m,a,v)=>[`${a} to ${v}`,`"${a}" + to + V.`,`"${a}" is followed by "to + verb".`]],
 [/\b(enjoy|finish|avoid|mind|suggest|recommend|consider|keep|practise|practice|spend time)\s+to\s+(\w+)/gi,(m,a,v)=>[`${a} ${ing(v)}`,`"${a}" + V-ing (không dùng "to V").`,`"${a}" is followed by -ing, not "to + verb".`]],
 [/\blook(?:ing)? forward to\s+(see|meet|hear|work|go|visit|have)\b/gi,(m,v)=>[`look forward to ${ing(v)}`,'"look forward to" + V-ing ("to" ở đây là giới từ).','"look forward to" + -ing ("to" is a preposition here).']],
 [/\bused to\s+(\w+ing)\b/gi,(m,v)=>[`used to ${v.replace(/ing$/,'')}`,'"used to" (thói quen quá khứ) + V nguyên mẫu. Nếu muốn nói "quen với" thì dùng "be used to + V-ing".','"used to" (past habit) + base verb. For "be accustomed to", use "be used to + -ing".']],
 [/\b(discuss|marry|enter|reach|attend|contact|approach)\s+(about|with|to|into|in)\b/gi,(m,v,p)=>[v,`"${v}" là ngoại động từ, không cần giới từ "${p}" (discuss the problem, marry someone).`,`"${v}" takes a direct object — no "${p}".`]],
 [/\b(explain|describe|suggest|say)\s+(me|him|her|us|them)\b/gi,(m,v,o)=>[`${v} to ${o}`,`Nói "${v} (something) to ${o}", không nói "${v} ${o}".`,`Say "${v} (something) to ${o}", not "${v} ${o}".`]],
 [/\b(very|so)\s+(like|love|enjoy|want|hate)\b/gi,(m,a,v)=>[`really ${v}`,`Không dùng "${a}" trước động từ. Dùng "really ${v}" hoặc "${v} … very much".`,`Don't put "${a}" before a verb: say "really ${v}" or "${v} … very much".`]],
 [/\bthere (have|has)\b/gi,(m,h)=>[`there ${h==='has'?'is':'are'}`,'Muốn nói "có" (tồn tại) dùng "there is/are", không dùng "there have".','To say something exists, use "there is/are", not "there have".']],
 [/\b(in|on) the other hand\b/gi,(m,p)=>p.toLowerCase()==='on'?null:['on the other hand','Cụm đúng là "on the other hand" (mặt khác).','The phrase is "on the other hand".']],
 [/\b(at|in)\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/gi,(m,p,d)=>[`on ${d}`,'Dùng "on" với thứ trong tuần (on Monday).','Use "on" with days (on Monday).']],
 [/\b(on|at)\s+(january|february|march|april|may|june|july|august|september|october|november|december|19\d\d|20\d\d|summer|winter|spring|autumn)\b/gi,(m,p,d)=>/^may$/i.test(d)&&p.toLowerCase()==='at'?null:[`in ${d}`,'Dùng "in" với tháng, năm, mùa (in May, in 2020, in summer).','Use "in" with months, years and seasons.']],
 [/\b(everyone|everybody|each \w+|nobody|someone)\s+(have|are|were|do|go|want|like|need)\b/gi,(m,s,v)=>[`${s} ${({have:'has',are:'is',were:'was',do:'does',go:'goes',want:'wants',like:'likes',need:'needs'})[v.toLowerCase()]}`,`"${s}" đi với động từ số ít.`,`"${s}" takes a singular verb.`]],
 [/\beach\s+(students|people|countries|children|members|days|persons)\b/gi,(m,n)=>[`each ${n.replace(/ies$/,'y').replace(/ren$/,'').replace(/people/,'person').replace(/s$/,'')}`,'"each/every" + danh từ số ít.','"each/every" + singular noun.']],
 [/(^|[^A-Za-z'.])i(?=[\s',!?]|$)/g,(m,a)=>['I','Đại từ "I" luôn viết hoa.','The pronoun "I" is always capitalised.']],
 [/\b(\w+)\s+\1\b/gi,(m,w)=>/^(that|had|very|bye|no|so)$/i.test(w)?null:[w,`Lặp từ "${w}".`,`Repeated word "${w}".`]],
 [/\bmarried with\b/gi,()=>['married to','Dùng "married to someone" (kết hôn với ai).','Use "married to someone".']],
 [/\bdepend of\b/gi,()=>['depend on','Dùng "depend on".','Use "depend on".']],
 [/\b(arrive)\s+to\b/gi,()=>['arrive in/at','"arrive in" + thành phố/quốc gia, "arrive at" + địa điểm nhỏ; không dùng "arrive to".','"arrive in" a city/country, "arrive at" a place — not "arrive to".']],
 [/\bmake (homework|exercise|a mistake?s?)\b/gi,(m,n)=>/mistake/.test(n)?null:[`do ${n}`,`Dùng "do ${n}" (collocation).`,`The collocation is "do ${n}".`]],
 [/\b(lose|lost)\s+(the|a)?\s*(bus|train|flight|plane)\b/gi,(m,v,a,n)=>[`miss${v.toLowerCase()==='lost'?'ed':''} ${a?a+' ':''}${n}`,'Lỡ (chuyến xe) là "miss the bus", không phải "lose".','For transport, say "miss the bus", not "lose".']],
 [/\b(?:i|we|they|you)\s+(?:am|are)\s+(?:boring|exciting|interesting|tiring|confusing|amazing)\b/gi,(m)=>[m.replace(/ing\b/,'ed'),'Cảm giác của người dùng đuôi -ed (I am bored); -ing tả thứ gây ra cảm giác (The film is boring).','Use -ed for how people feel (I am bored); -ing for the cause (The film is boring).']],
 [/\b(he|she|it|this|that|there)\s+(?:is|was)\s+(\w+)\s+(?:than)\b/gi,(m,s,a)=>/^(more|less|better|worse|\w+er)$/i.test(a)?null:[`${s} is more ${a} than`,`So sánh hơn: tính từ ngắn + -er, tính từ dài dùng "more" (more ${a} than).`,`Comparatives: short adjective + -er, long adjective with "more".`]],
];
function check(text){
  const t=String(text||'');const out=[];
  RULES.forEach(([re,fn,guard])=>{re.lastIndex=0;let m;while((m=re.exec(t))){if(m[0]==='')
  {re.lastIndex++;continue}if(guard&&!guard(t,m.index,m))continue;const r=fn(...m);if(!r)continue;
    if(r[1].startsWith('Đại từ')){const k=m.index+m[1].length;out.push({i:k,j:k+1,bad:'i',fix:'I',vi:r[1],en:r[2]});continue}
    out.push({i:m.index,j:m.index+m[0].length,bad:m[0],fix:r[0],vi:r[1],en:r[2]})}});
  out.sort((a,b)=>a.i-b.i);const res=[];let last=-1;out.forEach(o=>{if(o.i>=last){res.push(o);last=o.j}});return res;
}
const ing=v=>{v=v.toLowerCase();if(/ie$/.test(v))return v.slice(0,-2)+'ying';if(/[^e]e$/.test(v)&&!/(ee|ye|oe)$/.test(v))return v.slice(0,-1)+'ing';if(/^(run|swim|stop|sit|get|put|plan|shop|begin|travel)$/.test(v))return v+(v==='travel'?'ling':v.slice(-1)+'ing');return v+'ing'};
const ved=v=>{v=v.toLowerCase();if(V3[v])return V3[v];if(/e$/.test(v))return v+'d';if(/[^aeiou]y$/.test(v))return v.slice(0,-1)+'ied';if(/^(stop|plan|shop)$/.test(v))return v+v.slice(-1)+'ed';return v+'ed'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function mark(sent,hits){let h=esc(sent);hits.forEach(([k,ph])=>{if(!ph)return;const re=new RegExp('\\b('+ph.split(' ').map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join("[\\s’']+(?:not\\s+|n't\\s+|never\\s+|always\\s+|already\\s+|just\\s+|also\\s+|often\\s+|usually\\s+|ever\\s+|really\\s+|recently\\s+|only\\s+|still\\s+|probably\\s+)*")+')\\b','i');h=h.replace(re,`<mark class="gt" style="--c:${T[k][6]}" title="${esc(T[k][0])}">$1</mark>`)});return h}
function html(text,o){o=o||{};const L=o.lang==='en'?1:0;const A=analyze(text);const used={};A.forEach(a=>a.tags.forEach(k=>used[k]=(used[k]||0)+1));
  const ks=Object.keys(used).sort((a,b)=>used[b]-used[a]);
  let h=`<div class="gbox"><div class="gsum"><b>${L?'Tenses & structures found':'Các thì & cấu trúc trong bài'}</b>${ks.map(k=>`<span class="gtag" style="--c:${T[k][6]}">${esc(T[k][L])} · ${used[k]}</span>`).join('')||`<span class="lbl">${L?'Nothing detected.':'Chưa nhận ra cấu trúc nào.'}</span>`}</div>`;
  h+=`<ol class="gsent">${A.map(a=>`<li><span class="gs">${mark(a.s,a.hits)}</span>${a.tags.length?`<span class="gl">${a.tags.map(k=>`<i style="--c:${T[k][6]}">${esc(T[k][L])}</i>`).join('')}</span>`:''}</li>`).join('')}</ol>`;
  h+=`<details class="gref"><summary>${L?'How to use these tenses':'Cách dùng các thì xuất hiện'}</summary>${ks.map(k=>`<div class="gref1" style="--c:${T[k][6]}"><b>${esc(T[k][L])}</b> <code>${esc(T[k][2])}</code><p>${esc(T[k][3+L])}</p><small>${L?'Signal words':'Dấu hiệu'}: ${esc(T[k][5])}</small></div>`).join('')}</details>`;
  if(o.check){const E=check(text);h+=`<div class="gchk"><b>${L?'Grammar check':'Kiểm tra ngữ pháp'}</b> ${E.length?`<span class="gbad">${E.length} ${L?'possible issue(s)':'lỗi có thể có'}</span>`:`<span class="gok">${L?'No common mistakes found ✓':'Không thấy lỗi phổ biến ✓'}</span>`}${E.length?`<ul>${E.map(e=>`<li><s>${esc(e.bad)}</s> → <b>${esc(e.fix)}</b><br><span>${esc(L?e.en:e.vi)}</span></li>`).join('')}</ul>`:''}<p class="lbl" style="margin:6px 0 0;font-size:12px">${L?'Rule-based checker: catches common learner mistakes only, not every error.':'Bộ kiểm tra theo quy tắc: chỉ bắt các lỗi phổ biến của người học, không phát hiện được mọi lỗi.'}</p></div>`}
  return h+'</div>'}
window.GR={analyze,check,html,T,splitSent,V2,V3};
})();
