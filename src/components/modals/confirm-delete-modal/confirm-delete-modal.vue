<script setup>

// IMPORTS
import Modal from '@/components/blocks/modal/modal.vue'
import Button from '@/components/display/button/button.vue'
import { useDiaryEntriesStore } from '@/stores/diary-entry.js'
import { storeToRefs } from 'pinia'
import { useModalStore } from '@/stores/modal.js'
import { useNotificationStore } from '@/stores/notification.js'

// SETUP STORES
const notificationStore = useNotificationStore()
const modalStore = useModalStore()
const diaryEntryStore = useDiaryEntriesStore()

// SETUP REFS
const { currentModal } = storeToRefs(modalStore.state);

// HANDLER: HANDLE CANCEL
const handleCancel = () => {
  modalStore.actions.closeModal()
}

// HANDLER: HANDLE CONFIRM
const handleConfirm = async () => {

  // GET UPDATED PROPERTIES
  const { id } = diaryEntryStore.state.entry;

  // DISPATCH ACTION TO DELETE ENTRY
  await diaryEntryStore.actions.removeDiaryEntry({
    data: {
      id: id
    }
  });

  // SHOW MESSAGE AND CLOSE MODAL
  notificationStore.notify('success', 'Diary entry was deleted successfully.');

  // CLOSE MODAL
  modalStore.actions.closeModal()
}
</script>

<template>
  <Modal class="confirm-delete-modal" title="Update Secret Key" :isOpen="currentModal.id === 'confirm-delete'">
    <template #default>
     <p class="confirm-delete-modal__text">Are you sure that you want to permanently delete the diary entry?</p>
    </template>
    <template #footer>
      <Button :facets="['secondary']" @click="handleCancel">
        Cancel
      </Button>
      <Button :facets="['primary']" @click="handleConfirm">
        Yes
      </Button>
    </template>
  </Modal>
</template>
