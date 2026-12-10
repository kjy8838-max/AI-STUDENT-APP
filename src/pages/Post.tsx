import { useEffect, useState, type FormEvent } from 'react';
import { api, type ProfileInput } from '../api.ts';
import { useStore } from '../store.tsx';
import AuthForm from '../components/AuthForm.tsx';
import { CONTACT_TYPES, INDUSTRIES, LIMITS, PARTNER_TYPES, STATUSES } from '../../shared/constants.ts';

const EMPTY_PROFILE: ProfileInput = {
  name: '', intro: '', status: STATUSES[0], look: PARTNER_TYPES[0], skills: '', education: '', career: '', bio: '',
  contactType: CONTACT_TYPES[0], contactValue: '',
};

export default function Post() {
  const { me, ready } = useStore();
  if (!ready) return <div className="empty">불러오는 중…</div>;
  if (!me.user) return <AuthForm reason="프로필과 아이디어를 올리려면 먼저 가입하거나 로그인해주세요." />;
  return (
    <section>
      <ProfileForm />
      <IdeaForm />
    </section>
  );
}

function ProfileForm() {
  const { me, reloadMe, bump, toast } = useStore();
  const existing = me.profile;
  const [f, setF] = useState<ProfileInput>(() => (existing ? { ...EMPTY_PROFILE, ...existing } : EMPTY_PROFILE));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof ProfileInput) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await api.saveProfile(f);
      await reloadMe();
      bump();
      toast(existing ? '프로필을 고쳤어요' : '프로필을 올렸어요');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>{existing ? '내 프로필 고치기' : '내 프로필 만들기'}</h3>
      <label htmlFor="f-name">이름 또는 닉네임</label>
      <input id="f-name" required maxLength={LIMITS.name} value={f.name} onChange={set('name')} />
      <label htmlFor="f-intro">한 줄 소개</label>
      <input id="f-intro" required maxLength={LIMITS.intro} value={f.intro} onChange={set('intro')} />
      <label htmlFor="f-status">내 상태</label>
      <select id="f-status" value={f.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      <label htmlFor="f-look">찾는 파트너</label>
      <select id="f-look" value={f.look} onChange={set('look')}>{PARTNER_TYPES.map((s) => <option key={s}>{s}</option>)}</select>
      <label htmlFor="f-skills">역량·관심 분야 (선택)</label>
      <input id="f-skills" maxLength={LIMITS.skills} placeholder="예: 마케팅, 개발" value={f.skills} onChange={set('skills')} />
      <label htmlFor="f-ed">학력 (선택)</label>
      <input id="f-ed" maxLength={LIMITS.education} placeholder="예: ○○대학교 경영학과" value={f.education} onChange={set('education')} />
      <label htmlFor="f-cr">경력 (선택)</label>
      <input id="f-cr" maxLength={LIMITS.career} placeholder="예: 스타트업 마케터 3년" value={f.career} onChange={set('career')} />
      <label htmlFor="f-bio">자세한 소개 (선택)</label>
      <textarea id="f-bio" rows={3} maxLength={LIMITS.bio} placeholder="나의 강점, 해온 일, 찾는 파트너에 대해 자유롭게 적어요" value={f.bio} onChange={set('bio')} />
      <label htmlFor="f-ct">연락 수단 (연락 요청을 수락한 사람에게만 공개돼요)</label>
      <select id="f-ct" value={f.contactType} onChange={set('contactType')}>{CONTACT_TYPES.map((s) => <option key={s}>{s}</option>)}</select>
      <input required maxLength={LIMITS.contact} placeholder="예: 카톡 ID 또는 링크" value={f.contactValue} onChange={set('contactValue')} style={{ marginTop: 6 }} aria-label="연락처" />
      {error && <p className="err">{error}</p>}
      <button className="go" disabled={busy}>{existing ? '프로필 저장' : '프로필 올리기'}</button>
    </form>
  );
}

function IdeaForm() {
  const { me, editingIdea, setEditingIdea, bump, toast, go } = useStore();
  const blank = { title: '', description: '', industry: INDUSTRIES[0] as string };
  const [f, setF] = useState(blank);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setF(editingIdea ? { title: editingIdea.title, description: editingIdea.description, industry: editingIdea.industry } : blank);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingIdea]);

  if (!me.profile) {
    return (
      <div className="card">
        <h3>아이디어 올리기</h3>
        <p className="meta">프로필을 먼저 만들면 아이디어를 올릴 수 있어요. 작성자 이름은 프로필 이름으로 표시돼요.</p>
      </div>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (editingIdea) {
        await api.updateIdea(editingIdea.id, f);
        setEditingIdea(null);
        toast('아이디어를 고쳤어요');
        go('me');
      } else {
        await api.createIdea(f);
        setF(blank);
        toast('아이디어를 올렸어요');
      }
      bump();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>{editingIdea ? '아이디어 고치기' : '아이디어 올리기'}</h3>
      <label htmlFor="a-title">제목</label>
      <input id="a-title" required maxLength={LIMITS.title} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
      <label htmlFor="a-desc">설명</label>
      <textarea id="a-desc" required rows={4} maxLength={LIMITS.description} placeholder="어떤 아이디어인지, 어떤 파트너가 필요한지 적어요" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
      <label htmlFor="a-ind">분야</label>
      <select id="a-ind" value={f.industry} onChange={(e) => setF({ ...f, industry: e.target.value })}>{INDUSTRIES.map((s) => <option key={s}>{s}</option>)}</select>
      <p className="meta">작성자: {me.profile.name}</p>
      {error && <p className="err">{error}</p>}
      <div className="btns">
        <button className="go" disabled={busy}>{editingIdea ? '저장' : '아이디어 올리기'}</button>
        {editingIdea && <button type="button" className="go ghost" onClick={() => setEditingIdea(null)}>고치기 취소</button>}
      </div>
    </form>
  );
}
