import { LIST_DEFAULT_HEIGHT } from './domElements.js'

export function getContentHeight(list) {
  if (!list) return LIST_DEFAULT_HEIGHT

  const items = list.querySelectorAll('.main__list-item')
  const listStyles = getComputedStyle(list)
  const gap = parseFloat(listStyles.gap) || 0
  const paddingTop = parseFloat(listStyles.paddingTop) || 0
  const paddingBottom = parseFloat(listStyles.paddingBottom) || 0

  let itemsHeight = 0

  items.forEach((item, index) => {
    itemsHeight += item.offsetHeight

    if (index > 0) {
      itemsHeight += gap
    }
  })

  return itemsHeight + paddingTop + paddingBottom
}

export function counterHeight(list) {
  return Math.max(LIST_DEFAULT_HEIGHT, getContentHeight(list))
}

export function adjustListHeight(list) {
  if (!list) return

  list.style.height = `${counterHeight(list)}px`
}
