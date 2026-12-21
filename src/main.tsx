import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// index.html에는 검색엔진용으로 미리 그려둔 HTML이 들어 있고, 브라우저에서는 같은 화면을 다시 그립니다.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
