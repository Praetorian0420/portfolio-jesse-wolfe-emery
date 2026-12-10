<script setup>
import { onMounted, ref } from 'vue'
import RepositoryCard from '../components/RepositoryCard.vue'
import { fetchPublicRepositories, githubUsername } from '../utils/github.js'

const featuredRepositories = ref([])
const loadingRepositories = ref(true)
const repositoryError = ref('')

async function loadFeaturedRepositories() {
  loadingRepositories.value = true
  repositoryError.value = ''

  try {
    const repositories = await fetchPublicRepositories()
    featuredRepositories.value = repositories
      .sort((first, second) => new Date(second.updated_at) - new Date(first.updated_at))
      .slice(0, 2)
  } catch (error) {
    repositoryError.value =
      error instanceof Error ? error.message : 'Unable to load GitHub repositories.'
  } finally {
    loadingRepositories.value = false
  }
}

onMounted(loadFeaturedRepositories)
</script>

<template>
  <main>
    <section class="portfolio-hero">
      <div class="portfolio-hero-inner">
        <div class="portfolio-hero-copy">
          <p class="portfolio-eyebrow"><span></span> Future software developer · Nebraska</p>
          <h1>Hi, I’m<br /><span>Jesse Wolfe-Emery.</span></h1>
          <p class="portfolio-role">Aspiring Software Developer</p>
          <p class="portfolio-lede">
            I’m building my skills to create useful, reliable software. I enjoy solving problems,
            learning how things work, and designing thoughtful experiences for the people who use
            them.
          </p>
          <div class="portfolio-actions">
            <RouterLink class="portfolio-button" to="/about"
              >Get to know me <span aria-hidden="true">↓</span></RouterLink
            >
            <RouterLink class="portfolio-secondary-link" to="/portfolio"
              >View my work <span aria-hidden="true">↗</span></RouterLink
            >
          </div>
        </div>
        <figure class="portfolio-portrait">
          <img src="/Jesse.jpg" alt="Professional portrait of Jesse Wolfe-Emery" />
          <figcaption>
            <span>Jesse Wolfe-Emery</span><span>Future software developer</span>
          </figcaption>
        </figure>
        <div class="hero-side-note" aria-hidden="true">LEARN · BUILD · GROW</div>
      </div>
    </section>

    <section class="home-next-section portfolio-container">
      <div>
        <p class="section-label"><span>01</span> A little about me</p>
        <h2>Curiosity is where good work begins.</h2>
        <p>
          I’m studying software development and working toward a career building useful, dependable
          software. I’m drawn to the mix of logic and creativity: understanding a problem, shaping a
          solution, and making sure it works well for real people.
        </p>
      </div>
      <RouterLink class="contact-back-to-top" to="/about">
        More about me <span aria-hidden="true">↗</span>
      </RouterLink>
    </section>

    <section class="home-projects-section">
      <div class="portfolio-container">
        <div class="home-projects-heading">
          <div>
            <p class="section-label"><span>02</span> A few things I’ve built</p>
            <h2>Learning by making.</h2>
          </div>
          <RouterLink class="contact-back-to-top" to="/portfolio">
            Explore all projects <span aria-hidden="true">↗</span>
          </RouterLink>
        </div>

        <p v-if="loadingRepositories" class="home-project-status" role="status">
          Loading recent projects…
        </p>
        <div v-else-if="repositoryError" class="home-project-status" role="alert">
          <p>{{ repositoryError }}</p>
          <button class="retry-button" type="button" @click="loadFeaturedRepositories">
            Try again
          </button>
          <a
            class="home-github-link"
            :href="`https://github.com/${githubUsername}`"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p v-else-if="featuredRepositories.length === 0" class="home-project-status">
          No public projects to show yet.
        </p>
        <div v-else class="repository-grid home-project-grid">
          <RepositoryCard
            v-for="repository in featuredRepositories"
            :key="repository.id"
            :repository="repository"
            featured
          />
        </div>
      </div>
    </section>
  </main>
</template>
