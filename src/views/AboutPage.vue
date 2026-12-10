<script setup>
const plannedPages = ['Home', 'About', 'Portfolio']

const skillGroups = [
  { name: 'Web fundamentals', skills: ['HTML5', 'CSS3', 'JavaScript'] },
  { name: 'Frameworks', skills: ['Vue.js', 'Flask'] },
  { name: 'Data', skills: ['SQL', 'SQLite'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'VS Code', 'Netlify'] },
  { name: 'Programming', skills: ['Python'] },
]

const palette = [
  { name: 'Midnight', value: '#111216', className: 'ink' },
  { name: 'Violet', value: '#A78BFA', className: 'violet' },
  { name: 'Green', value: '#7BC99A', className: 'moss' },
  { name: 'Signal red', value: '#F0645A', className: 'clay' },
]
</script>

<template>
  <main>
    <section class="about-section">
      <div class="portfolio-container about-layout">
        <div class="section-label"><span>01</span> About me</div>
        <div class="about-copy">
          <h1>From hands-on work to software development.</h1>
          <p>
            I’m a software and web development student at Central Community College, bringing a
            hands-on background into building useful, reliable software.
          </p>
        </div>
      </div>
      <div class="portfolio-container about-timeline" aria-label="My path into software development">
        <article class="about-milestone">
          <span>Before returning to school</span>
          <h2>Construction &amp; manufacturing</h2>
          <p>
            Several years of practical work helped me build problem-solving skills, attention to
            detail, and a dependable work ethic.
          </p>
        </article>
        <article class="about-milestone">
          <span>2025 — present</span>
          <h2>Studying software development</h2>
          <p>
            Coursework at CCC and independent projects are helping me grow my skills in programming
            and web development.
          </p>
        </article>
      </div>
    </section>

    <section class="about-skills-section portfolio-container">
      <div class="section-label"><span>02</span> Technical skills</div>
      <div class="about-skills-content">
        <div>
          <h2>Skills I’m developing.</h2>
          <p>
            I’m building practical experience through coursework and personal projects, and
            continuing to strengthen my understanding of software design and development.
          </p>
        </div>
        <div class="about-skill-groups">
          <section v-for="group in skillGroups" :key="group.name" class="about-skill-group">
            <h3>{{ group.name }}</h3>
            <ul class="about-skill-list" :aria-label="group.name">
              <li v-for="skill in group.skills" :key="skill">{{ skill }}</li>
            </ul>
          </section>
        </div>
      </div>
    </section>

    <section class="goals-section portfolio-container">
      <div class="section-label"><span>03</span> Looking ahead</div>
      <div class="goals-heading">
        <div>
          <h2>Growing into a professional developer.</h2>
          <p>
            I want to grow into a professional developer by strengthening my software fundamentals,
            exploring interactive systems, and building useful applications that solve real
            problems.
          </p>
          <RouterLink class="about-project-link" to="/portfolio">
            See my current projects <span aria-hidden="true">↗</span>
          </RouterLink>
        </div>
        <span class="goals-mark" aria-hidden="true">✳</span>
      </div>
      <div class="goals-grid">
        <article class="goal-card">
          <span class="goal-number">01 / STRENGTHEN</span>
          <h3>Build strong fundamentals</h3>
          <p>Practice programming, web development, and software engineering through coursework and projects.</p>
        </article>
        <article class="goal-card">
          <span class="goal-number">02 / EXPLORE</span>
          <h3>Understand complex systems</h3>
          <p>Learn how applications are designed and how interactive experiences are built.</p>
        </article>
        <article class="goal-card">
          <span class="goal-number">03 / CREATE</span>
          <h3>Make useful software</h3>
          <p>Turn new ideas into practical projects that solve real problems and help people.</p>
        </article>
      </div>
    </section>

    <section class="about-interests-section">
      <div class="portfolio-container about-interests-layout">
        <div class="section-label"><span>04</span> Areas I enjoy exploring</div>
        <div>
          <h2>Curiosity beyond the coursework.</h2>
          <ul class="about-interest-list">
            <li>Game design and interactive programming</li>
            <li>How complex software systems are built</li>
            <li>Exploring new development tools and workflows</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="site-plan-section">
      <div class="portfolio-container">
        <div class="section-label"><span>05</span> Portfolio design notes</div>
        <div class="site-plan-heading">
          <h2>The thinking behind this site.</h2>
          <p>
            A quick look at the structure and visual choices that guide this portfolio.
          </p>
        </div>
        <div class="blueprint-grid portfolio-blueprint">
          <article class="blueprint-card sitemap-card">
            <div class="card-topline">
              <span>Conceptual site map</span>
              <span class="card-index">A</span>
            </div>
            <div class="sitemap">
              <div class="map-node map-home">Home <span>current page</span></div>
              <div class="map-branches" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="map-children">
                <div v-for="page in plannedPages.slice(1)" :key="page" class="map-node">
                  {{ page }}
                </div>
              </div>
            </div>
            <p class="card-footnote">The three main pages that make up this portfolio.</p>
          </article>

          <article class="blueprint-card layout-card">
            <div class="card-topline">
              <span>Home page layout</span>
              <span class="card-index">B</span>
            </div>
            <div
              class="layout-sketch"
              aria-label="Wireframe showing navigation, introduction with portrait, and footer"
            >
              <div class="sketch-nav"><i></i><i></i><i></i></div>
              <div class="sketch-hero">
                <div class="sketch-lines"><i></i><i></i><i></i><b></b></div>
                <div class="sketch-photo"></div>
              </div>
              <div class="sketch-cards"><i></i><i></i><i></i></div>
              <div class="sketch-footer"></div>
            </div>
            <p class="card-footnote">Navigation → introduction → about → footer.</p>
          </article>

          <article class="blueprint-card palette-card">
            <div class="card-topline">
              <span>Color palette</span>
              <span class="card-index">C</span>
            </div>
            <div class="swatches">
              <div v-for="color in palette" :key="color.name" class="swatch">
                <span class="swatch-color" :class="color.className"></span>
                <span class="swatch-label"
                  >{{ color.name }}<small>{{ color.value }}</small></span
                >
              </div>
            </div>
            <p class="card-footnote">
              A midnight base with purposeful violet, green, and red accents.
            </p>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-section {
  padding-bottom: 48px;
}

