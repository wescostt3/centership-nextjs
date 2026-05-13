import type {
  NavLink,
  HeroStat,
  ValueItem,
  ProcessStep,
  DifferentialItem,
  DiffMetric,
  PortfolioItem,
  Testimonial,
  FAQItem,
  ContactInfo,
  ServiceOption,
} from '@/types'

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: 'Empresa', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Processo', href: '#process' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Solicitar Orçamento', href: '#contact', isCTA: true },
]

// ─── Hero ────────────────────────────────────────────────────────────────────
export const HERO_STATS: HeroStat[] = [
  { num: '+', unit: '500', label: 'Projetos Executados' },
  { num: '15', unit: '+', label: 'Anos de Experiência' },
  { num: '100', unit: '%', label: 'Operações sem Acidentes' },
]

export const TICKER_ITEMS: string[] = [
  'Desmontagem de Elevadores',
  'Remoção Industrial',
  'Estruturas Metálicas',
  'Ferragens & Cabeamentos',
  'Galpões & Coberturas',
  'Compra & Venda Industrial',
  'Limpeza Técnica',
]

// ─── About ───────────────────────────────────────────────────────────────────
export const VALUES: ValueItem[] = [
  { title: 'Segurança', description: 'Zero acidentes em todas as operações executadas' },
  { title: 'Agilidade', description: 'Prazos cumpridos com eficiência máxima' },
  { title: 'Precisão', description: 'Planejamento técnico detalhado antes de cada projeto' },
  { title: 'Transparência', description: 'Relatórios completos e comunicação direta' },
]

// ─── Services ────────────────────────────────────────────────────────────────
// SVG paths are inlined inside the section component for clarity
export const SERVICES = [
  {
    num: '01',
    title: 'Desmontagem & Montagem de Elevadores',
    description:
      'Executamos a desmontagem completa de elevadores elétricos, hidráulicos e de carga, com equipe certificada e processos de segurança rigorosos em qualquer tipo de edificação.',
  },
  {
    num: '02',
    title: 'Remoção Industrial de Equipamentos',
    description:
      'Operações de movimentação, desinstalação e remoção de máquinas e equipamentos industriais de grande porte, com guindastes e veículos especializados.',
  },
  {
    num: '03',
    title: 'Desmontagem de Estruturas Metálicas',
    description:
      'Galpões, coberturas, mezaninos, passarelas e qualquer estrutura metálica — desmontagem segura com reaproveitamento e destinação responsável do material.',
  },
  {
    num: '04',
    title: 'Retirada de Ferragens & Cabeamentos',
    description:
      'Remoção especializada de ferragens, tubulações, cabeamentos elétricos e materiais diversos em reformas, demolições e retrofit industrial.',
  },
  {
    num: '05',
    title: 'Limpeza Técnica Pós-obra',
    description:
      'Serviço completo de limpeza técnica após demolições e remoções industriais, incluindo retirada de entulho, resíduos e destinação ambiental adequada.',
  },
  {
    num: '06',
    title: 'Compra & Venda de Materiais Industriais',
    description:
      'Avaliação, compra e comercialização de materiais ferrosos, equipamentos usados e estruturas desmontadas — gerando retorno financeiro para seu projeto.',
  },
]

// ─── Process ─────────────────────────────────────────────────────────────────
export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Vistoria Técnica',
    description: 'Nossos especialistas visitam o local, avaliam o escopo e identificam todos os riscos e requisitos operacionais.',
  },
  {
    num: '02',
    title: 'Proposta Comercial',
    description: 'Apresentamos uma proposta detalhada com cronograma, recursos, equipe e valores — tudo documentado e transparente.',
  },
  {
    num: '03',
    title: 'Execução Segura',
    description: 'Operação planejada passo a passo, com equipe certificada, EPIs completos e supervisão técnica em tempo integral.',
  },
  {
    num: '04',
    title: 'Entrega & Relatório',
    description: 'Entregamos o local limpo, com relatório fotográfico completo da operação e toda a documentação técnica e de segurança.',
  },
]

// ─── Differentials ───────────────────────────────────────────────────────────
export const DIFFERENTIALS: DifferentialItem[] = [
  { title: 'Equipe própria certificada NR-35', description: 'Todos os operadores com treinamento em trabalho em altura e habilitação específica.' },
  { title: 'Equipamentos pesados próprios', description: 'Guinchos, guindastes, plataformas e veículos especializados sem terceirização.' },
  { title: 'Seguro de responsabilidade civil', description: 'Cobertura completa para o cliente e operação, com apólice vigente.' },
  { title: 'Documentação completa (PPRA/PCMSO)', description: 'Toda a documentação de segurança sempre atualizada e disponível.' },
  { title: 'Atendimento de segunda a sábado', description: 'Flexibilidade para operar em horários que não interfiram na sua operação.' },
  { title: 'Destinação ambiental responsável', description: 'Resíduos destinados conforme legislação ambiental vigente, com certificados.' },
]

export const DIFF_METRICS: DiffMetric[] = [
  { num: '500', unit: '+', label: 'Projetos Concluídos' },
  { num: '15', unit: '+', label: 'Anos de Mercado' },
  { num: '100', unit: '%', label: 'Índice de Segurança' },
  { num: '48', unit: 'h', label: 'Prazo de Proposta' },
]

