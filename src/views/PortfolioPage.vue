<script setup>
import { computed, onMounted, ref } from 'vue'
import RepositoryCard from '../components/RepositoryCard.vue'
import { fetchPublicRepositories, githubUsername } from '../utils/github.js'
const repositories = ref([])
const loading = ref(true)
const errorMessage = ref('')
const searchQuery = ref('')
const selectedLanguage = ref('All')
const sortOrder = ref('updated')

async function loadRepositories() {
  loading.value = true
  errorMessage.value = ''

  try {
    repositories.value = await fetchPublicRepositories()
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Unable to load GitHub repositories. Please try again later.'
  } finally {
    loading.value = false
  }
}

const availableLanguages = computed(() => {
  const languages = repositories.value
    .map((repository) => repository.language)
    .filter((language) => Boolean(language))

  return ['All', ...new Set(languages)]
})

const filteredRepositories = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const filtered = repositories.value.filter((repository) => {
    const matchesLanguage =
      selectedLanguage.value === 'All' || repository.language === selectedLanguage.value
    const searchableText = `${repository.name} ${repository.description || ''}`.toLowerCase()
    return matchesLanguage && (!query || searchableText.includes(query))
  })

  return [...filtered].sort((first, second) => {
    if (sortOrder.value === 'name') {
      return first.name.localeCompare(second.name)
    }
    return new Date(second.updated_at) - new Date(first.updated_at)
  })
})

const highlightedRepositories = computed(() => filteredRepositories.value.slice(0, 2))
const remainingRepositories = computed(() => filteredRepositories.value.slice(2))

onMounted(loadRepositories)
</script>

<template>
  <main class="portfolio-page portfolio-container">
    <section class="portfolio-page-heading">
      <p class="section-label"><span>01</span> Selected work</p>
      <div class="portfolio-page-title">
        <div>
          <h1>My GitHub repositories.</h1>
          <p>
            A selection of projects and experiments from my software development journey. Explore
            recent work or browse all of my public repositories.
          </p>
        </div>
        <a
          class="github-profile-link"
          :href="`https://github.com/${githubUsername}`"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit my GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <p v-if="loading" class="repository-status" role="status">Loading repositories…</p>

    <div v-else-if="errorMessage" class="repository-status repository-error" role="alert">
      <p>{{ errorMessage }}</p>
      <button class="retry-button" type="button" @click="loadRepositories">Try again</button>
    </div>

    <p v-else-if="repositories.length === 0" class="repository-status">
      No public repositories to show yet. Check back soon.
    </p>

    <template v-else>
      <div class="repository-controls" role="group" aria-label="Repository filters">
        <label class="repository-search">
          <span>Search projects</span>
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Name or description"
          />
        </label>
        <label>
          <span>Language</span>
          <select v-model="selectedLanguage">
            <option v-for="language in availableLanguages" :key="language" :value="language">
              {{ language }}
            </option>
          </select>
        </label>
        <label>
          <span>Sort</span>
          <select v-model="sortOrder">
            <option value="updated">Recently updated</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>

      <p class="repository-count" role="status" aria-live="polite">
        {{ filteredRepositories.length }}
        {{ filteredRepositories.length === 1 ? 'repository' : 'repositories' }} found
      </p>

      <p v-if="filteredRepositories.length === 0" class="repository-status" role="status">
        No repositories match your filters.
      </p>
      <section v-else class="repository-section" aria-labelledby="recent-projects-heading">
        <div class="repository-section-heading">
          <div>
            <p class="section-label"><span>01</span> {{ sortOrder === 'updated' ? 'Recent' : 'Filtered' }} projects</p>
            <h2 id="recent-projects-heading">
              {{ sortOrder === 'updated' ? 'Recently updated' : 'Projects to explore' }}
            </h2>
          </div>
          <p>Start with these, or browse the rest of the repository list below.</p>
        </div>
        <div class="repository-grid repository-grid-featured">
          <RepositoryCard
            v-for="repository in highlightedRepositories"
            :key="repository.id"
            :repository="repository"
            featured
          />
        </div>
      </section>

      <section
        v-if="remainingRepositories.length > 0"
        class="repository-section repository-all-section"
        aria-labelledby="all-projects-heading"
      >
        <div class="repository-section-heading repository-all-heading">
          <div>
            <p class="section-label"><span>02</span> The full collection</p>
            <h2 id="all-projects-heading">All repositories</h2>
          </div>
        </div>
        <div class="repository-grid">
        <RepositoryCard
          v-for="repository in remainingRepositories"
          :key="repository.id"
          :repository="repository"
        />
        </div>
      </section>
    </template>
  </main>
</template>
