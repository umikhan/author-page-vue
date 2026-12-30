import type { Author } from '../types'

// Fictional author — sample data only. Not a real person, and not
// connected to any Funke author or brand. The hero shows her first
// name only, like the live author page this layout is inspired by.
export const author: Author = {
  name: 'Lena',
  initials: 'L',
  photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  role: 'Redakteurin — Lifestyle & Wohnen',
  location: 'Berlin',
  bio: 'Lena hat Journalismus studiert und schreibt seit acht Jahren über das Leben in Deutschland: Wohnen, Essen, Reisen und die kleinen Routinen, die eine Stadt zu einem Zuhause machen. Sie mag klare Antworten auf praktische Fragen — und Geschichten, die man am Küchentisch weitererzählen kann.',
  yearsWriting: 8,
  articlesPublished: 214,
  topics: ['Living', 'Food', 'Travel', 'Beauty'],
  followers: 12480,
}
