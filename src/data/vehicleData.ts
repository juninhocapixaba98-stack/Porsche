export interface HotspotItem {
  id: string;
  label: string;
  category: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  detailImage: string;
  summary: string;
  specs: string[];
}

export interface StudioAngle {
  id: string;
  label: string;
  shortLabel: string;
  image: string;
  description: string;
  hotspots: HotspotItem[];
}

export interface InteriorHotspot {
  id: string;
  label: string;
  subtitle: string;
  x: number;
  y: number;
  targetImage: 'cockpit' | 'seats';
  description: string;
  highlights: string[];
}

export interface SpecRow {
  label: string;
  value: string;
  note?: string;
}

export interface SpecCategory {
  id: string;
  title: string;
  rows: SpecRow[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'detalhes';
  categoryLabel: string;
  image: string;
  caption: string;
}

export const VEHICLE_IDENTITY = {
  brand: 'Porsche',
  model: '911 GT3',
  generation: '992',
  version: 'Coupé · PDK 7 marchas / Manual GT Sport 6 marchas',
  year: '2024',
  colorName: 'Prata GT Metálico',
  colorCode: 'Código U2',
  colorHex: '#B6BBC0',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/gt3_hero_showroom_1795718297483.jpg',
  front: '/src/assets/images/gt3_angle_front_1795718298459.jpg',
  sideRight: '/src/assets/images/gt3_angle_side_right_1795718298740.jpg',
  sideLeft: '/src/assets/images/gt3_angle_side_left_1795718299345.jpg',
  rearQuarter: '/src/assets/images/gt3_angle_rear_quarter_1795718300079.jpg',
  rear: '/src/assets/images/gt3_angle_rear_1795718300702.jpg',
  cockpit: '/src/assets/images/gt3_interior_cockpit_1795718302278.jpg',
  seats: '/src/assets/images/gt3_interior_seats_1795718302425.jpg',
  detailWheel: '/src/assets/images/gt3_detail_wheel_brake_1795718303904.jpg',
  detailWing: '/src/assets/images/gt3_detail_wing_engine_1795718304594.jpg',
  detailHeadlight: '/src/assets/images/gt3_detail_headlight_1795718303994.jpg',
};

const HOTSPOT_DEFS: Record<string, Omit<HotspotItem, 'x' | 'y'>> = {
  headlights: {
    id: 'headlights',
    label: 'Faróis Matrix LED',
    category: 'Iluminação',
    detailImage: IMAGES.detailHeadlight,
    summary:
      'Conjunto óptico em LED Matrix com assinatura luminosa de quatro pontos integrada e módulo dinâmico Porsche Dynamic Light System (PDLS).',
    specs: ['Assinatura de 4 pontos', 'Ajuste dinâmico de facho', 'Carcaça escurecida'],
  },
  hoodAndFrunk: {
    id: 'hoodAndFrunk',
    label: 'Capô CFRP & Porta-malas',
    category: 'Carroceria & Capacidade',
    detailImage: IMAGES.detailHeadlight,
    summary:
      'Capô dianteiro em plástico reforçado com fibra de carbono (CFRP) com duas saídas de ar integradas que otimizam o fluxo de resfriamento. Abaixo dele fica o compartimento de bagagem dianteiro de 132 litros.',
    specs: ['Capacidade dianteira: 132 L', 'Construção leve em CFRP', 'Extratores de fluxo integrados'],
  },
  frontSplitter: {
    id: 'frontSplitter',
    label: 'Grade Frontal & Splitter',
    category: 'Aerodinâmica Dianteira',
    detailImage: IMAGES.front,
    summary:
      'Entrada de ar ampla com grelha em colmeia e lâmina inferior ajustável que reduz a sustentação no eixo dianteiro e direciona ar aos radiadores centrais e freios.',
    specs: ['Difusor dianteiro ajustável', 'Coeficiente c_d 0,34–0,35', 'Área frontal 2,08 m²'],
  },
  wheelsAndBrakes: {
    id: 'wheelsAndBrakes',
    label: 'Rodas Forjadas & Freios',
    category: 'Chassi & Frenagem',
    detailImage: IMAGES.detailWheel,
    summary:
      'Rodas forjadas de alumínio leve com fixação por cubo central (center-lock), 20" na dianteira e 21" na traseira, combinadas a discos ventilados e perfurados de 408 mm com pinças monobloco de 6 pistões.',
    specs: ['Diant.: 255/35 ZR 20 · 408 mm', 'Tras.: 315/30 ZR 21 · 380 mm', 'Pinças 6 / 4 pistões'],
  },
  mirrors: {
    id: 'mirrors',
    label: 'Retrovisores SportDesign',
    category: 'Aerodinâmica',
    detailImage: IMAGES.sideRight,
    summary:
      'Retrovisores externos montados sobre a linha de cintura das portas com perfil em V otimizado para reduzir ruído aerodinâmico e turbulência lateral em altas velocidades.',
    specs: ['Rebatimento elétrico', 'Aquecimento integrado', 'Perfil aerodinâmico reduzido'],
  },
  swanWing: {
    id: 'swanWing',
    label: 'Asa Traseira Swan-Neck',
    category: 'Aerodinâmica Traseira',
    detailImage: IMAGES.detailWing,
    summary:
      'Fixação superior tipo pescoço de cisne inspirada no 911 RSR, mantendo a face inferior do aerofólio livre de suportes para gerar downforce limpo e estável em curva.',
    specs: ['Ajuste manual de inclinação', 'Suportes em alumínio forjado', 'Equilíbrio aerodinâmico diant./tras.'],
  },
  engineBay: {
    id: 'engineBay',
    label: 'Motor 4.0L Boxer Aspirado',
    category: 'Propulsão',
    detailImage: IMAGES.detailWing,
    summary:
      'Seis cilindros contrapostos naturalmente aspirado com 3.996 cm³, seis corpos de borboleta individuais e lubrificação por cárter seco com tanque separado. Entrega 510 cv a 8.400 rpm e atinge 9.000 rpm.',
    specs: ['510 cv (375 kW) @ 8.400 rpm', '470 Nm @ 6.100 rpm', 'Corte máximo: 9.000 rpm'],
  },
  taillightsAndDiffuser: {
    id: 'taillightsAndDiffuser',
    label: 'Lanterna Contínua & Difusor',
    category: 'Traseira',
    detailImage: IMAGES.rear,
    summary:
      'Faixa luminosa traseira tridimensional em LED conectando as extremidades da carroceria larga, acompanhada de difusor inferior funcional e duas saídas de escapamento centrais esportivas.',
    specs: ['Escapamento central duplo', 'Difusor traseiro canalizado', 'Iluminação 100% LED'],
  },
};

export const STUDIO_ANGLES: StudioAngle[] = [
  {
    id: 'perspectiva-frontal',
    label: 'Perspectiva Frontal',
    shortLabel: '3/4 Frontal',
    image: IMAGES.hero,
    description:
      'Ângulo de três quartos frontal destacando a postura baixa, extratores no capô em CFRP e faróis Matrix LED.',
    hotspots: [
      { ...HOTSPOT_DEFS.hoodAndFrunk, x: 28, y: 47 },
      { ...HOTSPOT_DEFS.headlights, x: 42, y: 50 },
      { ...HOTSPOT_DEFS.frontSplitter, x: 23, y: 65 },
      { ...HOTSPOT_DEFS.wheelsAndBrakes, x: 53, y: 63 },
      { ...HOTSPOT_DEFS.mirrors, x: 64, y: 39 },
      { ...HOTSPOT_DEFS.swanWing, x: 84, y: 34 },
    ],
  },
  {
    id: 'dianteira',
    label: 'Dianteira',
    shortLabel: 'Dianteira',
    image: IMAGES.front,
    description:
      'Elevação frontal direta evidenciando a bitola dianteira alargada (1.601 mm), tomadas de ar em colmeia e dupla saída no capô.',
    hotspots: [
      { ...HOTSPOT_DEFS.hoodAndFrunk, x: 50, y: 42 },
      { ...HOTSPOT_DEFS.headlights, x: 68, y: 48 },
      { ...HOTSPOT_DEFS.frontSplitter, x: 50, y: 68 },
      { ...HOTSPOT_DEFS.mirrors, x: 69, y: 34 },
    ],
  },
  {
    id: 'lateral-direita',
    label: 'Lateral Direita',
    shortLabel: 'Lat. Direita',
    image: IMAGES.sideRight,
    description:
      'Perfil lateral direito exibindo a linha clássica do 911, entre-eixos de 2.457 mm e rodas escalonadas 20"/21".',
    hotspots: [
      { ...HOTSPOT_DEFS.swanWing, x: 16, y: 36 },
      { ...HOTSPOT_DEFS.engineBay, x: 18, y: 46 },
      { ...HOTSPOT_DEFS.mirrors, x: 58, y: 41 },
      { ...HOTSPOT_DEFS.wheelsAndBrakes, x: 76, y: 65 },
      { ...HOTSPOT_DEFS.headlights, x: 86, y: 49 },
    ],
  },
  {
    id: 'lateral-esquerda',
    label: 'Lateral Esquerda',
    shortLabel: 'Lat. Esquerda',
    image: IMAGES.sideLeft,
    description:
      'Perfil lateral esquerdo destacando o caimento do teto, altura total de 1.279 mm e pinças dianteiras vermelhas de 6 pistões.',
    hotspots: [
      { ...HOTSPOT_DEFS.headlights, x: 16, y: 49 },
      { ...HOTSPOT_DEFS.wheelsAndBrakes, x: 26, y: 65 },
      { ...HOTSPOT_DEFS.mirrors, x: 43, y: 41 },
      { ...HOTSPOT_DEFS.engineBay, x: 81, y: 46 },
      { ...HOTSPOT_DEFS.swanWing, x: 84, y: 36 },
    ],
  },
  {
    id: 'perspectiva-traseira',
    label: 'Perspectiva Traseira',
    shortLabel: '3/4 Traseiro',
    image: IMAGES.rearQuarter,
    description:
      'Três quartos traseiro revelando os para-lamas musculosos, admissão sobre a tampa do motor e aerofólio em carbono.',
    hotspots: [
      { ...HOTSPOT_DEFS.wheelsAndBrakes, x: 45, y: 67 },
      { ...HOTSPOT_DEFS.swanWing, x: 73, y: 35 },
      { ...HOTSPOT_DEFS.engineBay, x: 72, y: 46 },
      { ...HOTSPOT_DEFS.taillightsAndDiffuser, x: 73, y: 60 },
    ],
  },
  {
    id: 'traseira',
    label: 'Traseira',
    shortLabel: 'Traseira',
    image: IMAGES.rear,
    description:
      'Visão traseira centralizada com largura total de 1.852 mm, faixa de LED contínua, difusor canalizado e escapamento duplo central.',
    hotspots: [
      { ...HOTSPOT_DEFS.swanWing, x: 50, y: 30 },
      { ...HOTSPOT_DEFS.engineBay, x: 50, y: 44 },
      { ...HOTSPOT_DEFS.taillightsAndDiffuser, x: 50, y: 64 },
    ],
  },
];

export const INTERIOR_HOTSPOTS: InteriorHotspot[] = [
  {
    id: 'tachometer',
    label: 'Painel & Conta-Giros Central',
    subtitle: 'Instrumentação analógica-digital até 10.000 rpm',
    x: 50,
    y: 35,
    targetImage: 'cockpit',
    description:
      'Tacômetro analógico central com escala até 10.000 rpm (corte a 9.000 rpm) ladeado por duas telas digitais configuráveis com modo Track Screen, exibindo pressão dos pneus, temperatura do óleo e pressão de óleo.',
    highlights: ['Escala até 10.000 rpm', 'Modo Track Screen dedicado', 'Shift light integrado'],
  },
  {
    id: 'steering-wheel',
    label: 'Volante GT Sport em Race-Tex',
    subtitle: 'Diâmetro 360 mm · Seletor de modos de condução',
    x: 44,
    y: 50,
    targetImage: 'cockpit',
    description:
      'Revestido em microfibra Race-Tex antirreflexo com marcação central às 12 horas, aletas de troca de marcha em alumínio anodizado (versão PDK) e seletor rotativo para modos Normal, Sport e Track.',
    highlights: ['Revestimento Race-Tex aderente', 'Seletor rotativo de modos', 'Marcador central às 12h'],
  },
  {
    id: 'pcm-screen',
    label: 'Central Multimídia PCM 10,9"',
    subtitle: 'Porsche Communication Management + Track Precision',
    x: 74,
    y: 41,
    targetImage: 'cockpit',
    description:
      'Tela sensível ao toque de 10,9 polegadas em alta definição integrada ao painel, com navegação online, Apple CarPlay e compatibilidade com o aplicativo Porsche Track Precision.',
    highlights: ['Tela HD de 10,9"', 'Telemetria Porsche Track Precision', 'Integração smartphone'],
  },
  {
    id: 'center-console',
    label: 'Console Central & Alavanca GT',
    subtitle: 'Ergonomia inspirada em competição',
    x: 75,
    y: 66,
    targetImage: 'cockpit',
    description:
      'Console elevado com comandos físicos táteis para controle de estabilidade (PSM), elevação do eixo dianteiro opcional, escapamento esportivo e seletor inspirado na alavanca manual.',
    highlights: ['Botões físicos de acesso direto', 'Acabamento em fibra de carbono', 'Ergonomia próxima ao volante'],
  },
  {
    id: 'bucket-seats',
    label: 'Bancos Concha Integrais em CFRP',
    subtitle: 'Estrutura em plástico reforçado com fibra de carbono',
    x: 24,
    y: 34,
    targetImage: 'seats',
    description:
      'Conchas leves em CFRP com acabamento em carbono aparente, apoio lateral elevado, revestimento em couro preto com centro em Race-Tex perfurado, airbag de tórax integrado e ajuste elétrico de altura.',
    highlights: ['Redução significativa de peso', 'Centro em Race-Tex perfurado', 'Airbag lateral de tórax integrado'],
  },
  {
    id: 'cabin-trim',
    label: 'Acabamentos & Compartimento Dianteiro',
    subtitle: 'Alumínio escovado, carbono e 132 L no porta-malas frontal',
    x: 16,
    y: 55,
    targetImage: 'cockpit',
    description:
      'Configuração estrita de 2 lugares (com área traseira aliviada para redução de massa). Painéis de porta em couro e Race-Tex sem excessos, somando 132 litros de bagageiro no compartimento dianteiro.',
    highlights: ['Configuração 2 lugares', 'Porta-malas dianteiro: 132 L', 'Costuras contrastantes em prata'],
  },
];

export const ENGINEERING_CHAPTERS = [
  {
    id: 'aerodinamica',
    chapter: '01 · Design Externo & Aerodinâmica',
    title: 'Cada superfície trabalha o fluxo de ar',
    body: 'A asa traseira com fixação tipo pescoço de cisne deixa a face inferior livre de obstáculos aerodinâmicos. Combinada ao difusor dianteiro ajustável e aos extratores duplos no capô em CFRP, gera pressão aerodinâmica real sem sacrificar a limpeza visual da silhueta 911.',
    metrics: [
      { label: 'Coeficiente de arrasto', value: '0,34 – 0,35 c_d' },
      { label: 'Área frontal', value: '2,08 m²' },
    ],
    image: IMAGES.detailWing,
    alt: 'Detalhe da asa traseira swan-neck em fibra de carbono e tampa do motor do Porsche 911 GT3',
  },
  {
    id: 'chassi',
    chapter: '02 · Tecnologia de Chassi',
    title: 'Suspensão dianteira double-wishbone do 911 RSR',
    body: 'Pela primeira vez em um 911 GT3 de produção, o eixo dianteiro adota braços triangulares duplos (double-wishbone) derivados diretamente das pistas. O sistema trabalha em conjunto com o eixo traseiro direcional e o amortecimento ativo PASM esportivo.',
    metrics: [
      { label: 'Bitola dianteira / traseira', value: '1.601 / 1.553 mm' },
      { label: 'Entre-eixos', value: '2.457 mm' },
    ],
    image: IMAGES.detailWheel,
    alt: 'Roda forjada center-lock e conjunto de freio dianteiro de 408 mm do Porsche 911 GT3',
  },
  {
    id: 'motor',
    chapter: '03 · Motor & Desempenho',
    title: 'Atmosférico puro até 9.000 rpm',
    body: 'O seis cilindros boxer de 4,0 litros dispensa sobrealimentação. Seis corpos de borboleta individuais e cárter seco entregam resposta instantânea ao acelerador, alcançando 510 cv a 8.400 rpm e 470 Nm a 6.100 rpm.',
    metrics: [
      { label: '0 a 100 km/h (PDK)', value: '3,4 s' },
      { label: 'Velocidade máxima (PDK)', value: '318 km/h' },
    ],
    image: IMAGES.rearQuarter,
    alt: 'Perspectiva traseira do Porsche 911 GT3 destacando escapamento duplo central e difusor',
  },
  {
    id: 'seguranca',
    chapter: '04 · Segurança & Frenagem',
    title: 'Desaceleração dimensionada para uso contínuo',
    body: 'Discos compostos ventilados e perfurados de 408 mm na dianteira mordidos por pinças monobloco em alumínio de 6 pistões garantem modulação precisa. A carroceria híbrida alumínio-aço une rigidez torcional elevada a airbags frontais, laterais e de cabeça e controle de estabilidade PSM em dois estágios.',
    metrics: [
      { label: 'Freio dianteiro / traseiro', value: '408 / 380 mm' },
      { label: 'Peso em ordem de marcha (DIN)', value: '1.435 kg (PDK)' },
    ],
    image: IMAGES.detailHeadlight,
    alt: 'Conjunto ótico HD-Matrix LED e capô em CFRP do Porsche 911 GT3',
  },
];

export const HERO_KEY_METRICS = [
  { label: 'Potência máxima', value: 510, suffix: ' cv', detail: '@ 8.400 rpm' },
  { label: 'Torque máximo', value: 470, suffix: ' Nm', detail: '@ 6.100 rpm' },
  { label: '0–100 km/h (PDK)', value: 3.4, decimals: 1, suffix: ' s', detail: '3,9 s (Manual)' },
  { label: 'Velocidade máxima', value: 318, suffix: ' km/h', detail: '320 km/h (Manual)' },
  { label: 'Rotação máxima', value: 9000, suffix: ' rpm', detail: 'Boxer 4.0L aspirado' },
  { label: 'Porta-malas diant.', value: 132, suffix: ' L', detail: 'Peso DIN 1.435 kg' },
];

export const SPEC_CATEGORIES: SpecCategory[] = [
  {
    id: 'motor',
    title: 'Motor & Desempenho',
    rows: [
      { label: 'Arquitetura', value: '6 cilindros boxer, naturalmente aspirado', note: 'Posição traseira longitudinal' },
      { label: 'Cilindrada', value: '3.996 cm³' },
      { label: 'Potência máxima', value: '510 cv (375 kW) @ 8.400 rpm' },
      { label: 'Torque máximo', value: '470 Nm @ 6.100 rpm' },
      { label: 'Rotação máxima (corte)', value: '9.000 rpm' },
      { label: 'Relação de compressão', value: '13,3 : 1' },
      { label: 'Aceleração 0–100 km/h', value: '3,4 s (PDK) · 3,9 s (Manual)' },
      { label: 'Velocidade máxima', value: '318 km/h (PDK) · 320 km/h (Manual)' },
    ],
  },
  {
    id: 'transmissao',
    title: 'Transmissão & Chassi',
    rows: [
      { label: 'Transmissão padrão / opcional', value: 'PDK 7 marchas (dupla embreagem) ou Manual GT Sport 6 marchas' },
      { label: 'Tração', value: 'Traseira (RWD) com Porsche Torque Vectoring Plus (PTV+)' },
      { label: 'Suspensão dianteira', value: 'Double-wishbone (braços triangulares duplos) com PASM Sport' },
      { label: 'Suspensão traseira', value: 'Multibraço LSA com eixo traseiro direcional' },
      { label: 'Rodas dianteiras / pneus', value: '9,5 J × 20 ET 46 · 255/35 ZR 20 (cubo central)' },
      { label: 'Rodas traseiras / pneus', value: '12 J × 21 ET 45 · 315/30 ZR 21 (cubo central)' },
      { label: 'Freios dianteiros', value: 'Discos ventilados/perfurados 408 mm · Pinças fixas 6 pistões' },
      { label: 'Freios traseiros', value: 'Discos ventilados/perfurados 380 mm · Pinças fixas 4 pistões' },
    ],
  },
  {
    id: 'dimensoes',
    title: 'Dimensões & Capacidades',
    rows: [
      { label: 'Comprimento', value: '4.573 mm' },
      { label: 'Largura (sem / com espelhos)', value: '1.852 mm / 2.027 mm' },
      { label: 'Altura', value: '1.279 mm' },
      { label: 'Entre-eixos', value: '2.457 mm' },
      { label: 'Bitola dianteira / traseira', value: '1.601 mm / 1.553 mm' },
      { label: 'Peso em ordem de marcha (DIN)', value: '1.435 kg (PDK) · 1.418 kg (Manual)' },
      { label: 'Capacidade do porta-malas dianteiro', value: '132 litros' },
      { label: 'Tanque de combustível', value: '64 litros (opcional estendido de 90 litros)' },
    ],
  },
  {
    id: 'consumo-seguranca',
    title: 'Consumo, Combustível & Segurança',
    rows: [
      { label: 'Combustível recomendado', value: 'Gasolina de alta octanagem (Super Plus 98 RON)' },
      { label: 'Consumo combinado (WLTP)', value: '13,7 – 13,8 l/100 km (referência oficial europeia)' },
      { label: 'Emissões de CO₂ (WLTP)', value: '304 – 312 g/km' },
      { label: 'Controle de estabilidade', value: 'Porsche Stability Management (PSM) com ABS e desativação em 2 estágios' },
      { label: 'Segurança passiva', value: 'Airbags frontais, laterais de tórax e cabeça + estrutura híbrida alumínio-aço' },
      { label: 'Assistência e monitoramento', value: 'Monitoramento de pressão dos pneus (TPMS) com modo pista e câmera de ré' },
    ],
  },
  {
    id: 'equipamentos',
    title: 'Principais Equipamentos',
    rows: [
      { label: 'Iluminação', value: 'Faróis em LED com PDLS (Matrix LED opcional) e lanterna traseira contínua' },
      { label: 'Aerodinâmica', value: 'Asa traseira fixa swan-neck e capô em CFRP com extratores' },
      { label: 'Acabamento interno', value: 'Couro preto e Race-Tex com costuras contrastantes e inserções em alumínio escovado/carbono' },
      { label: 'Bancos', value: 'Sports Seats Plus (4 vias) de série; bancos concha integrais em CFRP opcionais' },
      { label: 'Infotainment', value: 'PCM com tela de 10,9", navegação online e Porsche Track Precision' },
      { label: 'Conforto & Praticidade', value: 'Ar-condicionado automático dual-zone e elevação do eixo dianteiro (opcional)' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-hero',
    title: 'Showroom Arquitetônico — Três Quartos Frontal',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: IMAGES.hero,
    caption: 'Porsche 911 GT3 (992) em Prata GT Metálico sob iluminação linear de estúdio.',
  },
  {
    id: 'g-front',
    title: 'Elevação Frontal & Entradas de Ar',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: IMAGES.front,
    caption: 'Visão frontal simétrica destacando capô em CFRP com dupla saída de ar e splitter integrado.',
  },
  {
    id: 'g-side-r',
    title: 'Perfil Lateral Direito',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: IMAGES.sideRight,
    caption: 'Proporções clássicas de 4.573 mm com rodas escalonadas de 20 e 21 polegadas.',
  },
  {
    id: 'g-rear-q',
    title: 'Três Quartos Traseiro & Asa Swan-Neck',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: IMAGES.rearQuarter,
    caption: 'Aerofólio traseiro com fixação superior tipo pescoço de cisne e difusor canalizado.',
  },
  {
    id: 'g-rear',
    title: 'Elevação Traseira Completa',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: IMAGES.rear,
    caption: 'Faixa luminosa LED contínua e escapamento esportivo central de duas saídas.',
  },
  {
    id: 'g-cockpit',
    title: 'Cockpit Orientado ao Condutor',
    category: 'interior',
    categoryLabel: 'Interior',
    image: IMAGES.cockpit,
    caption: 'Volante GT Sport em Race-Tex, conta-giros central e central multimídia PCM de 10,9".',
  },
  {
    id: 'g-seats',
    title: 'Bancos Concha Integrais em CFRP',
    category: 'interior',
    categoryLabel: 'Interior',
    image: IMAGES.seats,
    caption: 'Estrutura leve em fibra de carbono aparente com centro em Race-Tex perfurado.',
  },
  {
    id: 'g-wheel',
    title: 'Roda Forjada Center-Lock & Pinça 6 Pistões',
    category: 'detalhes',
    categoryLabel: 'Detalhes',
    image: IMAGES.detailWheel,
    caption: 'Conjunto dianteiro 255/35 ZR 20 com disco perfurado de 408 mm.',
  },
  {
    id: 'g-wing',
    title: 'Suporte Swan-Neck & Admissão Traseira',
    category: 'detalhes',
    categoryLabel: 'Detalhes',
    image: IMAGES.detailWing,
    caption: 'Pilar em carbono do aerofólio traseiro sobre a grelha de admissão do motor 4.0L.',
  },
  {
    id: 'g-headlight',
    title: 'Farol Matrix LED & Extratores em Carbono',
    category: 'detalhes',
    categoryLabel: 'Detalhes',
    image: IMAGES.detailHeadlight,
    caption: 'Detalhe óptico de quatro pontos integrado à linha do para-lama dianteiro.',
  },
];
