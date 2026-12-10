import { useEffect, useState } from 'react';

const KEY = 'needs_install_dismissed';

interface PromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const standalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** Offers "홈 화면에 추가": a one-tap button where the browser supports it, instructions on iPhone/iPad. */
export default function InstallBanner() {
  const [prompt, setPrompt] = useState<PromptEvent | null>(null);
  const [hidden, setHidden] = useState(() => standalone() || localStorage.getItem(KEY) === '1');

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as PromptEvent);
    };
    const onInstalled = () => setHidden(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (hidden || (!prompt && !isIOS())) return null;

  const close = () => {
    localStorage.setItem(KEY, '1');
    setHidden(true);
  };

  return (
    <div className="card install">
      <img src="/icon-192.png" alt="" width={44} height={44} />
      <div style={{ flex: 1 }}>
        <b>Needs를 앱처럼 쓰세요</b>
        {prompt ? (
          <p className="meta">홈 화면에 추가하면 아이콘을 눌러 바로 열 수 있어요.</p>
        ) : (
          <p className="meta">Safari 아래쪽 <b>공유 버튼(⬆︎)</b>을 누르고 <b>“홈 화면에 추가”</b>를 골라주세요.</p>
        )}
        <div className="btns">
          {prompt && (
            <button
              className="go"
              onClick={async () => {
                await prompt.prompt();
                const { outcome } = await prompt.userChoice;
                setPrompt(null);
                if (outcome === 'accepted') setHidden(true);
              }}
            >
              홈 화면에 추가
            </button>
          )}
          <button className="go ghost" onClick={close}>닫기</button>
        </div>
      </div>
    </div>
  );
}
