export type PlatformCategory = 'claude' | 'commerce' | 'social' | 'media';

export interface PlatformItem {
  id: string;
  name: string;
  navLabel: string;
  category: PlatformCategory;
  domain: string;
  externalUrl: string;
  description: string;
  icon: string;
  statusBadge: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  metricIcon: string;
  metricLeft: string;
  metricRight: string;
  footerLeft: string;
  footerRight: string;
  ctaLabel: string;
  authProtocol: string;
  accentHex: string;
  accentTextHex: string;
  bgTintClass: string;
  borderTintClass: string;
  hoverBorderClass: string;
  hoverBgClass: string;
  topBarClass: string;
  scopes: string[];
  endpoint: string;
}

export interface AxiomItem {
  id: string;
  edition: string;
  quote: string;
  author: string;
  discipline: string;
  dispatchTime: string;
}

export interface GeopoliticalBrief {
  id: string;
  wireTag: string;
  wireTagClass: string;
  categoryKicker: string;
  kickerColorClass: string;
  hoverBorderClass: string;
  hoverTitleClass: string;
  dotColorClass: string;
  linkColorClass: string;
  region: 'Maritime & Red Sea' | 'Indo-Pacific' | 'Europe & GCC' | 'Five Eyes';
  timestamp: string;
  title: string;
  summary: string;
  fullBrief: string[];
  keyTakeaways: string[];
  source: string;
  readTime: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  archived?: boolean;
}

export interface TelemetryMetric {
  label: string;
  value: string;
  toneClass: string;
}

export interface TelemetryVector {
  id: string;
  matrix: 'omega' | 'astra';
  category: string;
  badgeLabel: string;
  badgeClass: string;
  dotClass: string;
  nodeLabel: string;
  nodeIcon: string;
  nodeColorClass: string;
  kicker: string;
  kickerColorClass: string;
  title: string;
  hoverTitleClass: string;
  hoverBorderClass: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  imageDotClass: string;
  metrics: TelemetryMetric[];
  footerIcon: string;
  footerLabel: string;
  actionLabel: string;
  actionColorClass: string;
  ambientBackdrop?: boolean;
}

export interface BusEventItem {
  id: string;
  dotClass: string;
  timestamp: string;
  code: string;
  codeColorClass: string;
  message: string;
}

export const AXIOMS: AxiomItem[] = [
  {
    id: 'socrates',
    edition: 'DAILY AXIOM // 04.2025',
    quote:
      'The secret of change is to focus all of your energy not on fighting the old, but on building the new.',
    author: 'SOCRATES',
    discipline: 'Philosophy of Architecture & Statecraft',
    dispatchTime: '06:00 UTC Dispatch',
  },
  {
    id: 'aurelius',
    edition: 'DAILY AXIOM // 04.2025',
    quote:
      'The impediment to action advances action. What stands in the way becomes the way.',
    author: 'MARCUS AURELIUS',
    discipline: 'Stoic Systems & Operational Resilience',
    dispatchTime: '06:00 UTC Dispatch',
  },
  {
    id: 'heraclitus',
    edition: 'DAILY AXIOM // 04.2025',
    quote:
      'No entity steps in the same data stream twice, for it is not the same topology and not the same observer.',
    author: 'HERACLITUS',
    discipline: 'Ontology of Continuous Telemetry',
    dispatchTime: '06:00 UTC Dispatch',
  },
  {
    id: 'seneca',
    edition: 'DAILY AXIOM // 04.2025',
    quote:
      'When a navigator does not know to which port they steer, no crosswind is favorable.',
    author: 'SENECA',
    discipline: 'Strategic Direction & Navigation',
    dispatchTime: '06:00 UTC Dispatch',
  },
  {
    id: 'aristotle',
    edition: 'DAILY AXIOM // 04.2025',
    quote:
      'Excellence is never an accident; it is always the result of high intention, disciplined architecture, and skillful execution.',
    author: 'ARISTOTLE',
    discipline: 'First Principles of Engineering',
    dispatchTime: '06:00 UTC Dispatch',
  },
];

