/** Resolves a file under public/ (for example 'images/profile.jpg') against the Vite base path. */
export function assetUrl(pathInsidePublicFolder: string): string {
  return `${import.meta.env.BASE_URL}${pathInsidePublicFolder.replace(/^\//, '')}`
}
