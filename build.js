'use strict';

// 在项目目录运行 node build.js，无需安装依赖。
const fs = require('node:fs');
const path = require('node:path');
const read = (name, encoding = 'utf8') => fs.readFileSync(path.join(__dirname, name), encoding);
const scripts = [];
const required = new Set([
  'style.css',
  'hero.svg',
  'ledger.js',
  'objects-a.js',
  'objects-b.js',
  'app.js',
]);
const references =
  /<link\s+rel="stylesheet"\s+href="(style\.css)"\s*\/?>|<script\s+defer\s+src="([\w.-]+\.js)"\s*>\s*<\/script>|src="(hero\.svg)"/g;

// 回调只处理原始 HTML 中的引用，避免把源码里的 $&、$1 等当作替换指令。
const html = read('index.html').replace(references, (tag, css, js, image) => {
  required.delete(css || js || image);
  if (image) return 'src="data:image/svg+xml;base64,' + read(image, 'base64') + '"';
  if (css) return '<style>\n' + read(css) + '\n</style>';
  const source = read(js).replace(/<\/script/gi, (match) => '<\\/' + match.slice(2));
  scripts.push('<script>\n' + source + '\n</script>');
  return '';
});

if (required.size) throw new Error('未找到资源引用：' + [...required].join('、'));
const bodyEnd = html.lastIndexOf('</body>');
if (bodyEnd < 0) throw new Error('缺少 </body>');
// 内联脚本不支持 defer，改在页面内容之后按原顺序执行。
const page = html.slice(0, bodyEnd) + scripts.join('\n') + '\n' + html.slice(bodyEnd);
const output = path.join(__dirname, 'dist', 'wuli.html');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, page);
console.log('已生成 dist/wuli.html');