.about-timeline {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 36px;
}

.about-milestone {
  padding: 20px 22px;
  border: 1px solid var(--border);
  background: var(--surface);
}

.about-milestone > span {
  color: var(--moss);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.about-milestone h2 {
  margin: 12px 0 7px;
  font-family: var(--serif);
  font-size: 21px;
  font-weight: 400;
  letter-spacing: -0.025em;
}

.about-milestone p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.75;
}

.about-project-link {
  display: inline-flex;
  gap: 7px;
  margin-top: 15px;
  color: var(--ink);
  font-size: 11px;
  font-weight: 700;
}

.about-project-link span {
  color: var(--clay);
}

.about-skills-section {
  display: grid;
  grid-template-columns: 0.58fr 1.42fr;
  gap: 62px;
  padding-block: 48px 78px;
  border-top: 1px solid var(--border);
}

.about-skills-content {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  align-items: start;
  gap: 32px;
}

.about-skills-content h2,
.about-interests-layout h2 {
  margin: 0 0 14px;
  font-family: var(--serif);
  font-size: clamp(30px, 3.4vw, 40px);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.about-skills-content p {
  margin: 0 0 11px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.85;
}

.about-skill-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}

.about-skill-group h3 {
  margin: 0 0 8px;
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.about-skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-skill-list li {
  padding: 7px 9px;
  border: 1px solid var(--border);
  background: var(--surface-raised);
  color: var(--ink);
  font-size: 11px;
  font-weight: 600;
}

.goals-heading p + p {
  margin-top: 9px;
}

.about-interests-section {
  padding-block: 65px 72px;
  background: var(--surface);
}

.about-interests-layout {
  display: grid;
  grid-template-columns: 0.58fr 1.42fr;
  gap: 62px;
}

.about-interest-list {
  display: grid;
  grid-template-columns: 1fr;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-interest-list li {
  padding: 13px 0;
  border-bottom: 1px solid var(--border);
  color: var(--muted);
  font-size: 11px;
  line-height: 1.6;
}

@media (max-width: 850px) {
  .about-skills-section,
  .about-interests-layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .about-skills-content {
    grid-template-columns: 1fr 1fr;
    gap: 22px;
  }
}

@media (max-width: 600px) {
  .about-timeline {
    grid-template-columns: 1fr;
    margin-top: 25px;
  }

  .about-skills-section {
    padding-block: 38px 55px;
  }

  .about-skills-content {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .about-skill-groups {
    grid-template-columns: 1fr 1fr;
  }

  .about-interest-list {
    grid-template-columns: 1fr;
  }
}
</style>
