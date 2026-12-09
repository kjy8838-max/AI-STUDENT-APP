import { useState } from 'react';
import { api } from '../api.ts';
import { useDebounced, useLoad } from '../hooks.ts';
import { useStore } from '../store.tsx';
import { PersonCard } from '../components/Cards.tsx';
import { PARTNER_TYPES } from '../../shared/constants.ts';

export default function People() {
  const { version } = useStore();
  const [q, setQ] = useState('');
  const [look, setLook] = useState('');
  const [open, setOpen] = useState<number | null>(null);
  const dq = useDebounced(q);
  const { data, error, loading } = useLoad(() => api.profiles(dq, look), [dq, look, version]);

  return (
    <section>
      <div className="bar">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="이름·소개·역량 검색" aria-label="사람 검색" />
        <select value={look} onChange={(e) => setLook(e.target.value)} aria-label="찾는 파트너 유형">
          <option value="">전체 파트너 유형</option>
          {PARTNER_TYPES.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>
      {error && <p className="err">{error}</p>}
      {data?.map((x) => <PersonCard key={x.userId} item={x} open={open === x.userId} onToggle={() => setOpen(open === x.userId ? null : x.userId)} />)}
      {data?.length === 0 && !loading && <div className="empty">조건에 맞는 사람이 없어요</div>}
      {!data && loading && <div className="empty">불러오는 중…</div>}
    </section>
  );
}
