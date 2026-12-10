import { useEffect, useState, type ReactNode } from 'react';
import { api } from '../api.ts';
import { useLoad } from '../hooks.ts';
import { useStore } from '../store.tsx';
import AuthForm from '../components/AuthForm.tsx';
import type { ConnRequest } from '../types.ts';

const date = (s: string) => new Date(s.replace(' ', 'T') + 'Z').toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });

export default function MePage() {
  const { me, ready } = useStore();
  if (!ready) return <div className="empty">불러오는 중…</div>;
  if (!me.user) return <AuthForm reason="가입하면 프로필과 아이디어를 올리고, 연락 요청을 주고받을 수 있어요." />;
  return <MyStuff />;
}

function MyStuff() {
  const { me, sent, received, reloadMe, reloadRequests, version, bump, toast, go, setEditingIdea } = useStore();
  const [busy, setBusy] = useState(false);
  const ideas = useLoad(() => api.ideas('', '', true), [version]);
  const pending = received.filter((r) => r.status === 'pending');
  const answered = received.filter((r) => r.status !== 'pending');
  const hasUnseen = sent.some((r) => r.unseen);

  // Opening this page counts as having seen answers to my requests.
  useEffect(() => {
    if (!hasUnseen) return;
    const id = window.setTimeout(() => api.markSeen().then(reloadRequests).catch(() => {}), 1500);
    return () => window.clearTimeout(id);
  }, [hasUnseen, reloadRequests]);

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    try {
      await fn();
      await reloadRequests();
      bump();
      toast(ok);
    } catch (e: any) {
      toast(e.message);
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await api.logout().catch(() => {});
    await reloadMe();
    toast('로그아웃했어요');
    go('home');
  };

  return (
    <section>
      <div className="card">
        <h3>📥 받은 연락 요청 {pending.length > 0 && <span className="tag hl">새 요청 {pending.length}</span>}</h3>
        {pending.length === 0 && <p className="meta">기다리는 요청이 없어요</p>}
        {pending.map((r) => (
          <div key={r.id} className="card" style={{ marginTop: 10 }}>
            <b>{r.other.name}</b> <span className="meta">· {date(r.createdAt)}</span>
            <p className="meta">{r.other.intro}</p>
            {r.ideaTitle && <span className="tag hl">💡 {r.ideaTitle}</span>}
            {r.message && <p className="dt">“{r.message}”</p>}
            <div className="btns">
              <button className="go" disabled={busy} onClick={() => run(() => api.accept(r.id), '수락했어요! 이제 서로의 연락처가 보여요')}>수락하고 연락처 공개</button>
              <button className="go ghost" disabled={busy} onClick={() => run(() => api.decline(r.id), '요청을 거절했어요')}>거절</button>
            </div>
          </div>
        ))}
        {answered.length > 0 && <p className="meta" style={{ marginTop: 12 }}>답한 요청</p>}
        {answered.map((r) => <RequestRow key={r.id} r={r} side="received" />)}
      </div>

      <div className="card">
        <h3>📩 보낸 연락 요청</h3>
        {sent.length === 0 && <p className="meta">아직 보낸 요청이 없어요. 💡 아이디어나 👥 사람에서 마음에 드는 분께 보내보세요.</p>}
        {sent.map((r) => (
          <RequestRow key={r.id} r={r} side="sent">
            {r.status === 'pending' && (
              <button className="go ghost" disabled={busy} onClick={() => run(() => api.cancel(r.id), '연락 요청을 취소했어요')}>요청 취소</button>
            )}
          </RequestRow>
        ))}
      </div>

      <h2 className="hh">내 프로필</h2>
      {me.profile ? (
        <div className="card">
          <h3>{me.profile.name}</h3>
          <p>{me.profile.intro}</p>
          <span className="tag">{me.profile.status}</span>
          <span className="tag hl">찾는 파트너: {me.profile.look}</span>
          {me.profile.education && <p className="meta">🎓 {me.profile.education}</p>}
          {me.profile.career && <p className="meta">💼 {me.profile.career}</p>}
          <p className="meta">🔒 연락 수단: {me.profile.contactType} {me.profile.contactValue} (수락한 사람에게만 공개)</p>
          <button className="go ghost" onClick={() => go('post')}>프로필 고치기</button>
        </div>
      ) : (
        <div className="card">
          <p className="meta">아직 프로필이 없어요. 프로필이 있어야 다른 사람에게 보이고, 연락 요청도 보낼 수 있어요.</p>
          <button className="go" onClick={() => go('post')}>프로필 만들기</button>
        </div>
      )}

      <h2 className="hh">내 아이디어</h2>
      {ideas.data?.length === 0 && <div className="empty">아직 아이디어가 없어요</div>}
      {ideas.data?.map((x) => (
        <div className="card" key={x.id}>
          <h3>{x.title}</h3>
          <span className="tag hl">{x.industry}</span>
          <p className="dt">{x.description}</p>
          <div className="btns">
            <button className="go ghost" onClick={() => { setEditingIdea(x); go('post'); }}>고치기</button>
            <button
              className="go danger" disabled={busy}
              onClick={() => confirm('이 아이디어를 지울까요?') && run(() => api.deleteIdea(x.id), '아이디어를 지웠어요')}
            >
              지우기
            </button>
          </div>
        </div>
      ))}

      <div className="row" style={{ marginTop: 24 }}>
        <span className="meta">{me.user!.email}로 로그인함</span>
        <button className="link" onClick={logout}>로그아웃</button>
      </div>
    </section>
  );
}

function RequestRow({ r, side, children }: { r: ConnRequest; side: 'sent' | 'received'; children?: ReactNode }) {
  const label =
    r.status === 'accepted' ? <span className="tag ok">✓ 연결됨</span>
    : r.status === 'declined' ? <span className="tag bad">{side === 'sent' ? '거절됨' : '내가 거절함'}</span>
    : <span className="tag hl">답을 기다리는 중</span>;
  return (
    <div className="card" style={{ marginTop: 10 }}>
      <div className="row" style={{ marginTop: 0 }}>
        <span><b>{r.other.name}</b> {r.unseen && side === 'sent' && <span className="tag hl">NEW</span>}</span>
        {label}
      </div>
      {r.ideaTitle && <span className="tag">💡 {r.ideaTitle}</span>}
      {r.contact && <div className="contact"><b>연락처</b> {r.contact.type}: {r.contact.value}</div>}
      {r.status === 'accepted' && !r.contact && <p className="meta">상대가 아직 연락 수단을 적지 않았어요</p>}
      {children && <div className="row">{children}</div>}
    </div>
  );
}
