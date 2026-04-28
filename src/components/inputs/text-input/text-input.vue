<script setup>

// IMPORTS
import './text-input.scss';
import { computed } from 'vue'
import { createIfFacet } from '@/utils/create-if-facet.js'

// DEFINE PROPS
const props = defineProps({
  label: {
    type: String,
    required: true,
    default: '',
  },
  value: {
    type: String,
    required: true,
    default: '',
  },
  facets: {
    type: Array,
    required: false,
    default: () => ([]),
  },
  readOnly: {
    type: Boolean,
    required: false,
    default: false,
  },
  active: {
    type: Boolean,
    required: false,
    default: false,
  },
  type: {
    type: String,
    required: false,
    default: 'text',
  }
});

// DEFINE EMITS
const emit = defineEmits(['update']);

// DEFINE FACET CLASSES
const facetClasses = computed(() => ([

  // CREATE FACETS
  createIfFacet('meta-document-input--readonly', props.readOnly),
  createIfFacet('meta-document-input--active', props.active),
]));

// HANDLER: HANDLE CHANGE
const handleChange = (event) => {

  // EMIT
  emit('update', event.target.value);
};
</script>

<template>
  <div class="text-input" :class="facetClasses">
    <div class="text-input__wrapper">
      <label class="text-input__label" for="document">{{ label }}</label>
      <input class="text-input__input" @input="handleChange" :value="value" :type="props.type" :readonly="props.readonly"/>
    </div>
  </div>
</template>
