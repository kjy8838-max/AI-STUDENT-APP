import type { ConnRequest, Idea, Me, Profile } from './types.ts';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function call<T>(method: string, url: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${url}`, {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, '서버에 연결할 수 없어요. 인터넷 연결을 확인해주세요');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.error || '문제가 생겼어요');
  return data as T;
}

const qs = (o: Record<string, string>) => {
  const s = new URLSearchParams(Object.entries(o).filter(([, v]) => v)).toString();
  return s ? `?${s}` : '';
};

export type ProfileInput = Omit<Profile, 'userId' | 'isDemo' | 'createdAt'> & { contactType: string; contactValue: string };
export type IdeaInput = Pick<Idea, 'title' | 'description' | 'industry'>;

export const api = {
  me: () => call<Me>('GET', '/auth/me'),
  signup: (email: string, password: string) => call('POST', '/auth/signup', { email, password }),
  login: (email: string, password: string) => call('POST', '/auth/login', { email, password }),
  logout: () => call('POST', '/auth/logout'),

  profiles: (q = '', look = '') => call<Profile[]>('GET', `/profiles${qs({ q, look })}`),
  saveProfile: (p: ProfileInput) => call('PUT', '/profile', p),

  ideas: (q = '', industry = '', mine = false) => call<Idea[]>('GET', `/ideas${qs({ q, industry, mine: mine ? '1' : '' })}`),
  createIdea: (i: IdeaInput) => call<Idea>('POST', '/ideas', i),
  updateIdea: (id: number, i: IdeaInput) => call('PUT', `/ideas/${id}`, i),
  deleteIdea: (id: number) => call('DELETE', `/ideas/${id}`),

  requests: () => call<{ sent: ConnRequest[]; received: ConnRequest[] }>('GET', '/requests'),
  sendRequest: (toUserId: number, ideaId: number | null, message: string) => call('POST', '/requests', { toUserId, ideaId, message }),
  accept: (id: number) => call('POST', `/requests/${id}/accept`),
  decline: (id: number) => call('POST', `/requests/${id}/decline`),
  cancel: (id: number) => call('DELETE', `/requests/${id}`),
  markSeen: () => call('POST', '/requests/seen'),
};
