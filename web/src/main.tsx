import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initTelegram, insideTelegram } from './telegram';
import './styles.css';

initTelegram();
createRoot(document.getElementById('root')!).render(<>
  {!insideTelegram && <div className="devBadge">DEV · Telegram mock</div>}
  <App />
</>);
