const STORAGE_PREFIX = 'tcm_prep_'

export function getProgress(type) {
  const key = `${STORAGE_PREFIX}${type}`
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : {}
}

export function saveProgress(type, data) {
  const key = `${STORAGE_PREFIX}${type}`
  localStorage.setItem(key, JSON.stringify(data))
}
