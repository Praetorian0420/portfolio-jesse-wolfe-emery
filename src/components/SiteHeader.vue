<template>
  <header class="portfolio-header">
    <RouterLink class="portfolio-wordmark" to="/" aria-label="Jesse Wolfe-Emery home">
      <span class="portfolio-monogram">JW</span>
      <span>Jesse Wolfe-Emery</span>
    </RouterLink>
    <nav class="portfolio-nav" aria-label="Main navigation">
      <RouterLink to="/" exact-active-class="is-active">Home</RouterLink>
      <RouterLink to="/about" active-class="is-active">About</RouterLink>
      <RouterLink to="/portfolio" active-class="is-active">Portfolio</RouterLink>
    </nav>
  </header>
</template>
