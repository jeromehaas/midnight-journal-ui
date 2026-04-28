// IMPORTS
import { ref } from 'vue'
import { defineStore } from 'pinia'

// FUNCTION: USE MODAL
export const useModalStore = defineStore('modal', () => {

  // SETUP REFS
  const currentModal = ref({
    id: null,
    isOpen: false
  });

  // ACTION: OPEN MODAL
  const openModal = (id) => {
    currentModal.value.id = id;
    currentModal.value.isOpen = true;
  }

  // ACTION: CLOSE MODAL
  const closeModal = () => {
    currentModal.value.id = null;
    currentModal.value.isOpen = false;
  }

  // RETURN
  return {
    state: {
      currentModal,
    },
    actions: {
      openModal,
      closeModal,
    },
  };

});
