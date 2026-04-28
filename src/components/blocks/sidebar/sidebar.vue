<script setup>

// IMPORTS
import './sidebar.scss'
import Button from '@/components/display/button/button.vue'
import MetaDocumentInput from '@/components/inputs/meta-document-input/meta-document-input.vue'

// DEFINE PROPS
defineProps({
  diaryEntries: {
    type: Array,
    default: () => [],
  },
  diaryEntry: {
    type: Object,
    default: () => ({}),
  },
});

// DEFINE EMITS
const emit = defineEmits(['select-entry', 'create-entry'])

// FUNCTION: HANDLE SELECT ENTRY
const handleSelectEntry = (entry) => {

  // EMIT
  emit('select-entry', entry);

};

// FUNCTION: HANDLE CREATE ENTRY
const handleCreateEntry = () => {

  // EMIT
  emit('create-entry');

};
</script>

<template>
  <div class="sidebar">
    <div class="sidebar__diary-entries">
      <MetaDocumentInput class="sidebar__meta-document-input"
        v-for="entry in diaryEntries"
        :key="entry.id"
        :label="entry.creationDateLabel"
        :value="entry.title"
        :readOnly="true"
        :active="entry.id === diaryEntry?.id"
        @click="handleSelectEntry(entry)"/>
    </div>
    <div class="sidebar__actions">
      <Button class="sidebar__action" :facets="['secondary']" icon="add" @click="handleCreateEntry">New Document</Button>
    </div>
  </div>
</template>
