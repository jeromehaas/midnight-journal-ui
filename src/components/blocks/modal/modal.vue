<script setup>

// IMPORTS
import './modal.scss'
import { onMounted, onBeforeUnmount, watch, useAttrs } from 'vue'
import Icon from '@/components/display/icon/icon.vue'
import { useModalStore } from '@/stores/modal.js'

// SETUP STORES
const modalStore = useModalStore();

// DEFINE OPTIONS
defineOptions({
  inheritAttrs: false,
});

// SETUP ATTRS
const attrs = useAttrs()

// DEFINE PROPS
const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  closeOnOverlay: {
    type: Boolean,
    default: true,
  },
  closeOnEscape: {
    type: Boolean,
    default: true,
  },
  title: {
    type: String,
    default: '',
  },
})

// DEFINE EMITS
const emit = defineEmits([
  'update:modelValue',
  'close',
  'cancel',
  'confirm',
])

// HANDLER: CLOSE MODAL
const closeModal = () => {

  // CLOSE MODAL
  modalStore.actions.closeModal();

};

// HANDLER: HANDLE CANCEL
const handleCancel = () => {

  // EMIT
  emit('cancel')

  // CLOSE MODAL
  closeModal();

};

// HANDLER: HANDLE CONFIRM
const handleConfirm = () => {

  // EMIT
  emit('confirm');

};
</script>

<template>
  <Teleport to="body">
    <div class="modal" :class="attrs.class" v-if="isOpen">
      <div class="modal__background"></div>
      <div class="modal__dialog">
        <div class="modal__header">
          <slot name="title">
            <h2 class="modal__title">{{ title }}</h2>
          </slot>
          <button
            class="modal__close"
            type="button"
            @click="closeModal"
            aria-label="Close modal">
            <Icon>close</Icon>
          </button>
        </div>
        <div class="modal__body">
          <slot />
        </div>
        <div v-if="$slots.footer" class="modal__footer">
          <slot name="footer" :close="closeModal" :cancel="handleCancel" :confirm="handleConfirm"/>
        </div>
      </div>
    </div>
  </Teleport>
</template>
