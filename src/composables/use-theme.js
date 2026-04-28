// IMPORTS
import { watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useUiStore } from '@/stores/ui.js'

// COMPOSABLE: USE THEME
const useTheme = () => {

  // GET STORES
  const uiStore = useUiStore();

  // GET REFS
  const { themeMode } = storeToRefs(uiStore.state);

  // FUNCTION: APPLY THEME
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };

  // WATCHER
  watch(themeMode, (newTheme) => {
    applyTheme(newTheme);
  }, { immediate: true });

};

// EXPORTS
export {
  useTheme,
};
