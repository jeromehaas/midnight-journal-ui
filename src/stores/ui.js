// IMPORTS
import { ref } from 'vue'
import { defineStore } from 'pinia'

// STORE: UI STORE
export const useUiStore = defineStore('ui', () => {

  // SETUP REFS
  const sidebarState = ref(sessionStorage.getItem('sidebar-state') ?? 'open')
  const viewMode = ref(sessionStorage.getItem('view-mode') ?? 'preview')
  const themeMode = ref(sessionStorage.getItem('theme-mode') ?? 'light')

  // ACTION: TOGGLE SIDEBAR
  const toggleSidebar = () => {

    // TOGGLE VALUE
    sidebarState.value = sidebarState.value === 'open' ? 'closed' : 'open'

    // STORE VALUE IN SESSION STORAGE
    sessionStorage.setItem('sidebar-state', sidebarState.value)

  };

  // ACTION: TOGGLE VIEW MODE
  const toggleViewMode = () => {

    // UPDATE VALUE
    viewMode.value = viewMode.value === 'editor' ? 'preview' : 'editor'

    // STORE VALUE IN SESSION STORAGE
    sessionStorage.setItem('view-mode', viewMode.value)

  };

  // ACTION: TOGGLE THEME MODE
  const toggleThemeMode = () => {

    // TOGGLE VALUE
    themeMode.value = themeMode.value === 'dark' ? 'light' : 'dark'

    // STORE VALUE IN SESSION STORAGE
    sessionStorage.setItem('theme-mode', themeMode.value)
  };

  // RETURN
  return {
    state: {
      themeMode,
      viewMode,
      sidebarState
    },
    actions: {
      toggleSidebar,
      toggleViewMode,
      toggleThemeMode
    }
  };

});
