import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

function mountApp() {
  const container = document.getElementById('root');
  if (!container) return;
  if (container.dataset.mounted === 'true') return;
  container.dataset.mounted = 'true';

  try {
    if (container.hasChildNodes()) {
      hydrateRoot(container, <App />);
    } else {
      createRoot(container).render(<App />);
    }
  } catch {
    container.innerHTML = '';
    createRoot(container).render(<App />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
