import {
  archiveNotesBtn,
  archiveWrapper,
  newNoteBtn,
  newNoteWrapper,
} from './domElements.js'
import { bindNoteItemListeners, unbindNoteItemListeners } from './noteActions.js'

function toggleList(wrapperActive, wrapperInactive, activeButton, inactiveButton) {
  const activeModifier = /--active/

  if (!activeModifier.test(wrapperActive.className)) return

  const activeWrapperClass = `${activeButton.getAttribute('aria-controls')}--active`
  const inactiveWrapperClass = `${inactiveButton.getAttribute('aria-controls')}--active`

  wrapperActive.classList.remove(activeWrapperClass)
  wrapperInactive.classList.add(inactiveWrapperClass)

  activeButton.classList.remove('note-nav__button--active')
  inactiveButton.classList.add('note-nav__button--active')
}

function initToggleList() {
  if (!newNoteWrapper || !archiveWrapper || !newNoteBtn || !archiveNotesBtn) return

  newNoteBtn.addEventListener('click', () => {
    if (newNoteWrapper.classList.contains('main__new-note-wraper--active')) return

    toggleList(archiveWrapper, newNoteWrapper, archiveNotesBtn, newNoteBtn)
    bindNoteItemListeners()
  })

  archiveNotesBtn.addEventListener('click', () => {
    if (archiveWrapper.classList.contains('main__archive-wraper--active')) return

    toggleList(newNoteWrapper, archiveWrapper, newNoteBtn, archiveNotesBtn)
    unbindNoteItemListeners()
  })
}

initToggleList()
