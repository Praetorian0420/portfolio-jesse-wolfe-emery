<script setup>
defineProps({
  repository: {
    type: Object,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
})

function formatUpdatedDate(date) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(date))
}
</script>

<template>
  <article class="repository-card" :class="{ 'repository-card-featured': featured }">
    <div class="repository-card-heading">
      <span class="repository-mark">Project</span>
      <span v-if="repository.language" class="repository-language">
        {{ repository.language }}
      </span>
    </div>
    <h2>
      <a :href="repository.html_url" target="_blank" rel="noopener noreferrer">
        {{ repository.name }} <span aria-hidden="true">↗</span>
      </a>
    </h2>
    <p class="repository-description">
      {{
        repository.description ||
        'No description provided yet. Visit the repository to explore its code and details.'
      }}
    </p>
    <div class="repository-details">
      <span aria-label="Repository stars">★ {{ repository.stargazers_count }}</span>
      <span>Updated {{ formatUpdatedDate(repository.updated_at) }}</span>
    </div>
  </article>
</template>