export const PLATFORMS: PlatformItem[] = [
  {
    id: 'claude',
    name: 'Claude',
    navLabel: 'Claude',
    category: 'claude',
    domain: 'anthropic.com',
    externalUrl: 'https://claude.ai',
    description:
      'Frontier LLM inference, cognitive pipeline execution, and autonomous prompt routing.',
    icon: 'psychology',
    statusBadge: 'ACTIVE INGRESS',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBKTI9fo8AQmFMiFa-4G20BfiMonVpBPG1fgcj14iGybcNarB4l1v8naNzhv_a3rPX2IZrVmU6Ht4ibeBRouH1MAQ3H-uBeVgK_vaCfWvDvAWDGZ6Lx5qjbfS2_l7vV1rkY2CXOw66_W23gS1YPBx0U8aw-HpNME1ZarEe1TZXSlCRmGN8s7kbBKd9ZKmDwJUW570GTvfFzL8l4SV0sP2bBoAVBsW7noL47ld0nS1AR',
    imageAlt: 'Claude Anthropic AI Cognitive Telemetry',
    imageCaption: 'Synaptic Matrix',
    metricIcon: 'speed',
    metricLeft: 'Sonnet 3.7',
    metricRight: '11ms',
    footerLeft: 'UPTIME 99.99%',
    footerRight: 'LIVE INGRESS',
    ctaLabel: 'Login to Claude Console',
    authProtocol: 'OAuth 2.0 PKCE',
    accentHex: '#FB923C',
    accentTextHex: '#FB923C',
    bgTintClass: 'bg-[#EA580C]/15',
    borderTintClass: 'border-[#FB923C]/40',
    hoverBorderClass: 'hover:border-[#FB923C]',
    hoverBgClass: 'hover:bg-[#EA580C]/20',
    topBarClass: 'bg-[#FB923C]',
    scopes: ['messages:write', 'models:sonnet-3.7', 'artifacts:stream', 'workspace:read'],
    endpoint: 'wss://api.anthropic.com/v1/ingress/matrix-09',
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    navLabel: 'Flipkart',
    category: 'commerce',
    domain: 'flipkart.com',
    externalUrl: 'https://seller.flipkart.com',
    description:
      'Pan-India e-commerce seller orchestration, order telemetry, and warehousing sync.',
    icon: 'shopping_bag',
    statusBadge: 'SYNC READY',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4SpaTKAd_1fIHT6AkomKc02ftBIJZjZR7KR-rt_8Yx8Npbxv_C2BIZGEOaZpGMtjMwcKOuE775bv_TkG2tbD9LD6rE-ddJWH9KXjKOFPPO135KYd__y_96I8VLVQeaCPZ1furOdoCavzCycL31HiYbRk42ER68OUGvyVa_l5rZTuQT-MH7k4yzUq-HOSlZRjKoxfgD90PWhzKWz7dnlql56t1C6_xKBHwm1XsNm2e',
    imageAlt: 'Flipkart Logistics & Supply Chain Telemetry',
    imageCaption: 'Logistics Map',
    metricIcon: 'sync_alt',
    metricLeft: 'Ekart API',
    metricRight: '24k Skus',
    footerLeft: 'SLA 99.98%',
    footerRight: 'FIDO2 READY',
    ctaLabel: 'Login to Flipkart Account',
    authProtocol: 'Seller SSO v4.2',
    accentHex: '#FFE11B',
    accentTextHex: '#FFE11B',
    bgTintClass: 'bg-[#FFE11B]/15',
    borderTintClass: 'border-[#FFE11B]/40',
    hoverBorderClass: 'hover:border-[#FFE11B]',
    hoverBgClass: 'hover:bg-[#FFE11B]/20',
    topBarClass: 'bg-[#FFE11B]',
    scopes: ['orders:fulfill', 'inventory:ekart-sync', 'settlements:read'],
    endpoint: 'https://api.flipkart.net/sellers/v3/telemetry',
  },
  {
    id: 'amazon',
    name: 'Amazon',
    navLabel: 'Amazon',
    category: 'commerce',
    domain: 'amazon.com',
    externalUrl: 'https://sellercentral.amazon.com',
    description:
      'Multi-region merchant inventory pipelines, AWS cloud ledger, and fulfillment dispatch.',
    icon: 'storefront',
    statusBadge: 'GLOBAL SP-API',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA4ZZamvwU7ok8V6noCXwMPXt02U9Zdia-hVoXjwC8Cia2qKsKDGJBOs72ph1pl6Gf98GaXMGrWWTz8n1GnFpxjkiIVMBwjk_8iVM6AX0h79xBEEXM_5Sar1brcVYmssolUbETGRWtGynXrRdcIsbeupZEkMpVZXycn8bOsceMFt0iLHXeTUIofvLb5HqLZqszYWfqJv4fGedkwsMVsPzPZY1HGp8013msr941befs_',
    imageAlt: 'Amazon SP-API & Fulfillment Telemetry',
    imageCaption: 'Global SP-API Mesh',
    metricIcon: 'cloud_done',
    metricLeft: 'AWS US-East',
    metricRight: 'OIDC v2',
    footerLeft: 'INGRESS 100%',
    footerRight: 'OPERATIONAL',
    ctaLabel: 'Login to Amazon Account',
    authProtocol: 'AWS IAM Auth',
    accentHex: '#EA580C',
    accentTextHex: '#EA580C',
    bgTintClass: 'bg-[#EA580C]/15',
    borderTintClass: 'border-[#EA580C]/40',
    hoverBorderClass: 'hover:border-[#EA580C]',
    hoverBgClass: 'hover:bg-[#EA580C]/20',
    topBarClass: 'bg-[#EA580C]',
    scopes: ['sp-api:fba-inventory', 'sp-api:orders', 'aws:sts-assume-role'],
    endpoint: 'https://sellingpartnerapi-na.amazon.com/feeds/2021-06-30',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    navLabel: 'WhatsApp',
    category: 'social',
    domain: 'web.whatsapp.com',
    externalUrl: 'https://web.whatsapp.com',
    description:
      'Signal protocol encrypted chat infrastructure, automated alerts, and direct webhooks.',
    icon: 'chat',
    statusBadge: 'E2EE NODE',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpXg1diOVAQm2TXfGjvalTJ6CjMjpb7CfgglEFhcCM6eiVLCQd23DCYUWEPVp6jGWUvZYI48lYRg_XuignyP-MDcnGchS0Cg0GUwtMULJcRGfmorgCtRGYgx-MMgmV9eTtatBlIC1byi2hQrlRbf3kKz8fZsnhhfvh3-Ct32K7UOJTqWYejNez4VTIZxacX8vrGxkmdlFRXNEWRP1nVd6rjLw904wVX5k_201ZJh_D',
    imageAlt: 'WhatsApp Signal Protocol E2EE Telemetry',
    imageCaption: 'Signal Handshake',
    metricIcon: 'security',
    metricLeft: 'Signal E2EE',
    metricRight: '18ms Msg',
    footerLeft: 'TLS 1.3 CIPHER',
    footerRight: 'OPERATIONAL',
    ctaLabel: 'Login to WhatsApp Web',
    authProtocol: 'Signal Multi-Device',
    accentHex: '#25D366',
    accentTextHex: '#4ade80',
    bgTintClass: 'bg-[#25D366]/15',
    borderTintClass: 'border-[#25D366]/40',
    hoverBorderClass: 'hover:border-[#25D366]',
    hoverBgClass: 'hover:bg-[#25D366]/20',
    topBarClass: 'bg-[#25D366]',
    scopes: ['e2ee:session-keys', 'presence:relay', 'media:encrypted-blob'],
    endpoint: 'wss://web.whatsapp.com/ws/chat-relay',
  },
  {
    id: 'whatsapp-business',
    name: 'WhatsApp Biz',
    navLabel: 'WhatsApp Business',
    category: 'social',
    domain: 'business.whatsapp.com',
    externalUrl: 'https://business.whatsapp.com',
    description:
      'High-throughput conversational AI bots, business templates, and CRM integration.',
    icon: 'support_agent',
    statusBadge: 'CLOUD API V21',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDyOamEiCI71JxoJ4zlW03GeY1fID5QRukIza8O9scfXUjVMLJpBqZlzsAmVf4ja3yCrvlBaSi-tN6l5NBkoEG6uXk4ka9wQNZ6bljeIeUCGtIO3d9KzlvulT4mZF41k4_GvKqU4czUWZnHcVTJGIv0AYfzaRF4o6-2Rwgqm2nHxdG0boXWV5fFiJF9TPLyJASds7VuYuTXJ6dpI5Bln99ScFMksNGpnrGFfU4iJJ1K',
    imageAlt: 'WhatsApp Business Cloud API Telemetry',
    imageCaption: 'Bot Automation',
    metricIcon: 'hub',
    metricLeft: 'Graph API',
    metricRight: '99.98% SLA',
    footerLeft: 'WEBHOOK STREAM',
    footerRight: 'DISPATCH LIVE',
    ctaLabel: 'Access WhatsApp Biz Console',
    authProtocol: 'Meta System Token',
    accentHex: '#10b981',
    accentTextHex: '#10b981',
    bgTintClass: 'bg-[#047857]/15',
    borderTintClass: 'border-[#047857]/40',
    hoverBorderClass: 'hover:border-[#047857]/60',
    hoverBgClass: 'hover:bg-[#047857]/20',
    topBarClass: 'bg-[#047857]',
    scopes: ['whatsapp_business_messaging', 'whatsapp_business_management'],
    endpoint: 'https://graph.facebook.com/v21.0/waba-dispatch',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    navLabel: 'Facebook',
    category: 'social',
    domain: 'facebook.com',
    externalUrl: 'https://business.facebook.com',
    description:
      'Meta business suite integration, global audience telemetry, and developer app matrix.',
    icon: 'public',
    statusBadge: 'GRAPH READY',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBM2360BgkNtdA_wt83TmoGYkyPamFUy9EebhBUMzBVtxeQPIHwHqsgfqwYZqar5aEmj-y0o5UnbRujJQvjdnPgagKY1mp5HEKNITHPF_0hPKjGOeM68KfD4qhRAEdQgF-BxkakS4vCmS2J7AACEkM3bMljV-FseIIO9hvLOcRXMR-zZvFVF3hdt-xSM8n142jTfICLpCimaUk9jEXyyeg3AN7Q6ES0dGQT5zYNlc9c',
    imageAlt: 'Facebook Meta Social Graph Telemetry',
    imageCaption: 'Social Graph Nodes',
    metricIcon: 'dataset',
    metricLeft: 'Graph 20.0',
    metricRight: 'OAuth 2.0',
    footerLeft: 'PIXEL LIVE',
    footerRight: 'SYNCHRONIZED',
    ctaLabel: 'Login with Facebook',
    authProtocol: 'Meta Business SSO',
    accentHex: '#1877F2',
    accentTextHex: '#60A5FA',
    bgTintClass: 'bg-[#1877F2]/15',
    borderTintClass: 'border-[#1877F2]/40',
    hoverBorderClass: 'hover:border-[#1877F2]/50',
    hoverBgClass: 'hover:bg-[#1877F2]/20',
    topBarClass: 'bg-[#1877F2]',
    scopes: ['ads_read', 'pages_manage_metadata', 'business_management'],
    endpoint: 'https://graph.facebook.com/v20.0/me/accounts',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    navLabel: 'Instagram',
    category: 'media',
    domain: 'instagram.com',
    externalUrl: 'https://www.instagram.com',
    description:
      'Creator graph publishing pipeline, story analytics, and visual asset dispatch hub.',
    icon: 'photo_camera',
    statusBadge: 'MEDIA FEED',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAmbGdR9ck0EUiqrsGuhtr6pCRyB14_ux4S42_aqucypAG6KHnLSWTYwIeRRzVUXDpKh4DRKnx40GBAIpkeFzS0xbG5MljyItIugEPAfcwFWY8mHDNKox5dL51dIbzhMsyGfls6sjWTLpdTA800BmGy_oW_wBZSdij4o5b6r2fu2V3Wb7WvjtCHY9V0UzPN_DQB4cFHVJ7yryfb_fP0PIZdjYC_aJbfBkcCIPjZhyLq',
    imageAlt: 'Instagram Media CDN Telemetry',
    imageCaption: 'Edge CDN Telemetry',
    metricIcon: 'dynamic_feed',
    metricLeft: 'CDN Edge',
    metricRight: 'Story Sync',
    footerLeft: 'ASSET INGRESS',
    footerRight: 'CONNECTED',
    ctaLabel: 'Login to Instagram',
    authProtocol: 'Meta Accounts Center',
    accentHex: '#DD2A7B',
    accentTextHex: '#F472B6',
    bgTintClass: 'bg-[#DD2A7B]/15',
    borderTintClass: 'border-[#DD2A7B]/40',
    hoverBorderClass: 'hover:border-[#DD2A7B]/50',
    hoverBgClass: 'hover:bg-[#DD2A7B]/20',
    topBarClass: 'bg-[#DD2A7B]',
    scopes: ['instagram_basic', 'instagram_content_publish', 'instagram_manage_insights'],
    endpoint: 'https://graph.instagram.com/v20.0/media_publish',
  },
  {
    id: 'twitter-x',
    name: 'Twitter (X)',
    navLabel: 'Twitter (X)',
    category: 'media',
    domain: 'x.com',
    externalUrl: 'https://x.com',
    description:
      'Real-time intelligence wire, breaking news signals, and unfiltered telemetry feed.',
    icon: 'tag',
    statusBadge: 'FIREHOSE LIVE',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbP29BjYVzfVATMg_kOToBcp2aeMXyEgLDab0VaXSam-xVC3f0K8X1vtGtQPapGhGUtYn7lSy0BcGonPWl0-bYo4BsL_PXheM9iralTSCYKYDj2zLVLttFrQQyWwq7Utqztn1wpK6TZN7KPWVDoAfeDsHcGtq3i2Bb4z7ArXbhG80xsfeCQqurtMbJ1GkEp6VLLN4adliiezJ8br9WN6q6eDTnCmLrOldv4FbNa3oj',
    imageAlt: 'Twitter X Firehose Telemetry',
    imageCaption: 'Real-Time Firehose',
    metricIcon: 'sensors',
    metricLeft: 'v2 Filtered',
    metricRight: '0ms Lag',
    footerLeft: 'STREAM v2',
    footerRight: 'INGRESS LIVE',
    ctaLabel: 'Sign in to X',
    authProtocol: 'OAuth 2.0 Auth Code',
    accentHex: '#ffffff',
    accentTextHex: '#ffffff',
    bgTintClass: 'bg-white/10',
    borderTintClass: 'border-white/30',
    hoverBorderClass: 'hover:border-white/50',
    hoverBgClass: 'hover:bg-white/15',
    topBarClass: 'bg-zinc-100',
    scopes: ['tweet.read', 'users.read', 'follows.read', 'offline.access'],
    endpoint: 'https://api.x.com/2/tweets/search/stream',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    navLabel: 'Telegram',
    category: 'social',
    domain: 'telegram.org',
    externalUrl: 'https://web.telegram.org',
    description:
      'Encrypted broadcast channels, operational bots, and high-frequency dispatch relays.',
    icon: 'send',
    statusBadge: 'BOT MTPROTO',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJystimyZB8qO8mzMIW8dWGZRMVeP1zbXpboJc3g94I2UhQEZERa976i8vao3aUJUuOCig1ZT7kU-_9Q5pyvpO3dbn3-6GrT0EOGO8lotpBqYw37PAjgrpQipjQYpPBbjGx-zOXwyqfYmnTmp_ihK5MWH24B3bOaEmPY3IFETg4XsZpMjnhVkIp-nZrbUFQIXtz7Q2xXc2jWI8A_sTlAGN83aW7bLAPvYbwzHwk783',
    imageAlt: 'Telegram MTProto Relay Telemetry',
    imageCaption: 'MTProto Cloud Relay',
    metricIcon: 'settings_ethernet',
    metricLeft: 'TDLib v1.8',
    metricRight: 'Bot API',
    footerLeft: 'MTPROTO 2.0',
    footerRight: 'ENCRYPTED',
    ctaLabel: 'Open Telegram Relay',
    authProtocol: 'MTProto Auth Key',
    accentHex: '#229ED9',
    accentTextHex: '#38BDF8',
    bgTintClass: 'bg-[#229ED9]/15',
    borderTintClass: 'border-[#229ED9]/40',
    hoverBorderClass: 'hover:border-[#229ED9]/50',
    hoverBgClass: 'hover:bg-[#229ED9]/20',
    topBarClass: 'bg-[#229ED9]',
    scopes: ['mtproto:dc4-relay', 'bot:webhook-dispatch', 'channels:broadcast'],
    endpoint: 'wss://venus.web.telegram.org/apiws',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    navLabel: 'YouTube',
    category: 'media',
    domain: 'youtube.com',
    externalUrl: 'https://studio.youtube.com',
    description:
      'Global livestreaming infrastructure, data channel feeds, and content archive delivery.',
    icon: 'play_circle',
    statusBadge: '4K ULTRA TELEMETRY',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqhNNyQylZlrEP7uBEu91pCMnBrrsWgjknFO0kp87hToZGB0jIdtFBHfReCHCemHPqHOHimokNSF-md-xGWB6TKVPvtP9lAJdeiFoWkoxrdsnxTxg4BDVZUFNbxN0zFBbBRatKE0iM93EU-b7wulKcGxMnhAt-Q3ODTIoiewfUVD3B8vFhlqtL2Kjb5eQcx908nOeB2EcdXJS5kqWb8qXdfk-S0OrZLt_IdeuC2837',
    imageAlt: 'YouTube Streaming CDN Telemetry',
    imageCaption: '4K Transcoding Ingest',
    metricIcon: 'live_tv',
    metricLeft: 'RTMP / WebRTC',
    metricRight: 'Live 60fps',
    footerLeft: '99.99% CDN',
    footerRight: 'OPERATIONAL',
    ctaLabel: 'Sign in to YouTube',
    authProtocol: 'Google Accounts SSO',
    accentHex: '#B91C1C',
    accentTextHex: '#F87171',
    bgTintClass: 'bg-[#B91C1C]/15',
    borderTintClass: 'border-[#B91C1C]/40',
    hoverBorderClass: 'hover:border-[#B91C1C]/50',
    hoverBgClass: 'hover:bg-[#B91C1C]/20',
    topBarClass: 'bg-[#B91C1C]',
    scopes: ['youtube.readonly', 'youtube.force-ssl', 'yt-analytics.readonly'],
    endpoint: 'rtmps://a.rtmp.youtube.com/live2/ingest-4k',
  },
];

