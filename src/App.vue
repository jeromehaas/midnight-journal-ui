<script setup>

// IMPORTS
import { RouterView } from 'vue-router'
import { useTheme } from '@/composables/use-theme.js'
import Notifications from '@/components/blocks/notifications/notifications.vue'

// SET THEME
useTheme();

</script>

<template>
  <RouterView />
  <Notifications />
</template>
