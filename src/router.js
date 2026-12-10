import { createRouter, createWebHistory } from 'vue-router'
import AboutPage from './views/AboutPage.vue'
import HomePage from './views/HomePage.vue'
import PortfolioPage from './views/PortfolioPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
      meta: {
        title: 'Jesse Wolfe-Emery | Software Development Portfolio',
        description: 'Aspiring software developer focused on useful, reliable applications.',
      },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutPage,
      meta: {
        title: 'About Jesse Wolfe-Emery',
        description: 'Learn about Jesse Wolfe-Emery’s background, skills, and goals.',
      },
    },
    {
      path: '/portfolio',
      name: 'portfolio',
      component: PortfolioPage,
      meta: {
        title: 'Jesse Wolfe-Emery | Portfolio',
        description: 'Explore Jesse Wolfe-Emery’s public software projects on GitHub.',
      },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Jesse Wolfe-Emery'

  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.setAttribute('content', to.meta.description || '')
  }
})

export default router
