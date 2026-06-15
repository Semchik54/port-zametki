import {
  LIST_DEFAULT_HEIGHT,
  expandList,
  expandListText,
  newNoteList,
} from './domElements.js'
import { counterHeight, getContentHeight } from './listHeight.js'

const TEXT_EXPAND = 'Все заметки'
const TEXT_COLLAPSE = 'Скрыть'

let isExpanded = false

function canExpand() {
  return getContentHeight(newNoteList) > LIST_DEFAULT_HEIGHT
}

function setButtonText(text) {
  if (expandListText) {
    expandListText.textContent = text
  }
}

function expandToFullHeight() {
  if (!newNoteList || !canExpand()) return

  newNoteList.style.height = `${counterHeight(newNoteList)}px`
  isExpanded = true
  setButtonText(TEXT_COLLAPSE)
}

function collapseToDefault() {
  if (!newNoteList) return

  newNoteList.style.height = `${LIST_DEFAULT_HEIGHT}px`
  isExpanded = false
  setButtonText(TEXT_EXPAND)
}

function handleExpandClick() {
  if (isExpanded) {
    collapseToDefault()
  } else {
    expandToFullHeight()
  }
}

function watchListChanges() {
  if (!newNoteList) return

  const listObserver = new MutationObserver(() => {
    if (!isExpanded) return

    if (canExpand()) {
      newNoteList.style.height = `${counterHeight(newNoteList)}px`
    } else {
      collapseToDefault()
    }
  })

  listObserver.observe(newNoteList, {
    childList: true,
    subtree: true,
  })
}

export function initExpandList() {
  if (!expandList || !newNoteList) return

  setButtonText(TEXT_EXPAND)
  expandList.addEventListener('click', handleExpandClick)
  watchListChanges()
}

initExpandList()
