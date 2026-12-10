export const githubUsername = 'Praetorian0420'

export async function fetchPublicRepositories() {
  const response = await fetch(
    `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`,
    { headers: { Accept: 'application/vnd.github+json' } },
  )

  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}. Please try again later.`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('GitHub returned an unexpected response. Please try again later.')
  }

  return data.filter((repository) => !repository.fork)
}
