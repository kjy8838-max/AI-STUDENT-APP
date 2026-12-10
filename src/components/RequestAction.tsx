import { useState } from 'react';
import { api } from '../api.ts';
import { useStore } from '../store.tsx';
import { LIMITS } from '../../shared/constants.ts';

/** The "연락 요청 보내기" area on a card, reflecting where things stand with this person. */
export default function RequestAction({ toUserId, ideaId = null }: { toUserId: number; ideaId?: number | null }) {
  const { me, sent, received, reloadRequests, toast, go } = useStore();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  if (me.user?.id === toUserId) return <div className="row"><span className="tag">내가 올린 글</span></div>;

  const mine = sent.find((r) => r.other.userId === toUserId);
  const theirs = received.find((r) => r.other.userId === toUserId);

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    try {
      await fn();
      await reloadRequests();
      toast(ok);
      setOpen(false);
      setMsg('');
    } catch (e: any) {
      toast(e.message);
    } finally {
      setBusy(false);
    }
  };

  const connected = mine?.status === 'accepted' ? mine : theirs?.status === 'accepted' ? theirs : null;
  if (connected) {
    return (
      <div className="contact">
        <b>✓ 연결됐어요</b>
        {connected.contact ? <div>{connected.contact.type}: {connected.contact.value}</div> : <div className="meta">상대가 아직 연락 수단을 적지 않았어요</div>}
      </div>
    );
  }

  if (mine) {
    return mine.status === 'pending' ? (
      <div className="row">
        <span className="tag hl">✓ 요청 보냄 · 답을 기다리는 중</span>
        <button className="go ghost" disabled={busy} onClick={() => run(() => api.cancel(mine.id), '연락 요청을 취소했어요')}>
          요청 취소
        </button>
      </div>
    ) : (
      <div className="row"><span className="tag bad">상대가 이번 요청은 거절했어요</span></div>
    );
  }

  if (theirs?.status === 'pending') {
    return (
      <div className="row">
        <span className="tag hl">이분이 먼저 연락 요청을 보냈어요</span>
        <button className="go" onClick={() => go('me')}>받은 요청 보기</button>
      </div>
    );
  }

  const start = () => {
    if (!me.user) {
      toast('로그인하면 연락 요청을 보낼 수 있어요');
      go('me');
    } else if (!me.profile) {
      toast('먼저 프로필을 만들어주세요. 상대가 나를 알 수 있어야 해요');
      go('post');
    } else setOpen(true);
  };

  if (!open) return <button className="go" onClick={start}>연락 요청 보내기</button>;

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <label>함께 보낼 한마디 (선택)</label>
      <textarea rows={2} maxLength={LIMITS.message} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="예: 아이디어가 흥미로워요. 개발을 맡을 수 있어요!" />
      <div className="btns">
        <button className="go" disabled={busy} onClick={() => run(() => api.sendRequest(toUserId, ideaId, msg), '요청을 보냈어요. 수락되면 연락처가 공개돼요')}>
          보내기
        </button>
        <button className="go ghost" onClick={() => setOpen(false)}>닫기</button>
      </div>
    </div>
  );
}