// ─── Portfolio ───────────────────────────────────────────────────────────────
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, title: 'Torre Empresarial — Centro RJ', subtitle: '3 elevadores · 18 andares', badge: 'Concluído', featured: true },
  { id: 2, title: 'Galpão Industrial — Queimados', subtitle: 'Estrutura metálica 4.200m²', badge: 'Concluído' },
  { id: 3, title: 'Fábrica — Nova Iguaçu', subtitle: 'Linha de produção completa', badge: 'Concluído' },
  { id: 4, title: 'Retrofit Predial — Niterói', subtitle: '2 elevadores + cabeamento', badge: 'Concluído' },
  { id: 5, title: 'Shopping — Zona Norte', subtitle: 'Mezanino + escadas rolantes', badge: 'Concluído' },
]

// ─── Testimonials ────────────────────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'A CenterShip superou nossas expectativas. Desmontaram 3 elevadores em um prédio em operação sem atrasar nenhuma entrega do condomínio. Profissionalismo exemplar.',
    author: 'Roberto Almeida',
    role: 'Síndico',
    company: 'Edifício Empresarial Centro RJ',
    rating: 5,
  },
  {
    quote:
      'Contratamos para desmontagem do nosso galpão industrial. Equipe pontual, segura e o relatório final foi impecável. Já indicamos para dois parceiros.',
    author: 'Carla Menezes',
    role: 'Diretora de Operações',
    company: 'Logística Industrial Ltda.',
    rating: 5,
  },
  {
    quote:
      'Tentamos com outras empresas mas só a CenterShip deu prazo e cumpriu. A vistoria técnica foi muito detalhada e o processo não gerou nenhum imprevisto.',
    author: 'Paulo Henrique',
    role: 'Engenheiro de Obras',
    company: 'Construtora PH Engenharia',
    rating: 5,
  },
]

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Quanto tempo leva a desmontagem de um elevador?',
    answer:
      'Depende do tipo e complexidade. Um elevador residencial padrão leva entre 3 a 7 dias úteis. Elevadores de carga ou mais complexos podem levar entre 7 a 15 dias. Fornecemos um cronograma detalhado após a vistoria técnica gratuita.',
  },
  {
    question: 'A empresa realiza a destinação do material desmontado?',
    answer:
      'Sim. Todo o material removido é destinado de forma responsável — ferrosos e metais são encaminhados para reciclagem, com emissão dos devidos certificados de destinação ambiental.',
  },
  {
    question: 'É possível vender o elevador desmontado?',
    answer:
      'Sim. Avaliamos o material e, conforme o estado de conservação, podemos fazer uma proposta de compra que é descontada do valor total do serviço, reduzindo seu custo.',
  },
  {
    question: 'A empresa possui toda a documentação de segurança?',
    answer:
      'Sim. Mantemos PPRA, PCMSO, laudos técnicos, NR-18 (trabalho em construção civil), NR-35 (trabalho em altura), além de toda a documentação de EPIs e treinamentos de nossa equipe sempre atualizados.',
  },
  {
    question: 'Como solicito um orçamento?',
    answer:
      'Preencha o formulário nesta página ou entre em contato pelo WhatsApp. Nossa equipe técnica agenda uma vistoria gratuita e apresenta a proposta comercial detalhada em até 48 horas após a visita.',
  },
  {
    question: 'Atendem somente no Rio de Janeiro?',
    answer:
      'Nossa base de operações é no Rio de Janeiro, mas realizamos projetos em todo o estado e atendemos demandas especiais em outras regiões do Brasil mediante análise prévia. Entre em contato para verificar disponibilidade.',
  },
]

// ─── Contact ─────────────────────────────────────────────────────────────────
export const CONTACT_INFO: ContactInfo = {
  phone: '(21) 99999-0000',
  whatsapp: '5521999990000',
  email: 'contato@centership.com.br',
  location: 'Rio de Janeiro — RJ',
  hours: 'Seg–Sáb: 7h–18h',
}

export const SERVICE_OPTIONS: ServiceOption[] = [
  { value: 'desmontagem-elevador', label: 'Desmontagem de elevador' },
  { value: 'remocao-industrial', label: 'Remoção de equipamentos industriais' },
  { value: 'estrutura-metalica', label: 'Desmontagem de estrutura metálica' },
  { value: 'ferrosos', label: 'Retirada de materiais ferrosos' },
  { value: 'limpeza-tecnica', label: 'Limpeza técnica' },
  { value: 'outro', label: 'Outro serviço' },
]

// ─── Footer links ─────────────────────────────────────────────────────────────
export const FOOTER_SERVICES = [
  { label: 'Desmontagem de Elevadores', href: '#services' },
  { label: 'Remoção Industrial', href: '#services' },
  { label: 'Estruturas Metálicas', href: '#services' },
  { label: 'Materiais Ferrosos', href: '#services' },
  { label: 'Limpeza Técnica', href: '#services' },
  { label: 'Cabeamentos', href: '#services' },
]

export const FOOTER_COMPANY = [
  { label: 'Sobre Nós', href: '#about' },
  { label: 'Nosso Processo', href: '#process' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contact' },
]

export const FOOTER_CONTACT = [
  { label: '(21) 99999-0000', href: 'tel:+5521999990000' },
  { label: 'contato@centership.com.br', href: 'mailto:contato@centership.com.br' },
  { label: 'Rio de Janeiro — RJ', href: '#' },
  { label: 'Seg–Sáb: 7h–18h', href: '#' },
]

export const CERT_BADGES = ['NR-18', 'NR-35', 'PPRA/PCMSO']
