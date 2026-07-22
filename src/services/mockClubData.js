export const mockClubUser = {
  pointsBalance: 340,
  level: {
    name: 'Aurora',
    emoji: '✨',
    currentXp: 420,
    maxXp: 600,
    nextLevel: 'Lúmen',
  },
}

export const mockEarnRules = [
  { id: '1', action: 'Desafio diário concluído', xp: 30, points: 15, icon: 'daily' },
  { id: '2', action: 'Semana Glow concluída', xp: 200, points: 100, icon: 'weekly' },
  { id: '3', action: 'Sequência de 7 dias', xp: 75, points: 50, icon: 'streak' },
  { id: '4', action: 'Protocolo realizado', xp: 150, points: 80, icon: 'protocol' },
  { id: '5', action: 'Indicação convertida', xp: null, points: 200, icon: 'referral' },
  { id: '6', action: 'Avaliação de experiência', xp: 30, points: 25, icon: 'review' },
]

export const mockRewardCategories = [
  { id: 'all', label: 'Todas' },
  { id: 'partners', label: 'Parceiros' },
  { id: 'experiences', label: 'Experiências' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'credits', label: 'Créditos' },
  { id: 'gifts', label: 'Gift Cards' },
]

export const mockPartnerRewards = [
  {
    id: 'p1',
    title: 'Day spa — Ritual regenerativo',
    category: 'partners',
    partner: 'Maison Velour',
    description: 'Experiência exclusiva de 90 min com parceiro Aurya',
    pointsCost: 350,
    minLevel: 'Aurora',
    status: 'available',
    featured: true,
  },
  {
    id: 'p2',
    title: 'Consultoria nutricional premium',
    category: 'partners',
    partner: 'Essence Lab',
    description: 'Sessão personalizada com especialista parceiro',
    pointsCost: 280,
    minLevel: 'Aurora',
    status: 'almost',
    pointsNeeded: 40,
    featured: true,
  },
]

export const mockFeaturedRewards = [
  {
    id: '1',
    title: 'Máscara facial premium',
    category: 'skincare',
    description: 'Tratamento intensivo Aurya para luminosidade',
    pointsCost: 250,
    minLevel: 'Aurora',
    status: 'available',
  },
  {
    id: '2',
    title: 'Limpeza de pele',
    category: 'experiences',
    description: 'Experiência de renovação profunda',
    pointsCost: 800,
    minLevel: 'Aurora',
    status: 'almost',
    pointsNeeded: 460,
  },
  {
    id: '3',
    title: 'Upgrade de experiência',
    category: 'experiences',
    description: 'Eleve sua próxima visita a Aurya',
    pointsCost: 500,
    minLevel: 'Aurora',
    status: 'available',
  },
  {
    id: '4',
    title: 'Crédito Aurya R$ 100',
    category: 'credits',
    description: 'Crédito exclusivo para protocolos e experiências',
    pointsCost: 600,
    minLevel: 'Lúmen',
    status: 'locked',
    lockReason: 'level',
  },
  {
    id: '5',
    title: 'Gift card R$ 150',
    category: 'gifts',
    description: 'Vale-presente digital Aurya',
    pointsCost: 900,
    minLevel: 'Aurora',
    status: 'almost',
    pointsNeeded: 560,
  },
  {
    id: '6',
    title: 'Avaliação exclusiva',
    category: 'experiences',
    description: 'Mapeamento personalizado da sua evolução',
    pointsCost: 400,
    minLevel: 'Aurora',
    status: 'redeemed',
    redeemedAt: 'Jun 2026',
  },
]

export const mockPointsHistory = [
  {
    id: '1',
    type: 'earn',
    amount: 100,
    label: 'Semana Glow',
    date: '10 Jul 2026',
  },
  {
    id: '2',
    type: 'earn',
    amount: 50,
    label: 'Sequência de 7 dias',
    date: '8 Jul 2026',
  },
  {
    id: '3',
    type: 'earn',
    amount: 15,
    label: 'Desafio diário',
    date: '7 Jul 2026',
  },
  {
    id: '4',
    type: 'redeem',
    amount: -400,
    label: 'Avaliação exclusiva',
    date: '15 Jun 2026',
  },
  {
    id: '5',
    type: 'earn',
    amount: 80,
    label: 'Protocolo realizado',
    date: '1 Jun 2026',
  },
]

export const mockClubHero = {
  title: 'Clube Aurya',
  subtitle: 'Um espaço reservado para quem evolui com presença e constância.',
  memberLabel: 'Membro Aurora',
}
