export type Hobby = {
  id: string
  label: string
  description: string
  details: string
  tags: string[]
}

export const hobbies: Hobby[] = [
  {
    id: 'reading',
    label: 'Reading',
    description: 'Especially self-help — growth, mindset, practical ideas.',
    details:
      'I especially love self-help books. The ones that sharpen mindset, build better habits, and turn ideas into something I can actually use in real life — not just feel-good fluff.',
    tags: ['Self-help', 'Mindset', 'Growth'],
  },
  {
    id: 'football',
    label: 'Football',
    description: 'Proud Real Madrid fan. Match days hit different.',
    details:
      'Hala Madrid. I follow Real Madrid closely — the drama, the trophies, the late winners. Match days are energy, banter, and that special kind of football loyalty.',
    tags: ['Real Madrid', 'La Liga', 'Match days'],
  },
  {
    id: 'gaming',
    label: 'Gaming',
    description: 'Call of Duty, football games, and racing titles.',
    details:
      'When I’m offline from code, I’m often in Call of Duty lobbies, playing football games, or racing. Competitive enough to care, fun enough to keep coming back.',
    tags: ['Call of Duty', 'Football games', 'Racing'],
  },
]
