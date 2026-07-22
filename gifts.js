const threshold=399,$=s=>document.querySelector(s),yuan=n=>'¥'+n.toLocaleString('zh-CN');

function parseRows(){return $('#rows').value.split(/\r?\n/).map(line=>{const p=line.split(/[,，\t]/).map(x=>x.trim()).filter(Boolean);if(p.length<3)return null;const price=Number(p.at(-2).replace(/[¥￥元\s]/g,'')),qty=Math.floor(Number(p.at(-1)));return Number.isFinite(price)&&price>0&&Number.isFinite(qty)&&qty>0?{name:p.slice(0,-2).join(' '),price,qty}:null}).filter(Boolean)}

function expand(rows){return rows.flatMap(r=>Array.from({length:r.qty},()=>({name:r.name,price:r.price})))}

// Finds the closest purchasable combination at or above the threshold.  As all
// festival prices are integers, a compact subset-sum table is enough here.
function closestGiftSet(items){if(!items.length)return null;const max=Math.max(...items.map(x=>x.price));const limit=threshold+max;const dp=Array(limit+1).fill(null);dp[0]=[];items.forEach((item,index)=>{for(let sum=limit-item.price;sum>=0;sum--){if(dp[sum]&&dp[sum+item.price]===null)dp[sum+item.price]=[...dp[sum],index]}});for(let sum=threshold;sum<=limit;sum++)if(dp[sum])return {sum,indices:dp[sum]};return null}

function buildPlan(items){let remaining=[...items],plans=[];while(true){const set=closestGiftSet(remaining);if(!set)break;const chosen=new Set(set.indices),groups=new Map;set.indices.forEach(i=>{const x=remaining[i],key=`${x.name}__${x.price}`,old=groups.get(key)||{...x,qty:0};old.qty++;groups.set(key,old)});plans.push({total:set.sum,items:[...groups.values()]});remaining=remaining.filter((_,i)=>!chosen.has(i))}return {plans,remaining}}

function show(){const rows=parseRows();if(!rows.length){$('#result').className='panel result empty-result';$('#result').textContent='没有识别到有效商品；请按“商品名称, 单价, 数量”每行填写。';return}const items=expand(rows),total=items.reduce((s,x)=>s+x.price,0),plan=buildPlan(items),left=plan.remaining.reduce((s,x)=>s+x.price,0);$('#result').className='panel result';$('#result').innerHTML=`<h2>具体凑单方案</h2><div class="summary"><div><span>商品总额</span><b>${yuan(total)}</b></div><div><span>可获满赠</span><b>${plan.plans.length} 份</b></div><div><span>未凑单余额</span><b>${yuan(left)}</b></div></div>${plan.plans.map((p,i)=>`<div class="plan"><b>第 ${i+1} 笔：${yuan(p.total)} · 获赠活动明信片 ×1</b><div>${p.items.map(x=>`${x.name} ×${x.qty}（${yuan(x.price*x.qty)}）`).join('；')}</div></div>`).join('')||'<div class="plan">当前商品还不足一笔满赠。</div>'}${plan.remaining.length?`<div class="plan"><b>暂不参与满赠的剩余商品</b><div>${formatRemaining(plan.remaining)}</div></div>`:''}<p class="hint">系统先寻找刚好满 ¥399 的组合；没有时取最接近 ¥399 的组合，再继续为其余商品凑单。</p>`}

function formatRemaining(items){const groups=new Map;items.forEach(x=>{const key=`${x.name}__${x.price}`,old=groups.get(key)||{...x,qty:0};old.qty++;groups.set(key,old)});return [...groups.values()].map(x=>`${x.name} ×${x.qty}（${yuan(x.price*x.qty)}）`).join('；')}

$('#calculate').onclick=show;
$('#load').onclick=()=>{const orders=JSON.parse(localStorage.getItem('ark-orders')||'[]');if(!orders.length){alert('当前浏览器没有已提交订单。你可以手动填写商品。');return}const rows=[];orders.forEach(o=>(o.items||[]).forEach(x=>{const fallback=catalog[x.id]||['未知商品',0],name=x.name||fallback[0],price=x.price||fallback[1];if(price>0)rows.push(`${name}, ${price}, ${x.qty}`)}));if(!rows.length){alert('这些订单没有可识别的商品明细。');return}$('#rows').value=rows.join('\n');show()};
