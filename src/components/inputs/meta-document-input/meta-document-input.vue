<script setup>

// IMPORTS
import './meta-document-input.scss'
import Icon from '@/components/display/icon/icon.vue'
import { computed } from 'vue'
import { createIfFacet } from '@/utils/create-if-facet.js'

// DEFINE PROPS
const props = defineProps({
  label: {
    type: String,
    required: true,
    default: ''
  },
  value: {
    type: String,
    required: true,
    default: ''
  },
  facets: {
    type: Array,
    required: false,
    default: () => ([])
  },
  readOnly: {
    type: Boolean,
    required: false,
    default: false
  },
  active: {
    type: Boolean,
    required: false,
    default: false
  }
})

// DEFINE EMITS
const emit = defineEmits(['update:title', 'change'])

// DEFINE FACET CLASSES
const facetClasses = computed(() => ([

  // CREATE FACETS
  createIfFacet('meta-document-input--readonly', props.readOnly),
  createIfFacet('meta-document-input--active', props.active)
]));

// HANDLER: HANDLE CHANGE
const handleChange = (event) => {

  // EMIT
  emit('update:title', {
    data: {
      title: event.target.value,
    }
  })
};
</script>

<template>
  <div class="meta-document-input" :class="facetClasses">
    <Icon class="meta-document-input__icon" size="large">description</Icon>
    <div class="meta-document-input__wrapper">
      <label class="meta-document-input__label" for="document">{{ label }}</label>
      <input class="meta-document-input__input" @input="handleChange" :value="value" :readonly="props.readOnly" />
    </div>
  </div>
</template>


