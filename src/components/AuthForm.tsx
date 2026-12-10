import { useState, type FormEvent } from 'react';
import { api } from '../api.ts';
import { useStore } from '../store.tsx';

export default function AuthForm({ reason }: { reason?: string }) {
  const { reloadMe, toast } = useStore();
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'signup') await api.signup(email, password);
      else await api.login(email, password);
      await reloadMe();
      toast(mode === 'signup' ? '가입했어요! 이제 프로필을 만들어보세요' : '로그인했어요');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>{mode === 'signup' ? '회원가입' : '로그인'}</h3>
      {reason && <p className="meta">{reason}</p>}
      <div className="seg" style={{ marginTop: 10 }}>
        <button type="button" className={mode === 'signup' ? 'on' : ''} onClick={() => setMode('signup')}>처음이에요</button>
        <button type="button" className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>이미 가입했어요</button>
      </div>
      <label htmlFor="au-email">이메일</label>
      <input id="au-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="au-pw">비밀번호{mode === 'signup' && ' (8자 이상)'}</label>
      <input
        id="au-pw" type="password" required minLength={mode === 'signup' ? 8 : undefined}
        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
        value={password} onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="err">{error}</p>}
      <button className="go wide" disabled={busy}>{busy ? '잠시만요…' : mode === 'signup' ? '가입하기' : '로그인'}</button>
      <p className="meta" style={{ marginTop: 10 }}>이메일은 다른 사람에게 보이지 않아요.</p>
    </form>
  );
}
