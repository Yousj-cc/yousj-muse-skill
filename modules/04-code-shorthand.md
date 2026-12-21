# 模块四：代码简写

简写不是炫技：短、清楚、不埋坑。下面全部可直接用。

## JavaScript
```js
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const on=(el,ev,fn)=>el.addEventListener(ev,fn);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const fmt=n=>n.toLocaleString('zh-CN');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 防抖/节流
const debounce=(fn,ms=200)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}};
const throttle=(fn,ms=100)=>{let last=0;return(...a)=>{const n=Date.now();if(n-last>=ms){last=n;fn(...a)}}};
// 安全取嵌套
const get=(o,p,d)=>p.split('.').reduce((x,k)=>x?.[k],o)??d;
// 请求一行
const jget=async u=>(await fetch(u)).json();
const jpost=async(u,b)=>(await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})).json();
// 本地存取
const store={get(k,d){try{return JSON.parse(localStorage[k])??d}catch{return d}},set(k,v){localStorage[k]=JSON.stringify(v)}};
```

## CSS
```css
*{box-sizing:border-box} img{max-width:100%;display:block}
.center{display:grid;place-items:center}
.row{display:flex;align-items:center;gap:12px}
.col{display:flex;flex-direction:column;gap:12px}
.ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.clamp2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
```
变量管全局：颜色/圆角/间距/阴影全进 `:root`，改主题只改一处。

## Python
```python
import json,pathlib
P=pathlib.Path
read=lambda p:P(p).read_text(encoding='utf-8')
write=lambda p,s:P(p).write_text(s,encoding='utf-8')
jread=lambda p:json.loads(read(p))
jwrite=lambda p,o:write(p,json.dumps(o,ensure_ascii=False,indent=2))
chunks=lambda xs,n:[xs[i:i+n] for i in range(0,len(xs),n)]
```
列表推导、字典合并 `{**a,**b}`、海象运算符只在读起来更顺时用。

## 终端一行
```bash
python3 -m http.server 8000        # 本地预览
git add -A && git commit -m "msg" && git push
du -sh */ | sort -rh | head        # 谁占空间
ss -tlnp | grep LISTEN             # 谁在监听
tail -f app.log                    # 跟日志
```

## 简写红线
- 不写读不懂的单字母变量（循环计数除外）
- 不嵌套三元超过两层
- 简写省的是打字，不是可读性；半年后自己看不懂就不许写
