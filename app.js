const $=id=>document.getElementById(id);
const num=id=>Number($(id).value);
const fmt=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—';
let lastSignal='WAIT';
function analyze(){
 const ids=['price','ema20','ema50','rsi','macd','macds','atr'];
 if(ids.some(id=>$(id).value.trim()==='')){$('notice').textContent='Market data အားလုံး ဖြည့်ပါ။';return;}
 const p=num('price'),e20=num('ema20'),e50=num('ema50'),r=num('rsi'),m=num('macd'),ms=num('macds'),a=num('atr');
 if(![p,e20,e50,r,m,ms,a].every(Number.isFinite)||p<=0||a<=0||r<0||r>100){$('notice').textContent='ထည့်ထားသော တန်ဖိုးများကို ပြန်စစ်ပါ။';return;}
 const bull=e20>e50&&p>e20&&r>50&&m>ms;
 const bear=e20<e50&&p<e20&&r<50&&m<ms;
 let signal='WAIT',why='Indicators မညီညွတ်သေးပါ။ Trade မဝင်ဘဲ စောင့်ပါ။',conf='Low';
 if(bull){signal='BUY';why='EMA20 > EMA50, Price > EMA20, RSI > 50 နှင့် MACD > Signal — bullish conditions ပြည့်စုံသည်။';conf='Rule alignment: 4/4';}
 if(bear){signal='SELL';why='EMA20 < EMA50, Price < EMA20, RSI < 50 နှင့် MACD < Signal — bearish conditions ပြည့်စုံသည်။';conf='Rule alignment: 4/4';}
 lastSignal=signal;$('signal').textContent=signal;$('confidence').textContent=conf;$('reason').textContent=why;$('updated').textContent='Analyzed: '+new Date().toLocaleString();
 const dist=a*num('mult'),rr=num('rr'),balance=num('balance'),risk=num('risk');
 if(dist>0&&rr>0&&balance>0&&risk>0&&risk<=1){$('stopdist').textContent=fmt(dist,3);$('riskamt').textContent='$'+fmt(balance*risk/100);$('sl').textContent=signal==='BUY'?fmt(p-dist,3):signal==='SELL'?fmt(p+dist,3):'—';$('tp').textContent=signal==='BUY'?fmt(p+dist*rr,3):signal==='SELL'?fmt(p-dist*rr,3):'—';}
 else{$('sl').textContent=$('tp').textContent=$('riskamt').textContent=$('stopdist').textContent='—';}
 $('notice').textContent='Signal တွက်ချက်ပြီးပါပြီ။ ဒါဟာ order မဟုတ်ပါ။';
}
function mark(action){$('notice').textContent=`${action} ကို ${new Date().toLocaleString()} တွင် local app မှတ်တမ်းအဖြစ် မှတ်သားရန်ရွေးချယ်ခဲ့သည်။ MT5 order မပို့ပါ။`;}
$('analyze').addEventListener('click',analyze);
$('reset').addEventListener('click',()=>{['price','ema20','ema50','rsi','macd','macds','atr'].forEach(id=>$(id).value='');$('signal').textContent='WAIT';$('confidence').textContent='Indicator check မလုပ်ရသေးပါ';$('reason').textContent='MT5 M15 chart မှ indicator တန်ဖိုးတွေ ထည့်ပြီး Analyze ကိုနှိပ်ပါ။';$('sl').textContent=$('tp').textContent=$('riskamt').textContent=$('stopdist').textContent='—';});
$('buy').addEventListener('click',()=>mark('BUY'));$('sell').addEventListener('click',()=>mark('SELL'));$('wait').addEventListener('click',()=>mark('WAIT'));
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
