const products=[
['通行认证SP·嘉年华2026',25,'通行证','IMG_7368.JPG','25元/单抽 · 150元/完整套装','多款请填写角色/款式'],['盲盒徽章SP',18,'徽章','IMG_7368.JPG','18元/单抽 · 108元/整盒','随机盲盒'],['角色亚克力立牌',50,'立牌','IMG_7368.JPG','多款 · 50元/件','艾拉、阿斯卡纶、佩佩、赫德雷、乌尔比安、瑰盐'],['立体光栅画',28,'摆件','IMG_7368.JPG','28元/件',''],['山山兔毛绒手机挂绳',68,'挂件','IMG_7368.JPG','68元/件',''],
['贴纸包',25,'文具','IMG_7369.JPG','25元/套',''],['Q版亚克力挂件',35,'挂件','IMG_7369.JPG','多款 · 35元/件','维什戴尔、Logos、佩佩、玛露西尔、乌尔比安、瑰盐'],['角色出游毛绒',58,'毛绒','IMG_7369.JPG','多款 · 58元/件','请填写角色'],['洞洞鞋套组',75,'服饰','IMG_7369.JPG','75元/套','请填写尺码'],['斗篷毯',158,'服饰','IMG_7369.JPG','158元/件',''],
['通行认证SP（多款）',25,'通行证','IMG_7370.JPG','25元/单抽 · 125元/整套','请填写角色/款式'],['盲盒徽章SP（多款）',18,'徽章','IMG_7370.JPG','18元/单抽 · 90元/整套','随机盲盒'],['镭射票套组',30,'文具','IMG_7370.JPG','30元/套',''],['立体光栅画（多款）',28,'摆件','IMG_7370.JPG','28元/件','请填写款式'],['贴纸包（多款）',32,'文具','IMG_7370.JPG','32元/套',''],
['罗德岛甄选上装',138,'服饰','IMG_7374.JPG','138元/件','请填写款式和尺码'],['罗德岛甄选多功能包',138,'服饰','IMG_7374.JPG','138元/件',''],['趴趴玩偶',68,'毛绒','IMG_7374.JPG','多款 · 68元/件','请填写角色'],['迷你徽章套组',45,'徽章','IMG_7374.JPG','多款 · 45元/套','请填写角色'],
['角色亚克力立牌（组1）',50,'立牌','IMG_7371.JPG','多款 · 50元/件','请填写角色'],['角色亚克力立牌（组2）',50,'立牌','IMG_7371.JPG','多款 · 50元/件','请填写角色'],['角色亚克力立牌（组3）',50,'立牌','IMG_7371.JPG','多款 · 50元/件','请填写角色'],['角色亚克力立牌（组4）',50,'立牌','IMG_7371.JPG','多款 · 50元/件','请填写角色'],['仿唱片亚克力摆件',75,'摆件','IMG_7371.JPG','75元/件',''],
['金属徽章（组1）',45,'徽章','IMG_7372.JPG','多款 · 45元/件','请填写角色'],['金属挂件',48,'挂件','IMG_7372.JPG','多款 · 48元/件','请填写角色'],['金属徽章（组2）',42,'徽章','IMG_7372.JPG','多款 · 42元/件','请填写角色'],['金属徽章（组3）',38,'徽章','IMG_7372.JPG','多款 · 38元/件','请填写角色'],['流沙亚克力挂件',88,'挂件','IMG_7372.JPG','多款 · 88元/件','请填写款式'],
['收藏卡套组',35,'文具','IMG_7373.JPG','多款 · 35元/套','请填写款式'],['纸雕灯箱',138,'摆件','IMG_7373.JPG','138元/件','请填写款式'],['印象手链',120,'饰品','IMG_7373.JPG','120元/件',''],['印象胸针',98,'饰品','IMG_7373.JPG','98元/件',''],['亚克力展架套组',120,'摆件','IMG_7373.JPG','120元/套','']
].map((x,i)=>({id:i,name:x[0],price:x[1],cat:x[2],img:x[3],desc:x[4],options:x[5],pos:`${18+(i%5)*17}%`}));
// Each product has its own cropped source image. This prevents the tall flyer from
// displaying the neighbouring product in a catalogue card.
products.forEach(p=>{p.thumb=`thumbs/${p.id}.jpg?v=3`;p.pos='50%'});
const GIFT_THRESHOLD=399, GIFT_NAME='2026鹰角嘉年华特色明信片';
let cart=JSON.parse(localStorage.getItem('ark-cart')||'[]'),active='全部',selected=null;
const $=s=>document.querySelector(s),money=n=>'¥'+n.toLocaleString('zh-CN');
function save(){localStorage.setItem('ark-cart',JSON.stringify(cart));renderCart();}
function renderCats(){const cats=['全部',...new Set(products.map(p=>p.cat))];$('#categories').innerHTML=cats.map(c=>`<button class="${active===c?'active':''}" data-cat="${c}">${c}</button>`).join('');document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{active=b.dataset.cat;renderCats();renderProducts()})}
function renderProducts(){const q=$('#search').value.trim().toLowerCase();let list=products.filter(p=>(active==='全部'||p.cat===active)&&(`${p.name}${p.cat}${p.options}`.toLowerCase().includes(q)));$('#productList').innerHTML=list.map(p=>`<article class="product"><button class="pic" data-detail="${p.id}"><img style="--pos:${p.pos}" src="${p.thumb}" alt="${p.name}"></button><div class="info"><h3>${p.name}</h3><div class="sub">${p.desc}</div><footer><span class="price">${money(p.price)}</span><button class="add" aria-label="添加 ${p.name}" data-detail="${p.id}">+</button></footer></div></article>`).join('')||'<p class="empty">没有找到商品</p>';document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>openProduct(+b.dataset.detail))}
function openProduct(id){selected=products[id];$('#modalBody').innerHTML=`<img class="detail-image" style="--pos:${selected.pos}" src="${selected.thumb}" alt="${selected.name}"><h2 class="detail-title">${selected.name}</h2><div class="detail-price">${money(selected.price)}</div><p class="detail-note">${selected.desc}</p>${selected.options?`<label class="option-label">角色 / 款式备注</label><input id="option" class="option-input" placeholder="${selected.options}">`:''}<div class="detail-actions"><div class="counter"><button id="minus">−</button><b id="qty">1</b><button id="plus">+</button></div><button id="addCart">加入购物车</button></div>`;let q=1;$('#minus').onclick=()=>{q=Math.max(1,q-1);$('#qty').textContent=q};$('#plus').onclick=()=>{q++;$('#qty').textContent=q};$('#addCart').onclick=()=>{add(selected,$('#option')?.value.trim()||'',q);closeModal()};openModal()}
function add(p,option,qty){let row=cart.find(x=>x.id===p.id&&x.option===option);if(row)row.qty+=qty;else cart.push({id:p.id,option,qty});save();toast('已加入购物车')}
function giftText(total){return total>=GIFT_THRESHOLD?`满赠已达成：${GIFT_NAME} ×1`:`再购 ${money(GIFT_THRESHOLD-total)}，即可获赠${GIFT_NAME} ×1`}
function renderCart(){let total=0,count=0;$('#cartItems').innerHTML=cart.length?cart.map((x,index)=>{let p=products[x.id],sum=p.price*x.qty;total+=sum;count+=x.qty;return `<div class="cart-row"><b>${p.name}</b><small>${x.option||'无款式备注'}</small><div class="row-bottom"><div class="counter"><button data-change="${index}" data-delta="-1">−</button><strong>${x.qty}</strong><button data-change="${index}" data-delta="1">+</button></div><span>${money(sum)} <button class="remove" data-remove="${index}">删除</button></span></div></div>`}).join(''):'<p class="empty">购物车还是空的<br>去选些周边吧</p>';$('#cartTotal').textContent=money(total);$('#cartCount').textContent=count;$('#giftInfo').textContent=giftText(total);$('#giftInfo').classList.toggle('qualified',total>=GIFT_THRESHOLD);document.querySelectorAll('[data-change]').forEach(b=>b.onclick=()=>{let r=cart[+b.dataset.change];r.qty+=+b.dataset.delta;if(r.qty<1)cart.splice(+b.dataset.change,1);save()});document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);save()})}
function openModal(){$('#modal').classList.add('open');$('#modal').setAttribute('aria-hidden','false')}function closeModal(){$('#modal').classList.remove('open');$('#modal').setAttribute('aria-hidden','true')}
function orderText(o){return `【2026鹰角嘉年华代购订单】\n昵称：${o.name || o.nickname}\n订单号：${o.id}\n提交时间：${o.time || new Date(o.created_at).toLocaleString('zh-CN')}\n\n${o.items.map(x=>{let p=products[x.id];return `${p.name}${x.option?'（'+x.option+'）':''} × ${x.qty}  ${money(p.price*x.qty)}`}).join('\n')}\n\n合计：${money(o.total)}\n满赠：${o.total>=GIFT_THRESHOLD?GIFT_NAME+' ×1':'未达满赠（满'+money(GIFT_THRESHOLD)+'）'}\n请管理员确认库存与付款方式。`}
async function checkout(){
    let name=$('#nickname').value.trim();

    if(!name)
        return toast('请先填写群昵称');

    if(!cart.length)
        return toast('购物车还是空的');

    let total = cart.reduce(
        (s,x)=>s+products[x.id].price*x.qty,
        0
    );

    let items = cart.map(x=>({
        id:x.id,
        name:products[x.id].name,
        option:x.option,
        qty:x.qty,
        price:products[x.id].price
    }));

    // 写入 Supabase
    const { data, error } = await supabaseClient
        .from("orders")
        .insert({
            nickname:name,
            items:items,
            total:total
        })
        .select()
        .single();


    if(error){
        console.error(error);
        toast("提交失败："+error.message);
        return;
    }


    // 生成显示用订单
    let o={
        id:data.id,
        name:name,
        time:new Date().toLocaleString('zh-CN',{
            hour12:false
        }),
        items:items,
        total:total
    };


    cart=[];
    save();
    closeCart();

    showConfirmation(o);
}
function showConfirmation(o){$('#modalBody').innerHTML=`<h2 class="detail-title">订单已生成 ✓</h2><p class="detail-note">请复制下面的订单内容，发送给代购管理员确认。订单也会暂存在此浏览器的“我的订单”中。</p><pre class="order">${orderText(o)}</pre><button class="secondary" id="copyOrder">复制订单文本</button>`;$('#copyOrder').onclick=async()=>{try{await navigator.clipboard.writeText(orderText(o));toast('订单已复制')}catch{toast('请手动选中复制')}};openModal()}
async function showOrders(){

    let nickname = $('#nickname').value.trim();

    if(!nickname){
        toast('请先填写群昵称');
        return;
    }


    let {data,error}=await supabaseClient
        .from('orders')
        .select('*')
        .eq('nickname', nickname)
        .order('created_at',{ascending:false});


    if(error){
        toast('订单读取失败');
        console.log(error);
        return;
    }


    $('#modalBody').innerHTML=
    `
    <h2 class="detail-title">我的订单</h2>

    <div class="orders">

    ${
    data.length?

    data.map(o=>`

    <div class="order">

        <h3>${o.nickname}</h3>

        <small>
        ${new Date(o.created_at).toLocaleString()}
        · ¥${o.total}
        </small>


        <pre>
${o.items.map(x=>
`${x.name}${x.option?'（'+x.option+'）':''} × ${x.qty} ¥${x.price*x.qty}`
).join('\n')}
        </pre>

    </div>

    `).join('')

    :

    '<p class="empty">暂时没有订单</p>'

    }

    </div>
    `;


    openModal();

}
function closeCart(){$('#cart').classList.remove('open');$('#cart').setAttribute('aria-hidden','true')}function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1800)}
$('#openCart').onclick=()=>{$('#cart').classList.add('open');$('#cart').setAttribute('aria-hidden','false')};$('#checkout').onclick=checkout;$('#showOrders').onclick=showOrders;$('#search').oninput=renderProducts;document.querySelectorAll('.close').forEach(b=>b.onclick=()=>{closeModal();closeCart()});$('#modal').onclick=e=>{if(e.target===$('#modal'))closeModal()};$('#nickname').value=localStorage.getItem('ark-name')||'';$('#nickname').oninput=e=>localStorage.setItem('ark-name',e.target.value);renderCats();renderProducts();renderCart();
