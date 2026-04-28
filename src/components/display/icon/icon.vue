<script setup>

// IMPORTS
import './icon.scss';
import { computed, defineProps } from 'vue';
import { createIfFacet } from '@/utils/create-if-facet.js'

// DEFINE PROPS
const props = defineProps({
  size: String
})

// DEFINE FACET CLASSES
const facetClasses = computed(() => ([

  // CREATE FACETS
  createIfFacet(`icon--${ props.size }`, props.size),
]))
</script>

<template>
  <div class="icon material-icons material-icons-outlined" :class="facetClasses">
    <slot />
  </div>
</template>
