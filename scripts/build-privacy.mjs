import {readFileSync,writeFileSync} from 'node:fs';
const source=readFileSync(new URL('../privacy.md',import.meta.url),'utf8');
const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const inline=value=>escape(value).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^ )]+|mailto:[^ )]+)\)/g,'<a href="$2">$1</a>');
let list=false;const rows=[];
for(const line of source.split(/\r?\n/)){
 if(line.startsWith('- ')){if(!list){rows.push('<ul>');list=true;}rows.push('<li>'+inline(line.slice(2))+'</li>');continue;}
 if(list){rows.push('</ul>');list=false;}
 if(!line)continue;
 if(line.startsWith('# '))rows.push('<h1>'+inline(line.slice(2))+'</h1>');
 else if(line.startsWith('## '))rows.push('<h2>'+inline(line.slice(3))+'</h2>');
 else rows.push('<p>'+inline(line)+'</p>');
}
if(list)rows.push('</ul>');
const style=':root{color-scheme:light;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#183447;background:#f5f9fc}*{box-sizing:border-box}body{margin:0}header{background:#fff;border-bottom:1px solid #e1ebf2}.bar{max-width:1000px;margin:auto;min-height:88px;padding:20px 28px;display:flex;align-items:center;justify-content:space-between;gap:20px}.brand{display:flex;gap:12px;align-items:center}.brand-icon{width:42px;height:42px}.wordmark{width:170px;height:auto}a{color:#087ebc;text-underline-offset:3px}.back{padding:10px 16px;border:1px solid #d9e7f1;border-radius:24px;text-decoration:none;font-size:14px;white-space:nowrap}main{max-width:944px;margin:40px auto;padding:42px 48px;background:#fff;border:1px solid #e1ebf2;border-radius:20px}h1{font-size:clamp(26px,4vw,38px);line-height:1.22;letter-spacing:-1px;margin:0 0 20px;color:#102d40}h2{font-size:22px;line-height:1.4;margin:34px 0 12px;color:#102d40}p,li{font-size:16px;line-height:1.8;overflow-wrap:anywhere}p{margin:12px 0}ul{padding-left:24px}li{margin:6px 0}footer{max-width:944px;margin:0 auto;padding:0 28px 36px;font-size:13px;color:#698394}@media(max-width:650px){.bar{padding:16px;flex-wrap:wrap}.wordmark{width:145px}main{margin:20px 12px;padding:26px 20px;border-radius:14px}h2{font-size:20px}}';
const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="description" content="Политика конфиденциальности расширения YouPoisk: данные, хранение, разрешения и удаление аккаунта."><title>Политика конфиденциальности — YouPoisk</title><link rel="canonical" href="https://youpoisk.github.io/privacy/"><link rel="icon" href="/assets/icon.svg"><style>'+style+'</style></head><body><header><div class="bar"><a class="brand" href="https://youpoisk.github.io/web/" aria-label="YouPoisk"><img class="brand-icon" src="/assets/icon.svg" alt=""><img class="wordmark" src="/assets/wordmark.svg" alt="YouPoisk"></a><a class="back" href="https://youpoisk.github.io/web/">Открыть YouPoisk ↗</a></div></header><main>'+rows.join('\n')+'</main><footer>© 2026 x262e · <a href="mailto:x262eyoupoisk@gmail.com">x262eyoupoisk@gmail.com</a></footer></body></html>\n';
writeFileSync(new URL('../site/privacy/index.html',import.meta.url),html);
console.log('Policy built: '+(html.match(/<h2>/g)||[]).length+' sections');
