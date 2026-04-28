<script setup>

// IMPORTS
import './header.scss'
import Icon from '@/components/display/icon/icon.vue'
import Button from '@/components/display/button/button.vue'
import { storeToRefs } from 'pinia'
import MetaDocumentInput from '@/components/inputs/meta-document-input/meta-document-input.vue'
import { useModalStore } from '@/stores/modal.js'
import { useUiStore } from '@/stores/ui.js'
import { useSecretKeyStore } from '@/stores/secret-key.js'

// SETUP STORES
const modalStore = useModalStore();
const uiStore = useUiStore();
const secretKeyStore = useSecretKeyStore();

// SETUP REFS
const { connectionStatus } = storeToRefs(secretKeyStore.state);
const { themeMode, sidebarState } = storeToRefs(uiStore.state);

// GET STORE ACTIONS
const { toggleThemeMode, toggleSidebar } = uiStore.actions;

// DEFINE PROPS
defineProps({
  diaryEntry: {
    type: Object,
    required: true,
    default: () => ({}),
  },
});

// DEFINE EMITS
const emit = defineEmits(['select-entry', 'update:entry', 'delete:entry', 'save:entry'])

// FUNCTION: HANDLE DELETE
const handleDelete = () => {

  // SHOW MODAL
  modalStore.actions.openModal('confirm-delete');

};

// FUNCTION: HANDLE UPDATE
const handleUpdate = (data) => {

  // EMIT
  emit('update:entry', data);

};

// FUNCTION: HANDLE SAVE
const handleSave = (value) => {

  // EMIT
  emit('save:entry', value);

};

// FUNCTION: HANDLE KEY CLICK
const handleKeyClick = () => {

  // SHOW MODAL
  modalStore.actions.openModal('secret-key');

};
</script>

<template>
  <div class="header">
    <div class="header__sidebar-controller" @click="toggleSidebar">
      <Icon class="header__sidebar-controller-icon" size="large" v-if="sidebarState === 'open'">close</Icon>
      <Icon class="header__sidebar-controller-icon" size="large" v-if="sidebarState === 'closed'">menu</Icon>
    </div>
      <h1 class="header__heading">MIDNIGHT JOURNAL</h1>
      <MetaDocumentInput class="header__meta-document-input"
          :label="diaryEntry?.creationDateLabel || ''"
          :value="diaryEntry?.title || ''"
          @update:title="handleUpdate"/>
      <div class="header__key-controller" :class="{ 'header__key--controller--warning': connectionStatus === 'warning', 'header__key--controller--success': connectionStatus === 'success',  'header__key--controller--error': connectionStatus === 'error' }" @click="handleKeyClick" >
          <Icon class="header__key-controller-icon"  size="large">key</Icon>
      </div>
      <div class="header__theme-controller" @click="toggleThemeMode">
          <Icon class="header__theme-controller-icon" size="large" v-if="themeMode === 'dark'">dark_mode</Icon>
          <Icon class="header__theme-controller-icon" size="large" v-if="themeMode === 'light'">light_mode</Icon>
      </div>
      <div class="header__actions">
        <Button class="header__action" icon="delete" :facets="['secondary']" @click="handleDelete()">Delete Document</Button>
        <Button class="header__action" icon="save" :facets="['primary']" @click="handleSave()">Save Changes</Button>
      </div>
  </div>
</template>
