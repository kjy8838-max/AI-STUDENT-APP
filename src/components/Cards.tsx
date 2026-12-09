import type { Idea, Profile } from '../types.ts';
import RequestAction from './RequestAction.tsx';

interface CardProps<T> {
  item: T;
  open: boolean;
  onToggle: () => void;
}

export function IdeaCard({ item: x, open, onToggle }: CardProps<Idea>) {
  return (
    <div className="card clickable" onClick={(e) => !(e.target as HTMLElement).closest('button,textarea') && onToggle()}>
      <h3>{open ? '▾ ' : '▸ '}{x.title}</h3>
      <span className="tag hl">{x.industry}</span>
      <span className="tag">작성자 {x.authorName}</span>
      {open ? (
        <>
          <p className="dt">{x.description}</p>
          <RequestAction toUserId={x.userId} ideaId={x.id} />
        </>
      ) : (
        <p className="meta" style={{ marginTop: 8 }}>눌러서 자세히 보기</p>
      )}
    </div>
  );
}

export function PersonCard({ item: x, open, onToggle }: CardProps<Profile>) {
  return (
    <div className="card clickable" onClick={(e) => !(e.target as HTMLElement).closest('button,textarea') && onToggle()}>
      <h3>{open ? '▾ ' : '▸ '}{x.name}</h3>
      <p>{x.intro}</p>
      <span className="tag">{x.status}</span>
      <span className="tag hl">찾는 파트너: {x.look}</span>
      {x.skills && <span className="tag">{x.skills}</span>}
      {x.isDemo && <span className="tag demo">예시 프로필</span>}
      {open ? (
        <>
          {x.education && <p className="dt">🎓 {x.education}</p>}
          {x.career && <p className="dt">💼 {x.career}</p>}
          {x.bio && <p className="dt">{x.bio}</p>}
          <RequestAction toUserId={x.userId} />
        </>
      ) : (
        <p className="meta" style={{ marginTop: 8 }}>눌러서 학력·경력 보기</p>
      )}
    </div>
  );
}
