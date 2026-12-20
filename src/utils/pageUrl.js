export default function pageUrl(route) {
  const name = route.replace(/^\//, '')
  const extension = name && import.meta.env.PROD ? '.html' : ''
  return import.meta.env.BASE_URL + name + extension
}
