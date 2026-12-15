// 각 작업 폴더의 최신 결과물을 사이트로 복사합니다.
// 사용: node 업데이트.js → git commit/push 하면 Vercel이 자동으로 다시 배포합니다.
const fs = require('fs'), path = require('path');
const W = path.join(__dirname, '..');
const pages = {
  'upscale': '이미지자동화/결과물/해내미 업스케일.html',
  'book-preview': '이미지자동화/결과물/해냄에듀 책 미리보기_확대광각.html',
  'pdf-check': '인쇄체크리스트/결과물/해내미PDF안전확인판.html',
  'typeset-preview': 'pdf-flipbook/해냄에듀 조판 미리보기.html',
};
for (const [dir, src] of Object.entries(pages)) {
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
  fs.copyFileSync(path.join(W, src), path.join(__dirname, dir, 'index.html'));
  console.log(`/${dir}/  ←  ${src}`);
}