export const GEOPOLITICAL_BRIEFS: GeopoliticalBrief[] = [
  {
    id: 'g7-red-sea',
    wireTag: '[MARITIME TRADE]',
    wireTagClass: 'bg-blue-500/20 text-blue-400',
    categoryKicker: 'LOGISTICS // MARITIME SECURITY',
    kickerColorClass: 'text-cyan-400',
    hoverBorderClass: 'hover:border-cyan-400/40',
    hoverTitleClass: 'group-hover:text-cyan-400',
    dotColorClass: 'bg-cyan-400',
    linkColorClass: 'text-cyan-400',
    region: 'Maritime & Red Sea',
    timestamp: '12m ago',
    title: 'G7 Finalizes Red Sea & Hormuz Strategic Convoy Corridor Accord',
    summary:
      'Allied naval commands deploy unified automated convoy routing telemetry and real-time electronic countermeasure escort grids across vital maritime straits.',
    fullBrief: [
      'Joint maritime operations centers across Bahrain, Naples, and Djibouti have synchronized encrypted AIS transponder relays to establish dynamic convoy windows through Bab el-Mandeb and the Strait of Hormuz.',
      'Under the finalized G7 Corridor Accord, commercial LNG carriers and container fleets gain real-time satellite radar queuing, reducing transit insurance surcharges by 31% over the upcoming quarter.',
    ],
    keyTakeaways: [
      'Unified multi-flag naval transponder mesh activated on VHF Ch-16 and Ku-band uplinks.',
      'Automated rerouting buffers cut Cape of Good Hope diversion exposure by 9.4 days.',
      '24/7 drone and coastal radar sensor fusion integrated with Lloyd’s Maritime registry.',
    ],
    source: "Lloyd's Maritime",
    readTime: '3m read',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDXmCLWCGC7fM-5-QA9S5r2AZH_94VQWE3IOtocfYrAZbIOobeCjTqlf8Xd1FXzFxYXYPQuwJmlVKLWPDNyQAV_GD__6kqiasn2iBwfpG3dQJtQfOxsAOF-5d7pCGsjEa7oqPOgRqezdh6qyortUpBcarnD09Ckfq9hKaa4sWmi7bQTF3ChXvgsO8DbVi3rbHq94J44RlmRHPYYMlXCdkLrFyOwTBFhsTXga813HZPXNA',
    imageAlt: 'Global maritime naval tracking and choke point telemetry monitor',
    imageCaption: 'Naval Choke Point Radar',
  },
  {
    id: 'quad-semiconductor',
    wireTag: '[CHIP PACT]',
    wireTagClass: 'bg-[#FF9900]/20 text-[#FF9900]',
    categoryKicker: 'SEMICONDUCTOR // SOVEREIGN FAB',
    kickerColorClass: 'text-[#FB923C]',
    hoverBorderClass: 'hover:border-[#FF9900]/40',
    hoverTitleClass: 'group-hover:text-[#FB923C]',
    dotColorClass: 'bg-[#FB923C]',
    linkColorClass: 'text-[#FB923C]',
    region: 'Indo-Pacific',
    timestamp: '34m ago',
    title: 'Quad Ratifies Critical Semiconductor Lithography Sharing Protocol',
    summary:
      'Multilateral technology pact locks 2nm wafer fabrication supply chains and resilient raw gallium-germanium export corridors against geopolitical shocks.',
    fullBrief: [
      'Semiconductor trade ministries from Tokyo, Washington, Canberra, and New Delhi ratified a bilateral lithography spares and metrology verification ledger designed to prevent foundry bottlenecks.',
      'The protocol guarantees 90-day strategic buffer reserves for ultra-high-purity neon, photoresists, and high-NA EUV optics across allied cleanrooms.',
    ],
    keyTakeaways: [
      '2nm and 3nm wafer metrology standards harmonized across 14 fabrication clusters.',
      'Joint mineral refining quotas for gallium and germanium locked through 2028.',
      'Cryptographic provenance ledgers verify silicon wafers from ingot to advanced packaging.',
    ],
    source: 'Nikkei Asia',
    readTime: '5m read',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAR_TxbF1WQiogM6jNPpMkomLDCy8eaU43CX2zH-tzUJV5RCl9aHyOhbPErpXrhtb5ObeQmk5xGt9ewxjQqQVJzfPjJ0FE_l4MVX3BaXBTihB0U8y-S8yOX_kKXGMs5-lL4gCJqSiNTVP4d6ixvTElJfaWtjsXt5Eo-uKjBtteWM_0FncePEQ5k4sXEyeMUHndVh18-TNL9aTeDaLYMNbG_iYLxwZJ8CXiLILXVIEKyFQ',
    imageAlt: 'Semiconductor cleanroom wafer fabrication equipment telemetry',
    imageCaption: 'EUV Lithography Pact',
  },
  {
    id: 'eu-gcc-grid',
    wireTag: '[ENERGY SEC]',
    wireTagClass: 'bg-[#25D366]/20 text-[#4ade80]',
    categoryKicker: 'ENERGY SEC // INTERCONNECTOR',
    kickerColorClass: 'text-[#4ade80]',
    hoverBorderClass: 'hover:border-emerald-400/40',
    hoverTitleClass: 'group-hover:text-emerald-400',
    dotColorClass: 'bg-[#4ade80]',
    linkColorClass: 'text-emerald-400',
    region: 'Europe & GCC',
    timestamp: '1h ago',
    title: 'EU-GCC Multi-Grid Interconnection Treaty Greenlit in Brussels',
    summary:
      'Cross-continental high-voltage direct current grid ties together European baseload with solar and hydrogen storage hubs across the Arabian peninsula.',
    fullBrief: [
      'Energy regulators in Brussels and Riyadh approved the 4.8 GW subsea HVDC interconnector blueprint linking Mediterranean grid nodes with desert solar-hydrogen generation arrays.',
      'Real-time frequency balancing telemetry enables millisecond load dispatching during European winter peak demand cycles.',
    ],
    keyTakeaways: [
      '4.8 GW bidirectional HVDC capacity engineered for <2.8% transmission loss.',
      'Dedicated green hydrogen pipeline telemetry monitors pressure and purity across 6 ports.',
      'Redundant subsea fiber runs alongside HVDC cables for grid-control synchronization.',
    ],
    source: 'S&P Global Commodity',
    readTime: '4m read',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdMcmZvJEF1qbzR_j8BFs_XVT0U0fbPv5A2WpAviO2m9XkEyHBXBjWe86ClGUzHm-IML12v_1gj2MxluYkV3gAkhRt9fxt3t-CP5jnxP17Cgk6i_KO4tBegKLcKVtb22PLKJZcFMsvaoKi2x-v5cTktl9c1HAPKzQmR-D27l4eQIXKmAlUDQDcYsCHxEsnm09649L-hs59iX-ZfT8Wqqfq9TAb_zyYdCiu0iOHi8jinQ',
    imageAlt: 'Global energy power grid and liquefied natural gas terminal telemetry screen',
    imageCaption: 'LNG & Power Matrix',
  },
  {
    id: 'five-eyes-cyber',
    wireTag: '[CYBER DEFENSE]',
    wireTagClass: 'bg-purple-500/20 text-purple-300',
    categoryKicker: 'CYBER DEFENSE // ALLIANCE',
    kickerColorClass: 'text-purple-300',
    hoverBorderClass: 'hover:border-purple-500/40',
    hoverTitleClass: 'group-hover:text-purple-300',
    dotColorClass: 'bg-purple-400',
    linkColorClass: 'text-purple-300',
    region: 'Five Eyes',
    timestamp: '2h ago',
    title: 'Five Eyes Initiates Unified Autonomous Threat Telemetry Defense Standard',
    summary:
      'Signatories establish automated machine-speed cross-border incident containment enclaves to protect sovereign financial and industrial control backbones.',
    fullBrief: [
      'National cyber defense directorates deployed zero-trust BGP anomaly detectors and post-quantum TLS key rotation across critical clearinghouses and substation SCADA networks.',
      'Autonomous containment enclaves isolate anomalous lateral packet bursts within 140 milliseconds across allied telemetry buses.',
    ],
    keyTakeaways: [
      'Sub-150ms machine-speed BGP and DNS hijack mitigation across 5 allied backbones.',
      'Post-quantum ML-KEM-1024 key exchange rolled out to core SCADA gateways.',
      'Shared threat signature bus avoids single-node blind spots across financial rails.',
    ],
    source: 'Foreign Affairs Wire',
    readTime: '6m read',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAotNfyo-SuyZ0PGgyfyUIe-l-ZVgdCKoL35p1hDBRRrb3RapdyOb1UlWbUW1NU7By7ifbdpd5Z_ZGB9i_lEaj-LtOfrwe1r61H_ryngRPLMm0vVQrk-LZrBqVY_Bp2zhpP6PP0iK1n4eXvLR3lzmGvBSf1fYBsRc38ut21xYJ_xZOjU274vxrsrHQyQw6mreZV13uGeOG4OzOgJeF0h09A8McpYccGwwpInaRVKbMw',
    imageAlt: 'International diplomatic summit table with high-level multilateral defense delegations',
    imageCaption: 'Multilateral Cyber Shield',
  },
  {
    id: 'arctic-cable-archive',
    wireTag: '[SUBSEA TELECOM]',
    wireTagClass: 'bg-cyan-500/20 text-cyan-300',
    categoryKicker: 'INFRASTRUCTURE // POLAR ROUTE',
    kickerColorClass: 'text-cyan-400',
    hoverBorderClass: 'hover:border-cyan-400/40',
    hoverTitleClass: 'group-hover:text-cyan-400',
    dotColorClass: 'bg-cyan-400',
    linkColorClass: 'text-cyan-400',
    region: 'Europe & GCC',
    timestamp: 'Yesterday · 18:40 UTC',
    title: 'Nordic-Transpolar Subsea Fiber Corridor Completes Ice-Hardened Laying',
    summary:
      'Dual-armored 12-pair optical trunk connects Tromsø to Tokyo via Arctic bathymetric trenches, shaving 28ms off intercontinental trading routes.',
    fullBrief: [
      'Cable-laying vessels completed final splice tests along the Northern Sea shelf, establishing an ultra-low-latency sovereign alternative to Red Sea subsea bundles.',
    ],
    keyTakeaways: [
      '380 Tbps aggregate optical capacity with optical repeaters hardened to -4°C.',
      'Autonomous acoustic monitoring flags anchor-drag anomalies within 4 seconds.',
    ],
    source: 'Jane’s Infrastructure',
    readTime: '4m read',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDEOA579J5CTRgWRbTtsYcP0CtvmRYa7us-XxJrKvqldPSA80CM0U_Gh4-CzgUlgAXjx14VGiyn_YQEbCJ-y63Y1bU6nkx70koMzD9IErzzj1GTJVq3Wba5vYByEq9-yPYNeEg4mhHMHfYC593MRM9_l-AJyr6FBp1n431RsfWzBv9ekp3Welf5tAsKudwQs0HMvIR5QIY1K6rlEMdmAwxu7_YFQesebiOydUes56VE8Q',
    imageAlt: 'Arctic subsea cable laying corridor',
    imageCaption: 'Transpolar Optical Trunk',
    archived: true,
  },
  {
    id: 'indo-pacific-patrol-archive',
    wireTag: '[MARITIME DOMAIN]',
    wireTagClass: 'bg-blue-500/20 text-blue-300',
    categoryKicker: 'INDO-PACIFIC // MDA',
    kickerColorClass: 'text-blue-400',
    hoverBorderClass: 'hover:border-blue-400/40',
    hoverTitleClass: 'group-hover:text-blue-400',
    dotColorClass: 'bg-blue-400',
    linkColorClass: 'text-blue-400',
    region: 'Indo-Pacific',
    timestamp: '2 days ago · 09:15 UTC',
    title: 'Indo-Pacific Partnership Expands Dark-Vessel Synthetic Aperture Radar Tracking',
    summary:
      'Commercial SAR constellations fused with coastal VHF telemetry identify AIS-dark bulk carriers across South China Sea transit lanes.',
    fullBrief: [
      'Regional fusion centers in Singapore and Tokyo now ingest sub-meter SAR passes every 45 minutes, correlating hull signatures against historical Lloyd’s registry manifests.',
    ],
    keyTakeaways: [
      '99.1% vessel classification accuracy even under dense tropical cloud cover.',
      'Automated webhook alerts dispatched to coast guard patrol cutters in <90s.',
    ],
    source: 'CSIS Maritime Wire',
    readTime: '5m read',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDXmCLWCGC7fM-5-QA9S5r2AZH_94VQWE3IOtocfYrAZbIOobeCjTqlf8Xd1FXzFxYXYPQuwJmlVKLWPDNyQAV_GD__6kqiasn2iBwfpG3dQJtQfOxsAOF-5d7pCGsjEa7oqPOgRqezdh6qyortUpBcarnD09Ckfq9hKaa4sWmi7bQTF3ChXvgsO8DbVi3rbHq94J44RlmRHPYYMlXCdkLrFyOwTBFhsTXga813HZPXNA',
    imageAlt: 'Indo-Pacific radar tracking',
    imageCaption: 'SAR Dark-Vessel Grid',
    archived: true,
  },
];

