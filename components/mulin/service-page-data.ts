export type ApproachItem = {
  title: string
  body: string
  image: string
  alt: string
  caption: string
  credit?: string
  protected?: boolean
}

export type ServicePageContent = {
  slug: string
  eyebrow: string
  title: string
  summary: string
  heroImage: string
  heroAlt: string
  heroNote: string
  accent: string
  stats: { value: string; label: string }[]
  overviewTitle: string
  overviewBody: string
  featuresTitle: string
  features: { title: string; body: string }[]
  approach?: {
    title: string
    subtitle: string
    items: ApproachItem[]
  }
  processTitle: string
  process: { step: string; title: string; body: string }[]
  outcomesTitle: string
  outcomes: { title: string; body: string }[]
  showcase?: {
    title: string
    subtitle: string
    items: { title: string; body: string; image: string; alt: string; client?: string }[]
  }
}

const servicePages: Record<string, ServicePageContent> = {
  'biophilic-design': {
    slug: 'biophilic-design',
    eyebrow: 'Core Service / Nature-Led Spaces',
    title: 'Biophilic Design',
    summary:
      'End-to-end design that places nature at the heart of every decision from material selection and plant placement to lighting, texture, and air flow.',
    heroImage:
      'https://images.unsplash.com/photo-1761971975065-8e1fcf101303?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Nature-integrated interior space with layered planting and natural materials',
    heroNote:
      'We design spaces that are measurably better for the people who use them.',
    accent: '#737F3C',
    stats: [
      { value: '01', label: 'materials' },
      { value: '02', label: 'planting' },
      { value: '03', label: 'air + light' },
    ],
    overviewTitle: 'What we focus on',
    overviewBody:
      'Biophilic Design aligns spatial planning, materiality, planting, and sensory quality so built environments feel alive and support daily wellbeing.',
    featuresTitle: 'Scope of support',
    features: [
      { title: 'Material and texture strategy', body: 'We select finishes and tactile layers that support a nature-connected atmosphere.' },
      { title: 'Plant placement logic', body: 'Plant systems are positioned for both ecological value and spatial experience.' },
      { title: 'Airflow and light integration', body: 'We tune air and lighting relationships to support comfort and performance.' },
    ],
    processTitle: 'How the work unfolds',
    process: [
      { step: '01', title: 'Discovery', body: 'We map goals, users, and environmental conditions.' },
      { step: '02', title: 'Design development', body: 'Nature-led concepts are translated into actionable layouts and specifications.' },
      { step: '03', title: 'Implementation support', body: 'We guide delivery and refinements to protect design intent.' },
    ],
    outcomesTitle: 'Expected outcomes',
    outcomes: [
      { title: 'Healthier daily experience', body: 'Users feel better supported by the physical environment.' },
      { title: 'Stronger spatial identity', body: 'Spaces communicate a clear, nature-positive brand and atmosphere.' },
      { title: 'Measurable quality gains', body: 'Environmental and experiential performance improves with intent.' },
    ],
  },
  'landscape-rooftop-greening-design': {
    slug: 'landscape-rooftop-greening-design',
    eyebrow: 'Exterior Systems / Urban Ecology',
    title: 'Landscape & Rooftop Greening Design',
    summary:
      'Transforming underused rooftops and exterior spaces into productive green environments.',
    heroImage:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Rooftop and landscape greenery in an urban setting',
    heroNote:
      'Our landscape designs combine aesthetic vision with ecological function, supporting native species while creating spaces people love.',
    accent: '#5F8F74',
    stats: [
      { value: '01', label: 'rooftop use' },
      { value: '02', label: 'native species' },
      { value: '03', label: 'ecological function' },
    ],
    overviewTitle: 'What we focus on',
    overviewBody:
      'We turn roofs and exterior zones into high-value green systems that support biodiversity, climate resilience, and better place quality.',
    featuresTitle: 'Scope of support',
    features: [
      { title: 'Rooftop transformation planning', body: 'We convert underused roof areas into productive living environments.' },
      { title: 'Ecological planting strategy', body: 'Plant palettes are selected for native support and long-term performance.' },
      { title: 'Experience-driven landscape design', body: 'Spaces are built to be both ecologically useful and socially welcoming.' },
    ],
    approach: {
      title: 'Our methodology',
      subtitle: 'Every landscape begins with understanding the living systems of the site.',
      items: [
        {
          title: 'We are rooted in science',
          body: 'At Mulin, every project begins with a deep listening to the land. Before we design, we observe, analyze, and understand the living system of a site: its sun path, prevailing winds, microclimates, water flow, soil, and biodiversity. This diagram represents just one layer of that process, mapping the sun\'s journey and wind patterns, helping us to create spaces that are resilient, regenerative, and comfortable for both people and ecosystems.',
          image: '/brand/sun-wind-diagram.png',
          alt: 'Sun and wind-path diagram reading of a site',
          caption: 'Sun and Wind-path diagram reading of a site',
        },
        {
          title: 'We prioritise sustainability',
          body: 'At Mulin, our landscapes are built to last, without compromising nature. We prioritise sustainable materials and systems that work with the environment to create beautiful, functional, and regenerative spaces. These heavy-duty turf pavers represent our commitment to permeable solutions that allow rainwater to return to the earth, reducing runoff and supporting healthy soils, durability and low maintenance, and green integration, blending hardscapes with living systems.',
          image: '/brand/water-efficient-pavers.jpg',
          alt: 'Layers of water efficient pavers',
          caption: 'Layers of water efficient pavers',
        },
        {
          title: 'Biodiversity oriented design',
          body: 'At Mulin, we believe that every landscape should support life, for people, plants, animals, and the invisible networks that sustain them. Our biodiversity-oriented design approach weaves native plants, layered habitats, and ecological processes into every project, creating spaces that are alive, resilient, and ever-changing. Through thoughtful planting and design, we restore native ecosystems and attract pollinators, birds, and beneficial insects.',
          image: '/brand/sparrow-birdbath.jpg',
          alt: 'Sparrow on a bird bath',
          caption: 'Sparrow on a bird bath',
        },
      ],
    },
    processTitle: 'How the work unfolds',
    process: [
      { step: '01', title: 'Site assessment', body: 'We review structural, climatic, and ecological opportunities.' },
      { step: '02', title: 'Design integration', body: 'Landscape vision and ecological requirements are combined into one scheme.' },
      { step: '03', title: 'Installation roadmap', body: 'Phased implementation is defined for practical delivery and care.' },
    ],
    outcomesTitle: 'Expected outcomes',
    outcomes: [
      { title: 'Higher biodiversity value', body: 'Urban spaces begin supporting species that were previously displaced.' },
      { title: 'Better social use', body: 'People gain usable, restorative green areas in dense environments.' },
      { title: 'Long-term ecological performance', body: 'Design decisions support sustained growth and resilience.' },
    ],
    showcase: {
      title: 'Our work',
      subtitle: 'Already delivered projects',
      items: [
        {
          title: 'Leapfrog Institute',
          body: 'A landscape and rooftop greening design that transformed underused areas into thriving green environments, supporting both people and biodiversity.',
          image: '/Design work for leapfrog.jpg',
          alt: 'Landscape design work for Leapfrog Institute by Mulin Venture',
          client: 'Leapfrog Institute',
        },
      ],
    },
  },
  'green-building-rating-system': {
    slug: 'green-building-rating-system',
    eyebrow: 'Assessment / Advisory',
    title: 'Green Building Rating System',
    summary:
      'A structured assessment and advisory service that measures the environmental performance of interior and exterior spaces.',
    heroImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Modern sustainable building facade',
    heroNote:
      'We help clients understand their carbon footprint, biodiversity impact, and nature-based solution potential and how to improve each one.',
    accent: '#FFBE71',
    stats: [
      { value: '01', label: 'carbon footprint' },
      { value: '02', label: 'biodiversity impact' },
      { value: '03', label: 'improvement roadmap' },
    ],
    overviewTitle: 'What we focus on',
    overviewBody:
      'Our rating system makes environmental performance visible, comparable, and actionable so clients can make informed design and operations decisions.',
    featuresTitle: 'Scope of support',
    features: [
      { title: 'Performance diagnostics', body: 'We assess existing conditions across carbon, biodiversity, and nature-based indicators.' },
      { title: 'Scored evaluation framework', body: 'A consistent structure helps teams benchmark and track progress over time.' },
      { title: 'Action-oriented recommendations', body: 'Clients receive clear steps to improve outcomes in each impact area.' },
    ],
    approach: {
      title: 'Our methodology',
      subtitle: 'Sustainable building starts with understanding the full impact of every material and system.',
      items: [
        {
          title: 'Lifecycle Assessment',
          body: 'At Mulin, we believe that what we build today should not become tomorrow\'s burden. That\'s why we consider the entire lifecycle of materials and systems we introduce into a site, from extraction and manufacturing to use, maintenance, and eventual return to the earth. Our Lifecycle Assessment (LCA) approach helps us choose low-impact, durable materials that minimize carbon footprint and resource use.',
          image: '/brand/lifecycle-assessment.jpg',
          alt: 'Stages of sustainable lifecycle of materials',
          caption: 'Stages of sustainable lifecycle of materials',
        },
        {
          title: 'Use of local crafts',
          body: 'At Mulin, we believe that the materials we choose are not just functional, they tell stories of place, people, and tradition. By working with locally crafted materials like hollow clay blocks, we support regional artisanship, reduce environmental impact, and create buildings that breathe with the climate. Our approach to local crafts allows us to use natural, breathable materials that regulate heat and moisture, reducing the need for artificial systems.',
          image: '/brand/hollow-clay-block.png',
          alt: 'Hollow clay block',
          caption: 'Hollow clay block',
        },
        {
          title: 'Reduce energy consumption',
          body: 'At Mulin, we believe that energy efficiency starts with design, not just technology. By choosing materials that work with the climate, like Low-E (low-emissivity) coated windows, we reduce the need for artificial heating and cooling, creating spaces that are naturally comfortable and sustainable. Our approach focuses on passive design solutions that optimize light, air, and heat, reducing dependency on mechanical systems.',
          image: '/brand/low-e-coating.png',
          alt: 'Low E Coating and Photochromic Coating on Double Glazed Window',
          caption: 'Low E Coating and Photochromic Coating on Double Glazed Window',
        },
      ],
    },
    processTitle: 'How the work unfolds',
    process: [
      { step: '01', title: 'Data collection', body: 'We gather key environmental and spatial inputs from the project.' },
      { step: '02', title: 'Assessment and scoring', body: 'Performance is evaluated against the rating framework.' },
      { step: '03', title: 'Advisory handoff', body: 'We deliver a practical pathway for targeted improvements.' },
    ],
    outcomesTitle: 'Expected outcomes',
    outcomes: [
      { title: 'Clear environmental visibility', body: 'Clients understand where performance is strong and where it must improve.' },
      { title: 'Better decision quality', body: 'Investment and design choices are guided by measurable evidence.' },
      { title: 'Accountable progress', body: 'Impact improvements can be tracked and communicated confidently.' },
    ],
  },
  'plant-art-workshops': {
    slug: 'plant-art-workshops',
    eyebrow: 'Community Learning / Hands-On',
    title: 'Plant Art Workshops',
    summary:
      'Make your own living plant art in a guided, hands-on session. No experience is needed, and every participant takes their creation home.',
    heroImage: '/corporate-workshop-group.jpg',
    heroAlt: 'Workshop participants holding their finished plant art around a table in Lalitpur',
    heroNote:
      'Every Saturday at Hotel Harmony Bistro, Jhamsikhel, Lalitpur. Schools, teams and groups are welcome.',
    accent: '#8C9A4B',
    stats: [
      { value: 'Saturday', label: 'every week' },
      { value: '3 hours', label: 'guided session' },
      { value: 'NPR 1,500', label: 'per person' },
    ],
    overviewTitle: 'The workshop',
    overviewBody:
      'Sit around the table, work with your hands and learn by making. Your plant, moss, soil, string, tools, guidance and printed care sheet are included.',
    featuresTitle: 'Your session',
    features: [
      { title: 'Guided plant art creation', body: 'Make your own living plant art with calm, step-by-step support from start to finish.' },
      { title: 'Learn while you make', body: 'Hear how plants support wellbeing and why nature belongs in the spaces where we live and work.' },
      { title: 'Local knowledge, shared together', body: 'Connect with indigenous plant knowledge and culturally grounded practice in a relaxed group setting.' },
    ],
    processTitle: 'From arrival to take-home',
    process: [
      { step: '01', title: 'Arrive and settle in', body: 'Meet the group, see the materials and choose your plant. No experience is needed.' },
      { step: '02', title: 'Make your plant art', body: 'Shape, wrap and finish your piece with guidance at every step.' },
      { step: '03', title: 'Take it home', body: 'Leave with your creation and a printed care sheet so it keeps growing with you.' },
    ],
    outcomesTitle: 'What you take home',
    outcomes: [
      { title: 'A living piece you made', body: 'Your finished plant art goes home with you, ready for a desk, shelf or window.' },
      { title: 'Confidence to care for it', body: 'Simple care guidance helps you water, place and look after your plant.' },
      { title: 'A calmer shared memory', body: 'A screen-free session spent making something together, at an easy pace.' },
    ],
    showcase: {
      title: 'Glimpse of the workshop',
      subtitle: 'Moments from our sessions',
      items: [
        {
          title: 'Participants at work',
          body: 'Hands-on creation during the workshop, where participants shape their own plant art pieces.',
          image: '/Participant of our Worshop.jpg',
          alt: 'Participant shaping plant art during workshop',
        },
        {
          title: 'Group session',
          body: 'A shared learning experience bringing people together around nature-connected making.',
          image: '/Group.JPG',
          alt: 'Group of participants in a plant art workshop session',
        },
        {
          title: 'Nurture through nature',
          body: 'A deeper connection with living systems, fostering care and awareness through direct engagement.',
          image: '/Nurture through nature.jpg',
          alt: 'Nurturing plants and connecting with nature during workshop',
        },
      ],
    },
  },
  'garden-maintenance': {
    slug: 'garden-maintenance',
    eyebrow: 'Stewardship / Ongoing Care',
    title: 'Garden Maintenance',
    summary:
      'Ongoing care and maintenance for living walls, rooftop gardens, and planted interiors.',
    heroImage:
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Gardener maintaining healthy planted systems',
    heroNote:
      'We ensure every green space we create continues to thrive, keeping ecosystems healthy and clients confident.',
    accent: '#5F6F68',
    stats: [
      { value: '01', label: 'health monitoring' },
      { value: '02', label: 'preventive care' },
      { value: '03', label: 'system longevity' },
    ],
    overviewTitle: 'What we focus on',
    overviewBody:
      'Maintenance is treated as ecological stewardship, protecting plant health, visual quality, and long-term performance across all installed systems.',
    featuresTitle: 'Scope of support',
    features: [
      { title: 'Routine ecosystem care', body: 'Scheduled care protects plant vitality and system stability.' },
      { title: 'Issue prevention and correction', body: 'Early diagnosis and targeted interventions reduce long-term risk.' },
      { title: 'Client confidence support', body: 'Clear communication and reporting keep care outcomes transparent.' },
    ],
    processTitle: 'How the work unfolds',
    process: [
      { step: '01', title: 'Baseline check', body: 'We assess current health status and care needs across the site.' },
      { step: '02', title: 'Care execution', body: 'Maintenance tasks are delivered on a structured rhythm.' },
      { step: '03', title: 'Performance follow-up', body: 'We track outcomes and adjust plans as conditions change.' },
    ],
    outcomesTitle: 'Expected outcomes',
    outcomes: [
      { title: 'Thriving green systems', body: 'Installed spaces remain healthy, attractive, and resilient.' },
      { title: 'Reduced replacement waste', body: 'Preventive care lowers avoidable loss and rework.' },
      { title: 'Reliable long-term value', body: 'Clients retain confidence that investments continue to perform.' },
    ],
  },
}

