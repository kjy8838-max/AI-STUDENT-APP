import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { api } from './api.ts';
import type { ConnRequest, Idea, Me, Tab } from './types.ts';

interface Store {
  me: Me;
  ready: boolean;
  reloadMe: () => Promise<void>;
  sent: ConnRequest[];
  received: ConnRequest[];
  reloadRequests: () => Promise<void>;
  /** Bumped after any change so lists refetch. */
  version: number;
  bump: () => void;
  tab: Tab;
  go: (t: Tab) => void;
  toast: (msg: string) => void;
  toastMsg: string;
  editingIdea: Idea | null;
  setEditingIdea: (i: Idea | null) => void;
}

const Ctx = createContext<Store | null>(null);

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider missing');
  return s;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me>({ user: null });
  const [ready, setReady] = useState(false);
  const [sent, setSent] = useState<ConnRequest[]>([]);
  const [received, setReceived] = useState<ConnRequest[]>([]);
  const [version, setVersion] = useState(0);
  const [tab, setTab] = useState<Tab>('home');
  const [toastMsg, setToastMsg] = useState('');
  const [editingIdea, setEditingIdea] = useState<Idea | null>(null);
  const timer = useRef<number>(undefined);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastMsg(''), 2200);
  }, []);

  const reloadMe = useCallback(async () => {
    try {
      setMe(await api.me());
    } catch {
      setMe({ user: null });
    } finally {
      setReady(true);
    }
  }, []);

  const loggedIn = !!me.user;
  const reloadRequests = useCallback(async () => {
    if (!loggedIn) {
      setSent([]);
      setReceived([]);
      return;
    }
    try {
      const r = await api.requests();
      setSent(r.sent);
      setReceived(r.received);
    } catch {
      /* keep the last known list */
    }
  }, [loggedIn]);

  useEffect(() => {
    reloadMe();
  }, [reloadMe]);

  // Keep requests fresh: on login, every 30s, and when the tab regains focus.
  useEffect(() => {
    reloadRequests();
    if (!loggedIn) return;
    const id = window.setInterval(reloadRequests, 30_000);
    const onFocus = () => reloadRequests();
    window.addEventListener('focus', onFocus);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('focus', onFocus);
    };
  }, [loggedIn, reloadRequests]);

  const go = useCallback((t: Tab) => {
    setTab(t);
    window.scrollTo(0, 0);
  }, []);

  const bump = useCallback(() => setVersion((v) => v + 1), []);

  return (
    <Ctx.Provider
      value={{ me, ready, reloadMe, sent, received, reloadRequests, version, bump, tab, go, toast, toastMsg, editingIdea, setEditingIdea }}
    >
      {children}
    </Ctx.Provider>
  );
}
