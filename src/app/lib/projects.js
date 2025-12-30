export const projects = [
  {
    slug: 'serene-residence',
    title: 'Serene Residence',
    category: 'Residential',
    location: 'Mumbai, India',
    year: '2024',
    area: '4,500 sq ft',
    description: 'A sanctuary of calm in the heart of the city, where natural materials and considered design create spaces for quiet contemplation.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    ],
  },
  {
    slug: 'minimalist-villa',
    title: 'Minimalist Villa',
    category: 'Residential',
    location: 'Goa, India',
    year: '2023',
    area: '6,200 sq ft',
    description: 'Seamless indoor-outdoor living defined by clean lines, natural stone, and an unwavering commitment to simplicity.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
    ],
  },
  {
    slug: 'urban-workspace',
    title: 'Urban Workspace',
    category: 'Commercial',
    location: 'Bangalore, India',
    year: '2024',
    area: '12,000 sq ft',
    description: 'A contemporary office environment that balances productivity with wellbeing, featuring biophilic design elements throughout.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80',
    ],
  },
  {
    slug: 'coastal-retreat',
    title: 'Coastal Retreat',
    category: 'Turnkey',
    location: 'Kerala, India',
    year: '2023',
    area: '3,800 sq ft',
    description: 'A complete turnkey transformation, from architecture to interiors, creating a timeless retreat by the sea.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
    ],
  },
  {
    slug: 'heritage-restoration',
    title: 'Heritage Restoration',
    category: 'Residential',
    location: 'Jaipur, India',
    year: '2022',
    area: '8,500 sq ft',
    description: 'Breathing new life into a historic haveli, preserving its soul while introducing contemporary comforts.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80',
    ],
  },
  {
    slug: 'boutique-hotel',
    title: 'Boutique Hotel',
    category: 'Commercial',
    location: 'Udaipur, India',
    year: '2023',
    area: '15,000 sq ft',
    description: 'An intimate hospitality experience where every detail has been carefully curated to create lasting memories.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
    ],
  },
]

export const services = [
  {
    number: '01',
    title: 'Residential Design',
    description: 'From urban apartments to country estates, we create homes that reflect your lifestyle and aspirations. Our approach combines timeless elegance with modern functionality.',
  },
  {
    number: '02',
    title: 'Commercial Spaces',
    description: 'Offices, retail environments, and hospitality projects designed to inspire. We understand how space influences behavior and create environments that work.',
  },
  {
    number: '03',
    title: 'Turnkey Solutions',
    description: 'Complete project management from concept to completion. We handle every detail—architecture, interiors, furniture, and art—delivering a seamless experience.',
  },
  {
    number: '04',
    title: 'Consultation',
    description: 'Expert guidance on space planning, material selection, and design direction. Perfect for those seeking professional insight on specific aspects of their project.',
  },
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getProjectsByCategory(category) {
  if (!category || category === 'all') return projects
  return projects.filter(
    (project) => project.category.toLowerCase() === category.toLowerCase()
  )
}