const slugAliases: Record<string, string> = {
  'leed-certification': 'green-building-rating-system',
  'well-certification': 'green-building-rating-system',
  'sustainable-building-design': 'biophilic-design',
  'air-quality': 'biophilic-design',
  'water-safety': 'landscape-rooftop-greening-design',
  'light-optimization': 'biophilic-design',
  'soil-health': 'garden-maintenance',
  'noise-mapping': 'green-building-rating-system',
}

export function getServicePageContent(slug: string) {
  const resolved = slugAliases[slug] ?? slug
  return servicePages[resolved]
}

const serviceHubImages: Record<string, string> = {
  'biophilic-design': '/livingmosswall.jpg',
  'landscape-rooftop-greening-design': '/roof.jpg',
  'green-building-rating-system': '/brand/lifecycle-assessment.jpg',
  'plant-art-workshops': '/plantartworkshop.jpg',
  'garden-maintenance': '/wall.jpg',
}

export const serviceHubItems = Object.values(servicePages).map((page, index) => ({
  id: page.slug,
  href: `/services/${page.slug}`,
  order: String(index + 1).padStart(2, '0'),
  eyebrow: page.eyebrow,
  title: page.title,
  summary: page.summary,
  accent: page.accent,
  image: serviceHubImages[page.slug],
}))
