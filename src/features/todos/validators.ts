export function normalizeTitle(title: string) {
  return title.trim()
}

export function validateTitle(title: string) {
  if (!normalizeTitle(title)) {
    throw new Error('标题不能为空')
  }
}
