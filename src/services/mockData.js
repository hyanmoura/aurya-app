export const dailyMissionRewardTiers = {
  simple: { xp: 10, points: 5 },
  intermediate: { xp: 20, points: 10 },
  primary: { xp: 30, points: 15 },
}

export const mockUser = {
  id: '1',
  name: 'Mariana Silva',
  email: 'mariana@email.com',
  avatar: null,
  memberSince: '2024',
  plan: 'Premium',
  auryaIndex: 87,
  auryaPoints: 340,
}

export const mockHomeData = {
  greeting: 'Bom dia',
  auryaIndex: 87,
  evolutionMessage: 'Sua evolução está excelente.',
  level: {
    name: 'Aurora',
    emoji: '✨',
    currentXp: 420,
    maxXp: 600,
    nextLevel: 'Lúmen',
  },
  dailyMission: {
    reward: 40,
    tasks: [
      { id: '1', label: 'Beber 2L de água', completed: true },
      { id: '2', label: 'Aplicar FPS', completed: true },
      { id: '3', label: 'Dormir antes das 23h', completed: false },
    ],
  },
  streak: {
    days: 12,
    message: '12 dias consecutivos cuidando da sua pele.',
  },
  nextExperience: {
    protocol: 'Protocolo Glow — Fase Aurora',
    date: '15 Jul, 2026',
    time: '14:30',
    duration: '45 min',
    specialist: 'Dra. Ana Ribeiro',
    role: 'Especialista Aurya',
  },
  skinEvolution: {
    title: 'Sua pele evoluiu',
    percentage: 18,
    since: 'desde sua primeira experiência',
    chartData: [42, 48, 51, 55, 58, 62, 65, 68, 72, 76, 80, 87],
  },
  quickActions: [
    { id: '1', label: 'Protocolo', icon: 'protocol' },
    { id: '2', label: 'Agendar', icon: 'calendar' },
    { id: '3', label: 'Evolução', icon: 'evolution' },
    { id: '4', label: 'Suporte', icon: 'support' },
  ],
}

export const mockJourneySteps = [
  {
    id: '1',
    phase: 'Primeira Experiência',
    title: 'Mapeamento da sua Evolução',
    description: 'Leitura completa da sua pele, corpo e objetivos de transformação.',
    status: 'completed',
    date: 'Jan 2026',
  },
  {
    id: '2',
    phase: 'Protocolo Glow',
    title: 'Experiência de Rejuvenescimento',
    description: 'Rituais semanais de bioestimuladores e skincare avançado Aurya.',
    status: 'active',
    date: 'Em andamento',
    progress: 65,
  },
  {
    id: '3',
    phase: 'Manutenção',
    title: 'Plano de Longevidade',
    description: 'Rotina personalizada para resultados duradouros.',
    status: 'upcoming',
    date: 'Set 2026',
  },
  {
    id: '4',
    phase: 'Evolução',
    title: 'Revisão & Otimização',
    description: 'Ajuste fino do protocolo com base na sua evolução.',
    status: 'upcoming',
    date: 'Dez 2026',
  },
]

export const mockProducts = [
  {
    id: '1',
    name: 'Sérum Vitamina C Premium',
    category: 'Skincare',
    price: 289.9,
    originalPrice: 349.9,
    rating: 4.9,
    badge: 'Best Seller',
  },
  {
    id: '2',
    name: 'Kit Protocolo Noturno',
    category: 'Protocolo',
    price: 459.0,
    rating: 4.8,
    badge: 'Novo',
  },
  {
    id: '3',
    name: 'Suplemento Colágeno+',
    category: 'Nutrição',
    price: 189.9,
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Protetor Solar FPS 50',
    category: 'Skincare',
    price: 159.9,
    rating: 4.9,
  },
  {
    id: '5',
    name: 'Óleo Corporal Regenerativo',
    category: 'Corpo',
    price: 219.0,
    rating: 4.6,
    badge: 'Exclusivo',
  },
  {
    id: '6',
    name: 'Máscara Facial Detox',
    category: 'Skincare',
    price: 129.9,
    rating: 4.5,
  },
]

