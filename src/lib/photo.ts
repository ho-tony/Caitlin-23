/**
 * Resolves the letter photo if one has been dropped into src/content.
 * Any of photo.jpg / .jpeg / .png / .webp works. When nothing is there the
 * card falls back to a drawn placeholder rather than failing the build.
 */
const matches = import.meta.glob('../content/photo.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export const photoUrl: string | undefined = Object.values(matches)[0]

// Warm the cache at boot so the card scene doesn't pop in half-rendered when
// she gets there. The URL is content-hashed at build time, so this can't be a
// static <link rel="preload"> in index.html.
if (photoUrl && typeof document !== 'undefined') {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.href = photoUrl
  document.head.appendChild(link)
}
