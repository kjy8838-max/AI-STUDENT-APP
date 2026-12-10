import { useStore } from './store.tsx';
import type { Tab } from './types.ts';
import Home from './pages/Home.tsx';
import Ideas from './pages/Ideas.tsx';
import People from './pages/People.tsx';
import Post from './pages/Post.tsx';
import MePage from './pages/Me.tsx';

const TITLES: Record<Tab, string> = { home: '홈', ideas: '아이디어', people: '사람 찾기', post: '올리기', me: '내 정보' };
const NAV: { t: Tab; icon: string; label: string; plus?: boolean }[] = [
  { t: 'home', icon: '🏠', label: '홈' },
  { t: 'ideas', icon: '💡', label: '아이디어' },
  { t: 'post', icon: '＋', label: '올리기', plus: true },
  { t: 'people', icon: '👥', label: '사람' },
  { t: 'me', icon: '🙂', label: '내 정보' },
];

export default function App() {
  const { tab, go, toastMsg, sent, received } = useStore();
  const alerts = received.filter((r) => r.status === 'pending').length + sent.filter((r) => r.unseen).length;

  return (
    <>
      <div className="wrap">
        <div className="top">
          <b>{TITLES[tab]}</b>
          <button className="bell" aria-label={`알림 ${alerts}건`} onClick={() => go('me')}>
            🔔{alerts > 0 && <em>{alerts}</em>}
          </button>
        </div>
        {tab === 'home' && <Home />}
        {tab === 'ideas' && <Ideas />}
        {tab === 'people' && <People />}
        {tab === 'post' && <Post />}
        {tab === 'me' && <MePage />}
      </div>
      <nav className="bnav">
        {NAV.map((n) => (
          <button key={n.t} className={`${n.plus ? 'plus ' : ''}${tab === n.t ? 'on' : ''}`} onClick={() => go(n.t)}>
            <span>{n.icon}</span>
            {n.label}
          </button>
        ))}
      </nav>
      <div className={`toast${toastMsg ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
