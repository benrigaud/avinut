// Prefixes a root-absolute path (e.g. "/images/logo.png") with Vite's BASE_URL
// so assets resolve correctly when the app is served from a subpath,
// like on GitHub Pages (https://<user>.github.io/avinut/).
export function asset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
