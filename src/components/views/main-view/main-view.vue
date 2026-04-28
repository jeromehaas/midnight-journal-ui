<script setup>

// IMPORTS
import './main-view.scss'
import Header from '../../blocks/header/header.vue'
import Sidebar from '../../blocks/sidebar/sidebar.vue'
import Editor from '@/components/blocks/editor/editor.vue'
import Preview from '@/components/blocks/preview/preview.vue'
import { computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui.js'
import { useDiaryEntriesStore } from '@/stores/diary-entry.js'
import { storeToRefs } from 'pinia'
import UpdateSecretKeyModal from '@/components/modals/update-secret-key-modal/update-secret-key-modal.vue'
import ConfirmDeleteModal from '@/components/modals/confirm-delete-modal/confirm-delete-modal.vue'

// SETUP STORES
const diaryEntryStore = useDiaryEntriesStore()
const uiStore = useUiStore();

// SETUP REFS
const { sidebarState } = storeToRefs(uiStore.state);

// SETUP COMPUTED PROPERTIES
const diaryEntry = computed(() => diaryEntryStore.state.entry ?? null)
const diaryEntries = computed(() => diaryEntryStore.state.entries ?? [])

// FUNCTION: HANDLE SELECTED ENTRY
const handleSelectEntry = async (selectedDiaryEntry) => {

  // DISPATCH ACTION TO LOAD AND UPDATE ENTRY
  await diaryEntryStore.actions.loadDiaryEntry({
    data: {
      selectedDiaryEntry: selectedDiaryEntry,
    }
  })
};

// FUNCTION: HANDLE UPDATE DIARY ENTRY
const handleUpdateDiaryEntry = (updatedEntry) => {

  // UPDATE STATE OF STORE
  diaryEntryStore.state.entry = updatedEntry
};

// FUNCTION: HANDLE CREATE ENTRY
const handleCreateEntry = async () => {

  // DISPATCH ACTION TO CREATE NEW ENTRY
  await diaryEntryStore.actions.createNewDiaryEntry();
};

// FUNCTION: HANDLE SAVE DIARY ENTRY
const handleSaveDiaryEntry = async () => {

  // GET UPDATED PROPERTIES
  const { id, title, text } = diaryEntryStore.state.entry;

  // DISPATCH ACTION TO UPDATE DIARY ENTRY
  await diaryEntryStore.actions.updateDiaryEntry({
    data: {
      id: id,
      title: title,
      text: text,
    },
  });
};

// FUNCTION: HANDLE DELETE DIARY ENTRY
const handleDeleteDiaryEntry = async () => {

  // GET UPDATED PROPERTIES
  const { id } = diaryEntryStore.state.entry;

  // DISPATCH ACTION TO DELETE ENTRY
  await diaryEntryStore.actions.removeDiaryEntry({
    data: {
      id: id
    }
  });

};

// FUNCTION: HANDLE UPDATE TITLE
const handleUpdateTitle = async ({ data }) => {

  // DISPATCH ACTION TO UPDATE TITLE
  diaryEntryStore.actions.updateDiaryEntryTitle({
    data: {
      title: data.title,
    }
  });

};

// ON MOUNT
onMounted(() => {
  diaryEntryStore.actions.loadDiaryEntries()
})
</script>

<template>
  <div class="main-view">
    <UpdateSecretKeyModal/>
    <ConfirmDeleteModal/>
    <Header class="main-view__header"
      :diary-entry="diaryEntry"
      @save:entry="handleSaveDiaryEntry"
      @update:entry="handleUpdateTitle"
      @delete:entry="handleDeleteDiaryEntry"/>
    <Sidebar class="main-view__sidebar"
      v-if="sidebarState === 'open'"
      :diary-entries="diaryEntries"
      :diary-entry="diaryEntry"
      @select-entry="handleSelectEntry"
      @create-entry="handleCreateEntry"/>
    <Editor class="main-view__editor"
        v-if="diaryEntry && uiStore.state.viewMode === 'editor'"
        :key="diaryEntry.id"
        :diary-entry="diaryEntry"
        @save:entry="handleSaveDiaryEntry"
        @update:diary-entry="handleUpdateDiaryEntry"/>
    <Preview class="main-view__preview"
        :diary-entry="diaryEntry"
        v-if="diaryEntry && uiStore.state.viewMode === 'preview'"/>
  </div>
</template>
