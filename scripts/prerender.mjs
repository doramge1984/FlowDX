// 빌드된 dist/index.html에 실제 본문 HTML과 구조화 데이터를 미리 채워 넣습니다.
// 네이버·구글·AI 검색 봇은 자바스크립트를 실행하지 않아도 내용을 읽을 수 있게 됩니다.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const { render, jsonLd } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const file = path.join(root, 'dist/index.html');
const html = fs.readFileSync(file, 'utf8')
  .replace('<!--app-html-->', render())
  .replace('<!--json-ld-->', jsonLd());
fs.writeFileSync(file, html);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerendered dist/index.html');
