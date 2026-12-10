import { useState } from 'react';
import { api } from '../api.ts';
import { useDebounced, useLoad } from '../hooks.ts';
import { useStore } from '../store.tsx';
import { IdeaCard } from '../components/Cards.tsx';
import { INDUSTRIES } from '../../shared/constants.ts';

export default function Ideas() {
  const { version } = useStore();
  const [q, setQ] = useState('');
  const [industry, setIndustry] = useState('');
  const [open, setOpen] = useState<number | null>(null);
  const dq = useDebounced(q);
  const { data, error, loading } = useLoad(() => api.ideas(dq, industry), [dq, industry, version]);

  return (
    <section>
      <div className="bar">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="아이디어 검색" aria-label="아이디어 검색" />
        <select value={industry} onChange={(e) => setIndustry(e.target.value)} aria-label="분야">
          <option value="">전체 분야</option>
          {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>
      {error && <p className="err">{error}</p>}
      {data?.map((x) => <IdeaCard key={x.id} item={x} open={open === x.id} onToggle={() => setOpen(open === x.id ? null : x.id)} />)}
      {data?.length === 0 && !loading && <div className="empty">조건에 맞는 아이디어가 없어요</div>}
      {!data && loading && <div className="empty">불러오는 중…</div>}
    </section>
  );
}
