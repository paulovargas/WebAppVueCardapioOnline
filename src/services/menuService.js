import api from '../api'
import { mockMenus } from '../data/mockMenus'

export async function getMenusWithFallback() {
  try {
    const response = await api.get('/menus')
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data
    }
  } catch (error) {
    console.warn('Não foi possível carregar o cardápio da API. Usando produtos de demonstração.', error)
  }

  return mockMenus
}

export function getMenuImageUrl(image) {
  if (
    !image
    || /^https?:\/\//i.test(image)
    || image.startsWith('data:')
    || image.startsWith('blob:')
    || image.includes('/assets/')
  ) {
    return image
  }

  const apiOrigin = import.meta.env.VITE_API_ORIGIN || 'http://localhost:8000'
  return `${apiOrigin}${image.startsWith('/') ? '' : '/'}${image}`
}
