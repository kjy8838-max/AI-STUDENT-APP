export type Tab = 'home' | 'ideas' | 'post' | 'people' | 'me';

export interface Profile {
  userId: number;
  name: string;
  intro: string;
  status: string;
  look: string;
  skills: string;
  education: string;
  career: string;
  bio: string;
  isDemo: boolean;
  createdAt: string;
}

export interface OwnProfile extends Profile {
  contactType: string;
  contactValue: string;
}

export interface Idea {
  id: number;
  userId: number;
  title: string;
  description: string;
  industry: string;
  authorName: string;
  createdAt: string;
}

export interface ConnRequest {
  id: number;
  status: 'pending' | 'accepted' | 'declined';
  message: string;
  ideaId: number | null;
  ideaTitle: string | null;
  createdAt: string;
  updatedAt: string;
  unseen: boolean;
  other: { userId: number; name: string; intro: string };
  contact: { type: string; value: string } | null;
}

export interface Me {
  user: { id: number; email: string } | null;
  profile?: OwnProfile | null;
}