export const mockProfileMenu = [
  { id: '0', label: 'Clube Aurya', icon: 'club', route: '/club' },
  { id: 'evolution', label: 'Minha Evolução', icon: 'history', route: '/evolution' },
  { id: '1', label: 'Dados Pessoais', icon: 'user' },
  { id: '2', label: 'Meus Protocolos', icon: 'protocol' },
  { id: '3', label: 'Histórico de Experiências', icon: 'history' },
  { id: '4', label: 'Preferências', icon: 'settings' },
  { id: '5', label: 'Notificações', icon: 'bell' },
  { id: '6', label: 'Ajuda & Suporte', icon: 'help' },
]

export const mockChallengesData = {
  hero: {
    title: 'Desafios',
    subtitle: 'Pequenas escolhas constroem grandes transformações.',
    level: {
      name: 'Aurora',
      emoji: '✨',
      currentXp: 420,
      maxXp: 600,
      nextLevel: 'Lúmen',
    },
  },
  weeklyChallenge: {
    title: 'Semana Glow',
    subtitle: 'Sua semana de cuidado',
    tasks: [
      { id: '1', label: 'Beber 2L de água', completed: true },
      { id: '2', label: 'Aplicar protetor solar', completed: true },
      { id: '3', label: 'Skincare noturno', completed: true },
      { id: '4', label: 'Dormir antes das 23h', completed: false },
      { id: '5', label: 'Atividade física', completed: false },
    ],
    progress: 60,
    reward: {
      xp: 200,
      points: 100,
    },
  },
  dailyChallenges: [
    {
      id: '1',
      icon: 'hydration',
      title: 'Hidratação',
      description: 'Beba 2L de água ao longo do dia',
      tier: 'simple',
      xp: dailyMissionRewardTiers.simple.xp,
      points: dailyMissionRewardTiers.simple.points,
      status: 'completed',
    },
    {
      id: '2',
      icon: 'sun',
      title: 'Proteção Solar',
      description: 'Aplique FPS antes de sair',
      tier: 'simple',
      xp: dailyMissionRewardTiers.simple.xp,
      points: dailyMissionRewardTiers.simple.points,
      status: 'completed',
    },
    {
      id: '3',
      icon: 'movement',
      title: 'Movimento',
      description: '30 minutos de atividade leve',
      tier: 'primary',
      xp: dailyMissionRewardTiers.primary.xp,
      points: dailyMissionRewardTiers.primary.points,
      status: 'pending',
    },
    {
      id: '4',
      icon: 'sleep',
      title: 'Sono',
      description: 'Durma antes das 23h',
      tier: 'intermediate',
      xp: dailyMissionRewardTiers.intermediate.xp,
      points: dailyMissionRewardTiers.intermediate.points,
      status: 'pending',
    },
    {
      id: '5',
      icon: 'skincare',
      title: 'Skincare',
      description: 'Complete sua rotina noturna',
      tier: 'intermediate',
      xp: dailyMissionRewardTiers.intermediate.xp,
      points: dailyMissionRewardTiers.intermediate.points,
      status: 'pending',
    },
  ],
  streak: {
    totalDays: 12,
    message: '12 dias consecutivos',
    weekDays: [
      { label: 'SEG', status: 'completed' },
      { label: 'TER', status: 'completed' },
      { label: 'QUA', status: 'completed' },
      { label: 'QUI', status: 'current' },
      { label: 'SEX', status: 'pending' },
      { label: 'SAB', status: 'pending' },
      { label: 'DOM', status: 'pending' },
    ],
  },
  achievements: [
    {
      id: '1',
      title: 'Primeira Experiência',
      description: 'Completou sua primeira jornada Aurya',
      date: 'Jan 2026',
    },
    {
      id: '2',
      title: '7 dias consecutivos',
      description: 'Manteve sua sequência por uma semana',
      date: 'Mar 2026',
    },
    {
      id: '3',
      title: 'Rotina Glow',
      description: 'Finalizou o protocolo de skincare semanal',
      date: 'Jun 2026',
    },
  ],
}