export const OMEGA_VECTORS: TelemetryVector[] = [
  {
    id: 'malacca',
    matrix: 'omega',
    category: 'Maritime Corridors',
    badgeLabel: 'CRITICAL WATCH // LV-3',
    badgeClass: 'bg-[#FF9900]/20 border-[#FF9900]/30 text-[#FB923C]',
    dotClass: 'bg-[#FB923C]',
    nodeLabel: 'AIS LIVE',
    nodeIcon: 'radar',
    nodeColorClass: 'text-cyan-400',
    kicker: 'CHOKE POINT PROTOCOL',
    kickerColorClass: 'text-cyan-400',
    title: 'Strait of Malacca // Maritime Logistics Vector',
    hoverTitleClass: 'group-hover:text-cyan-400',
    hoverBorderClass: 'hover:border-cyan-400/40',
    description:
      'Real-time rerouting telemetry for ultra-large crude carriers and strategic container vessels with automated maritime safety dispatch.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDXmCLWCGC7fM-5-QA9S5r2AZH_94VQWE3IOtocfYrAZbIOobeCjTqlf8Xd1FXzFxYXYPQuwJmlVKLWPDNyQAV_GD__6kqiasn2iBwfpG3dQJtQfOxsAOF-5d7pCGsjEa7oqPOgRqezdh6qyortUpBcarnD09Ckfq9hKaa4sWmi7bQTF3ChXvgsO8DbVi3rbHq94J44RlmRHPYYMlXCdkLrFyOwTBFhsTXga813HZPXNA',
    imageAlt: 'Strait of Malacca Choke Point Radar Telemetry',
    imageCaption: 'Naval Choke Point Radar',
    imageDotClass: 'bg-cyan-400',
    metrics: [
      { label: 'Vessel Density', value: '142 /hr', toneClass: 'text-zinc-200' },
      { label: 'Choke Flow', value: '89.4%', toneClass: 'text-cyan-400' },
      { label: 'Escort Ping', value: 'SYNC', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'wifi_tethering',
    footerLabel: 'VHF CH-16 ENCRYPTED RELAY',
    actionLabel: 'Vector Log',
    actionColorClass: 'text-cyan-400',
  },
  {
    id: 'geneva-brussels',
    matrix: 'omega',
    category: 'Sanctions & Trade',
    badgeLabel: 'ACTIVE TELEMETRY // 99.98% QUORUM',
    badgeClass: 'bg-blue-500/20 border-blue-400/30 text-blue-300',
    dotClass: 'bg-blue-400',
    nodeLabel: 'NODE 04',
    nodeIcon: 'lan',
    nodeColorClass: 'text-blue-400',
    kicker: 'TRADE ARCHITECTURE // LEDGER',
    kickerColorClass: 'text-blue-400',
    title: 'Geneva-Brussels // Multilateral Sovereign Tariff Matrix',
    hoverTitleClass: 'group-hover:text-blue-400',
    hoverBorderClass: 'hover:border-blue-400/40',
    description:
      'Automated customs ledger synchronizing cross-border semiconductor supply chain tariffs across 27 partner states.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAR_TxbF1WQiogM6jNPpMkomLDCy8eaU43CX2zH-tzUJV5RCl9aHyOhbPErpXrhtb5ObeQmk5xGt9ewxjQqQVJzfPjJ0FE_l4MVX3BaXBTihB0U8y-S8yOX_kKXGMs5-lL4gCJqSiNTVP4d6ixvTElJfaWtjsXt5Eo-uKjBtteWM_0FncePEQ5k4sXEyeMUHndVh18-TNL9aTeDaLYMNbG_iYLxwZJ8CXiLILXVIEKyFQ',
    imageAlt: 'Semiconductor cleanroom wafer fabrication equipment',
    imageCaption: 'Sovereign Tariff & Fab Ledger',
    imageDotClass: 'bg-blue-400',
    metrics: [
      { label: 'Mineral Quota', value: '+14.2% MoM', toneClass: 'text-blue-300' },
      { label: 'Ga-Ge Supply', value: 'STABLE', toneClass: 'text-emerald-400' },
      { label: 'Clearance', value: 'PASSED', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'hub',
    footerLabel: 'CENTRAL TARIFF DISPATCH HUB 04',
    actionLabel: 'Verify Quorum',
    actionColorClass: 'text-blue-400',
  },
  {
    id: 'bab-el-mandeb',
    matrix: 'omega',
    category: 'Maritime Corridors',
    badgeLabel: 'SURVEILLANCE INGRESS',
    badgeClass: 'bg-[#B91C1C]/20 border-[#B91C1C]/30 text-[#F87171]',
    dotClass: 'bg-[#B91C1C]',
    nodeLabel: 'TACNET',
    nodeIcon: 'shield',
    nodeColorClass: 'text-[#F87171]',
    kicker: 'SECURITY CORRIDOR // ESCORT',
    kickerColorClass: 'text-[#F87171]',
    title: 'Bab el-Mandeb & Red Sea // Corridor Defense Link',
    hoverTitleClass: 'group-hover:text-[#F87171]',
    hoverBorderClass: 'hover:border-[#B91C1C]/40',
    description:
      'Continuous surface-to-air radar fusion and convoy escort telemetry across the Bab el-Mandeb naval bottleneck.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDEOA579J5CTRgWRbTtsYcP0CtvmRYa7us-XxJrKvqldPSA80CM0U_Gh4-CzgUlgAXjx14VGiyn_YQEbCJ-y63Y1bU6nkx70koMzD9IErzzj1GTJVq3Wba5vYByEq9-yPYNeEg4mhHMHfYC593MRM9_l-AJyr6FBp1n431RsfWzBv9ekp3Welf5tAsKudwQs0HMvIR5QIY1K6rlEMdmAwxu7_YFQesebiOydUes56VE8Q',
    imageAlt: 'Global maritime shipping corridor container vessel crossing strategic strait',
    imageCaption: 'Red Sea Escort Corridor',
    imageDotClass: 'bg-[#F87171]',
    metrics: [
      { label: 'Escort Window', value: 'CONVOY-7B', toneClass: 'text-zinc-200' },
      { label: 'Radar Coverage', value: '99.4%', toneClass: 'text-[#F87171]' },
      { label: 'Corridor State', value: 'GUARDED', toneClass: 'text-amber-400' },
    ],
    footerIcon: 'security',
    footerLabel: 'CENTCOM MARITIME TACNET RELAY',
    actionLabel: 'Corridor Feed',
    actionColorClass: 'text-[#F87171]',
  },
  {
    id: 'brussels-accord',
    matrix: 'omega',
    category: 'Diplomatic Accords',
    badgeLabel: 'TREATY RATIFIED // MULTILATERAL',
    badgeClass: 'bg-purple-500/20 border-purple-400/30 text-purple-300',
    dotClass: 'bg-purple-400',
    nodeLabel: 'DIPLO-08',
    nodeIcon: 'gavel',
    nodeColorClass: 'text-purple-300',
    kicker: 'DIPLOMATIC COMPACT // CYBER',
    kickerColorClass: 'text-purple-300',
    title: 'Brussels-Ottawa // Sovereign Infrastructure Mutual Accord',
    hoverTitleClass: 'group-hover:text-purple-300',
    hoverBorderClass: 'hover:border-purple-400/40',
    description:
      'Diplomatic verification bus tracking cross-border critical infrastructure defense commitments and treaty compliance.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAotNfyo-SuyZ0PGgyfyUIe-l-ZVgdCKoL35p1hDBRRrb3RapdyOb1UlWbUW1NU7By7ifbdpd5Z_ZGB9i_lEaj-LtOfrwe1r61H_ryngRPLMm0vVQrk-LZrBqVY_Bp2zhpP6PP0iK1n4eXvLR3lzmGvBSf1fYBsRc38ut21xYJ_xZOjU274vxrsrHQyQw6mreZV13uGeOG4OzOgJeF0h09A8McpYccGwwpInaRVKbMw',
    imageAlt: 'International diplomatic summit delegation hall',
    imageCaption: 'Multilateral Accord Registry',
    imageDotClass: 'bg-purple-400',
    metrics: [
      { label: 'Signatories', value: '32 States', toneClass: 'text-purple-300' },
      { label: 'Compliance', value: '100%', toneClass: 'text-emerald-400' },
      { label: 'Audit Quorum', value: 'SIGNED', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'verified_user',
    footerLabel: 'GENEVA DIPLOMATIC LEDGER',
    actionLabel: 'Inspect Treaty',
    actionColorClass: 'text-purple-300',
  },
  {
    id: 'mediterranean-hvdc',
    matrix: 'omega',
    category: 'Sovereign Energy Grid',
    badgeLabel: 'HVDC TELEMETRY // 4.8 GW',
    badgeClass: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-300',
    dotClass: 'bg-emerald-400',
    nodeLabel: 'GRID-02',
    nodeIcon: 'bolt',
    nodeColorClass: 'text-emerald-400',
    kicker: 'ENERGY INTERCONNECT // BASIN',
    kickerColorClass: 'text-emerald-400',
    title: 'EU-GCC HVDC Subsea Grid // Frequency & Load Telemetry',
    hoverTitleClass: 'group-hover:text-emerald-400',
    hoverBorderClass: 'hover:border-emerald-400/40',
    description:
      'Live substation frequency balancing, LNG terminal berth throughput, and sovereign baseload reserve monitoring.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdMcmZvJEF1qbzR_j8BFs_XVT0U0fbPv5A2WpAviO2m9XkEyHBXBjWe86ClGUzHm-IML12v_1gj2MxluYkV3gAkhRt9fxt3t-CP5jnxP17Cgk6i_KO4tBegKLcKVtb22PLKJZcFMsvaoKi2x-v5cTktl9c1HAPKzQmR-D27l4eQIXKmAlUDQDcYsCHxEsnm09649L-hs59iX-ZfT8Wqqfq9TAb_zyYdCiu0iOHi8jinQ',
    imageAlt: 'High-voltage energy grid telemetry console',
    imageCaption: 'HVDC Load Matrix',
    imageDotClass: 'bg-emerald-400',
    metrics: [
      { label: 'Load Transfer', value: '4.62 GW', toneClass: 'text-emerald-400' },
      { label: 'Grid Freq', value: '50.00 Hz', toneClass: 'text-zinc-200' },
      { label: 'Reserve Margin', value: '+18.5%', toneClass: 'text-cyan-400' },
    ],
    footerIcon: 'electric_bolt',
    footerLabel: 'BRUSSELS-RIYADH HVDC TRUNK',
    actionLabel: 'Grid Metrics',
    actionColorClass: 'text-emerald-400',
  },
];

export const ASTRA_VECTORS: TelemetryVector[] = [
  {
    id: 'mach-64',
    matrix: 'astra',
    category: 'Hypersonic & Aero',
    badgeLabel: 'HYPERSONIC WEAPONS // MACH 6.4',
    badgeClass: 'bg-[#FF9900]/20 border-[#FF9900]/30 text-[#FB923C]',
    dotClass: 'bg-[#FB923C]',
    nodeLabel: 'AERO LIVE',
    nodeIcon: 'radar',
    nodeColorClass: 'text-cyan-400',
    kicker: '6TH GEN AERO // PROPULSION VECTOR',
    kickerColorClass: 'text-cyan-400',
    title: 'Mach 6.4 Wind Tunnel // Aerothermal Telemetry Verification',
    hoverTitleClass: 'group-hover:text-cyan-400',
    hoverBorderClass: 'hover:border-cyan-400/40',
    description:
      'Joint aerospace hypersonic command validates conformal scramjet airframe dynamics, active cooling tiles, and mach transition envelopes under plasma blackout conditions.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlSXzVHkxeR0ppXq30clnAy5U7wUbOkyUmJkLwB2lCjt9vs9MZLs2oo8Dv59oLkAvznyp_VKQHMyfiBi1ouKthZ8HD8NbtMDd5MTcKOG-2lH1LVJDuo0FQ9LyKWXTsTx_Nk-iC6qeIqifuqKKbjQetzpPWyW_Y4apzCN4Y6nNtbR4twzDAz89WGOIB7xQXijLtVRiCIdF19uEmhgurNysjSUL1FrANSKI8Fxlcb79kFQ',
    imageAlt: 'Mach 6.4 Wind Tunnel Telemetry',
    imageCaption: 'Mach 6.4 Tunnel Ingress',
    imageDotClass: 'bg-cyan-400',
    metrics: [
      { label: 'Mach Velocity', value: 'Mach 6.42', toneClass: 'text-zinc-200' },
      { label: 'Stagnation Temp', value: '2,180 °K', toneClass: 'text-cyan-400' },
      { label: 'Telemetry Ping', value: '0.8ms SYNC', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'wifi_tethering',
    footerLabel: 'VHF/KU-BAND ENCRYPTED MESH',
    actionLabel: 'Vector Log',
    actionColorClass: 'text-cyan-400',
    ambientBackdrop: true,
  },
  {
    id: 'quantum-4096',
    matrix: 'astra',
    category: 'Topological Quantum',
    badgeLabel: 'QUANTUM PROCESSOR // 99.98% FIDELITY',
    badgeClass: 'bg-blue-500/20 border-blue-400/30 text-blue-300',
    dotClass: 'bg-blue-400',
    nodeLabel: 'NODE: Q-4096',
    nodeIcon: 'lan',
    nodeColorClass: 'text-blue-400',
    kicker: 'TOPOLOGICAL COMPUTE // FAULT TOLERANCE',
    kickerColorClass: 'text-blue-400',
    title: 'Geneva-Boulder // Photonic Quantum Logic Gate Array',
    hoverTitleClass: 'group-hover:text-blue-400',
    hoverBorderClass: 'hover:border-blue-400/40',
    description:
      'Topological quantum interconnect reaches 1,024 physical qubits with fault-tolerant Majorana braiding, eliminating photonic transit phase jitter across cryo-nodes.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDzGKTFrz8xXgMNpAAnnCJdYpHeoGERxf9kXqN6PQm3pguP5k0To8mWkw85gSItKsGW1FIjOQ2_GdJy2qrh81_gHRm2kv2WnMMU76amnYJvGqr0XOOL7O1TNPLyCs_9yogs1Y2VSA4gvLbfi0p5hyqLSQsmBiU633fppB58Y0w_EL2nMRmna70RvaIXVgYVE9dP8lMl6b64EIvL7dr5qf9Mk6mx_lw6WnRe2Yt7fQjV',
    imageAlt: 'Photonic quantum logic gate tensor array',
    imageCaption: 'Photonic Tensor Mesh',
    imageDotClass: 'bg-blue-400',
    metrics: [
      { label: 'Coherence Time', value: '4.82 ms', toneClass: 'text-blue-300' },
      { label: 'Logic Gates', value: '4,096 Br.', toneClass: 'text-emerald-400' },
      { label: 'Cryocycle', value: '12 mK NOM', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'hub',
    footerLabel: 'QUANTUM REPEATER HUB: QP-04',
    actionLabel: 'Verify Quorum',
    actionColorClass: 'text-blue-400',
    ambientBackdrop: true,
  },
  {
    id: 'deep-space-l2',
    matrix: 'astra',
    category: 'Deep-Space Comms',
    badgeLabel: 'DEEP SPACE OPTICAL // 150M KM',
    badgeClass: 'bg-[#EA580C]/20 border-[#EA580C]/30 text-[#FB923C]',
    dotClass: 'bg-[#FB923C]',
    nodeLabel: 'ACTIVE LINK',
    nodeIcon: 'satellite_alt',
    nodeColorClass: 'text-[#FB923C]',
    kicker: 'SPACE EXPLORATION // COMMS VECTOR',
    kickerColorClass: 'text-[#FB923C]',
    title: 'Lagrange L2 & Mars Relay // Deep-Space Laser Mesh Link',
    hoverTitleClass: 'group-hover:text-[#FB923C]',
    hoverBorderClass: 'hover:border-[#FB923C]/40',
    description:
      'High-throughput photon-counting laser transceiver establishes gigabit-bandwidth downlink with deep-space probe constellation at 150,000,000 km baseline distance.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD8ICOVg1bBRc0uAl0UJd6su4q6P8P603OrZLDnvs-FMbkQgqRCErCP4jEwEitm9CrH4IeCgPuVJCtNBN8O3snE59Xihlge7CHnrVQ9ajDYLvBZQ2RE8r5pVHSvYTbb45ZDQ0U_IK7ME5XlENDSaAk27_xECxW7gEFKVppVv0ss-YbjycLnbvRCqC6gsffeDlHX-xdINO6Kv8dv2WqiTLS3yclzy-alAH_btlsjmDMDJg',
    imageAlt: 'Deep-space laser optical mesh',
    imageCaption: 'Deep Space Optical Array',
    imageDotClass: 'bg-[#FB923C]',
    metrics: [
      { label: 'Downlink Speed', value: '1.24 Gbps', toneClass: 'text-zinc-200' },
      { label: 'Pointing Accuracy', value: '0.08 μrad', toneClass: 'text-cyan-400' },
      { label: 'Orbital Status', value: 'L2 NOMINAL', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'security',
    footerLabel: 'JPL/ESA OPTICAL GROUND NETWORK',
    actionLabel: 'Downlink Feed',
    actionColorClass: 'text-[#FB923C]',
    ambientBackdrop: true,
  },
  {
    id: 'fusion-tokamak',
    matrix: 'astra',
    category: 'Fusion Energy',
    badgeLabel: 'PLASMA CONTAINMENT // 150M °C',
    badgeClass: 'bg-purple-500/20 border-purple-400/30 text-purple-300',
    dotClass: 'bg-purple-400',
    nodeLabel: 'TOKAMAK-09',
    nodeIcon: 'flare',
    nodeColorClass: 'text-purple-300',
    kicker: 'MAGNETIC CONFINEMENT // Q-GAIN',
    kickerColorClass: 'text-purple-300',
    title: 'Cadarache Stellarator // High-Field HTS Plasma Containment Grid',
    hoverTitleClass: 'group-hover:text-purple-300',
    hoverBorderClass: 'hover:border-purple-400/40',
    description:
      'Superconducting toroidal field coils stabilize deuterium-tritium plasma burn with real-time magnetic divertor thermal flux telemetry.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdMcmZvJEF1qbzR_j8BFs_XVT0U0fbPv5A2WpAviO2m9XkEyHBXBjWe86ClGUzHm-IML12v_1gj2MxluYkV3gAkhRt9fxt3t-CP5jnxP17Cgk6i_KO4tBegKLcKVtb22PLKJZcFMsvaoKi2x-v5cTktl9c1HAPKzQmR-D27l4eQIXKmAlUDQDcYsCHxEsnm09649L-hs59iX-ZfT8Wqqfq9TAb_zyYdCiu0iOHi8jinQ',
    imageAlt: 'High-field fusion plasma containment telemetry',
    imageCaption: 'HTS Toroidal Burn',
    imageDotClass: 'bg-purple-400',
    metrics: [
      { label: 'Core Temp', value: '150M °C', toneClass: 'text-purple-300' },
      { label: 'Burn Duration', value: '1,200 sec', toneClass: 'text-cyan-400' },
      { label: 'Q-Factor', value: 'Q = 11.4', toneClass: 'text-emerald-400' },
    ],
    footerIcon: 'sensors',
    footerLabel: 'ITER DIAGNOSTIC CRYO BUS',
    actionLabel: 'Plasma Log',
    actionColorClass: 'text-purple-300',
    ambientBackdrop: true,
  },
];

export const INITIAL_OMEGA_EVENTS: BusEventItem[] = [
  {
    id: 'sig-709',
    dotClass: 'bg-emerald-400',
    timestamp: '[14:28:01 UTC]',
    code: '[SIG-709]',
    codeColorClass: 'text-cyan-400',
    message: 'HORMUZ TRANSIT CLEARED - TANKER TASKGROUP ALFA',
  },
  {
    id: 'eco-212',
    dotClass: 'bg-blue-400',
    timestamp: '[14:27:44 UTC]',
    code: '[ECO-212]',
    codeColorClass: 'text-blue-300',
    message: 'EU-JAPAN REE SUPPLY PROTOCOL RATIFIED',
  },
  {
    id: 'cyb-880',
    dotClass: 'bg-emerald-400',
    timestamp: '[14:26:19 UTC]',
    code: '[CYB-880]',
    codeColorClass: 'text-purple-300',
    message: 'CROSS-CONTINENTAL SUBSEA CABLE TELEMETRY NOMINAL',
  },
];

export const EXTRA_OMEGA_EVENTS: Omit<BusEventItem, 'id' | 'timestamp'>[] = [
  {
    dotClass: 'bg-cyan-400',
    code: '[AIS-441]',
    codeColorClass: 'text-cyan-400',
    message: 'MALACCA EASTBOUND LANE THROUGHPUT AT 89.4% NOMINAL',
  },
  {
    dotClass: 'bg-emerald-400',
    code: '[GRD-118]',
    codeColorClass: 'text-emerald-400',
    message: 'BRUSSELS-RIYADH HVDC INTERCONNECTOR PHASE LOCK VERIFIED',
  },
  {
    dotClass: 'bg-amber-400',
    code: '[TRD-502]',
    codeColorClass: 'text-[#FB923C]',
    message: 'QUAD LITHOGRAPHY SPARES MANIFEST CLEARED CUSTOMS NODE 04',
  },
];

export const INITIAL_ASTRA_EVENTS: BusEventItem[] = [
  {
    id: 'def-901',
    dotClass: 'bg-cyan-400',
    timestamp: '[14:28:04 UTC]',
    code: '[DEF-901]',
    codeColorClass: 'text-zinc-300',
    message: 'MACH 6.4 SCRAMJET TRANSITION LOGGED // AIR COMBAT COMMAND',
  },
  {
    id: 'qnt-112',
    dotClass: 'bg-blue-400',
    timestamp: '[14:27:51 UTC]',
    code: '[QNT-112]',
    codeColorClass: 'text-blue-300',
    message: '1,024-QUBIT BRAIDING SEQUENCE CONVERGED (99.982% FIDELITY)',
  },
  {
    id: 'fus-404',
    dotClass: 'bg-purple-400',
    timestamp: '[14:27:12 UTC]',
    code: '[FUS-404]',
    codeColorClass: 'text-purple-300',
    message: '150M °C PLASMA CONFINEMENT EXTENDED 1,200s',
  },
  {
    id: 'spc-882',
    dotClass: 'bg-emerald-400',
    timestamp: '[14:26:39 UTC]',
    code: '[SPC-882]',
    codeColorClass: 'text-emerald-400',
    message: 'DEEP SPACE LASER DOWNLINK ESTABLISHED AT 150M KM',
  },
];

export const EXTRA_ASTRA_EVENTS: Omit<BusEventItem, 'id' | 'timestamp'>[] = [
  {
    dotClass: 'bg-cyan-400',
    code: '[AER-642]',
    codeColorClass: 'text-cyan-400',
    message: 'ACTIVE TPS TILE COOLING DELTA STABILIZED AT 2,180 °K',
  },
  {
    dotClass: 'bg-blue-400',
    code: '[QNT-209]',
    codeColorClass: 'text-blue-300',
    message: 'CRYOGENIC DILUTION STAGE HOLDING 12.0 mK BASELINE',
  },
  {
    dotClass: 'bg-emerald-400',
    code: '[OPT-710]',
    codeColorClass: 'text-[#FB923C]',
    message: 'LAGRANGE L2 PHOTON-COUNTING FRAME LOCK 1.24 Gbps',
  },
];
