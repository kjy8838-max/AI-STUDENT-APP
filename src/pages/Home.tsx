import { useState } from 'react';
import { api } from '../api.ts';
import { useLoad } from '../hooks.ts';
import { useStore } from '../store.tsx';
import InstallBanner from '../components/InstallBanner.tsx';

const GUIDE_KEY = 'needs_guide_min';

export default function Home() {
  const { go, version } = useStore();
  const [min, setMin] = useState(() => localStorage.getItem(GUIDE_KEY) === '1');
  const ideas = useLoad(() => api.ideas(), [version]);
  const people = useLoad(() => api.profiles(), [version]);

  const setGuide = (v: boolean) => {
    setMin(v);
    localStorage.setItem(GUIDE_KEY, v ? '1' : '0');
  };

  return (
    <div>
      <div className="hero">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="70" cy="100" r="55" fill="#fff" fillOpacity=".16" />
          <circle cx="130" cy="100" r="55" fill="#fff" fillOpacity=".16" />
          <path d="M100 53.9A55 55 0 0 1 100 146.1A55 55 0 0 1 100 53.9Z" fill="#f5a524" />
          <circle cx="30" cy="40" r="4" fill="#fff" fillOpacity=".5" />
          <circle cx="168" cy="34" r="3" fill="#fff" fillOpacity=".5" />
          <circle cx="176" cy="170" r="5" fill="#fff" fillOpacity=".4" />
        </svg>
        <div className="tx">
          <h1>Needs<span>.</span></h1>
          <p className="motto">여러분의 니즈를<br />채워드립니다</p>
          <p className="sub">사업 파트너를 찾는 가장 쉬운 방법</p>
        </div>
      </div>

      <InstallBanner />

      <div className={`guide${min ? ' min' : ''}`} onClick={() => min && setGuide(false)}>
        <h2>📌 이렇게 사용해요</h2>
        {!min && (
          <>
            <div className="steps">
              <div className="st"><i>1</i><div><b>가입하고 프로필 만들기</b>🙂 내 정보에서 가입한 뒤, ＋ 올리기에서 이름, 한 줄 소개, 찾는 파트너, 학력과 경력, 연락 수단을 적어요. 연락 수단은 수락된 사람에게만 공개돼요.</div></div>
              <div className="st"><i>2</i><div><b>아이디어 올리기</b>＋ 올리기에서 제목, 설명, 분야를 적어요. 어떤 파트너가 필요한지 설명에 쓰면 연락이 더 잘 와요.</div></div>
              <div className="st"><i>3</i><div><b>둘러보기</b>💡 아이디어와 👥 사람에서 키워드, 분야, 파트너 유형으로 검색해 나와 맞는 사람을 찾아요.</div></div>
              <div className="st"><i>4</i><div><b>연락 요청 주고받기</b>“연락 요청 보내기”를 누르면 상대에게 알림이 가요. 상대가 수락하면 서로의 연락 수단이 공개돼요.</div></div>
            </div>
            <button className="go ghost wide" onClick={() => setGuide(true)}>다시 보지 않기 (작게 접기)</button>
          </>
        )}
      </div>

      <h2 className="hh">최근 아이디어</h2>
      {ideas.data?.slice(0, 2).map((x) => (
        <div className="card" key={x.id}>
          <h3>{x.title}</h3>
          <span className="tag hl">{x.industry}</span>
          <span className="tag">작성자 {x.authorName}</span>
        </div>
      ))}
      {ideas.data?.length === 0 && <div className="empty">아직 아이디어가 없어요. 첫 번째로 올려보세요!</div>}
      {ideas.error && <p className="err">{ideas.error}</p>}
      <button className="go" onClick={() => go('ideas')}>아이디어 전체 보기</button>

      <h2 className="hh">새로 온 사람</h2>
      {people.data?.slice(0, 2).map((x) => (
        <div className="card" key={x.userId}>
          <h3>{x.name}</h3>
          <p>{x.intro}</p>
          <span className="tag">{x.status}</span>
          <span className="tag hl">찾는 파트너: {x.look}</span>
        </div>
      ))}
      {people.data?.length === 0 && <div className="empty">아직 등록된 사람이 없어요</div>}
      {people.error && <p className="err">{people.error}</p>}
      <button className="go" onClick={() => go('people')}>사람 전체 보기</button>
    </div>
  );
}
