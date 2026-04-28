<script setup>

// IMPORTS
import './button.scss'
import Icon from '@/components/display/icon/icon.vue'
import { computed } from 'vue'
import { createIfFacet } from '@/utils/create-if-facet.js'

// DEFINE EMITS
const emit = defineEmits(['click'])

// DEFINE PROPS
const props = defineProps({
  icon: {
    type: String,
    default: '',
  },
  facets: {
    type: Array,
    default: () => [],
  },
});

// HANDLER: HANDLE CLICK
const handleClick = () => {
  emit('click')
};

// DEFINE FACET CLASSES
const facetClasses = computed(() => ([

  // SETUP FACETS
  createIfFacet('button--primary', props.facets.includes('primary')),
  createIfFacet('button--secondary', props.facets.includes('secondary')),
  createIfFacet('button--error', props.facets.includes('error')),
]));
</script>

<template>
  <button class="button" :class="facetClasses" type="button" @click="handleClick">
    <Icon class="button__icon" size="medium" v-if="props.icon">
      {{ props.icon }}
    </Icon>
    <div class="button__label">
      <slot />
    </div>
  </button>
</template>
