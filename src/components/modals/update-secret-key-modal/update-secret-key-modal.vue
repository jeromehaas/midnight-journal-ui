<script setup>

// IMPORTS
import Modal from '@/components/blocks/modal/modal.vue'
import TextInput from '@/components/inputs/text-input/text-input.vue'
import Button from '@/components/display/button/button.vue'
import { useSecretKeyStore } from '@/stores/secret-key.js'
import { useDiaryEntriesStore } from '@/stores/diary-entry.js'
import { storeToRefs } from 'pinia'
import { useModalStore } from '@/stores/modal.js'
import { useNotificationStore } from '@/stores/notification.js'

// SETUP STORES
const notificationStore = useNotificationStore()
const modalStore = useModalStore()
const secretKeyStore = useSecretKeyStore()
const diaryEntriesStore = useDiaryEntriesStore()

// SETUP REFS
const { secretKey } = storeToRefs(secretKeyStore.state);
const { currentModal } = storeToRefs(modalStore.state);

// HANDLER: HANDLE CANCEL
const handleCancel = () => {

  // CLOSE MODAL
  modalStore.actions.closeModal()
}

// HANDLER: HANDLE KEY UPDATE
const handleKeyUpdate = (value) => {

  // UPDATE SECRET KEY
  secretKeyStore.actions.updateSecretKey(value)
}

// HANDLER: HANDLE RESET
const handleReset = () => {

  // RESET SECRET KEY STORE
  secretKeyStore.actions.resetSecretKey();

  // SHOW NOTIFICATION
  notificationStore.notify('success', 'Secret key removed successfully.');

  // CLOSE MODAL
  modalStore.actions.closeModal()

};

// HANDLER: HANDLE CONFIRM
const handleConfirm = async () => {

  // GET KEYS AND RELOAD ENTRIES
  await secretKeyStore.actions.saveSecretKey();
  await secretKeyStore.actions.getMasterSecretKey();
  await diaryEntriesStore.actions.loadDiaryEntries();

  // SHOW NOTIFICATION
  notificationStore.notify('success', 'Secret key saved successfully.')

  // CLOSE MODAL
  modalStore.actions.closeModal()

};
</script>

<template>
  <Modal title="Update Secret Key" :isOpen="currentModal.id === 'secret-key'">
    <template #default>
      <TextInput
        :value="secretKey || ''"
        label="Secret Key"
        @update="handleKeyUpdate"
        type="password"
      />
    </template>

    <template #footer>
      <Button :facets="['secondary']" @click="handleCancel">
        Cancel
      </Button>
      <Button :facets="['error']" @click="handleReset">
        Reset
      </Button>
      <Button :facets="['primary']" @click="handleConfirm">
        Update
      </Button>
    </template>
  </Modal>
</template>
