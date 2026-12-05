import ClassicDesign from '../designs/ClassicDesign.vue'
import MinimalDesign from '../designs/MinimalDesign.vue'
import DarkDesign from '../designs/DarkDesign.vue'

export const designs = [
  {
    id: 'classic',
    name: 'Classic',
    logo: '/logos/classic.svg',
    component: ClassicDesign,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    logo: '/logos/minimal.svg',
    component: MinimalDesign,
  },
  {
    id: 'dark',
    name: 'Dark',
    logo: '/logos/dark.svg',
    component: DarkDesign,
  },
]
