<script setup>

// IMPORTS
import './notification.scss';
import { storeToRefs } from 'pinia'
import { useNotificationStore } from '@/stores/notification'
import Icon from '@/components/display/icon/icon.vue'

// SETUP STORE
const notificationStore = useNotificationStore()

// GET NOTIFICATIONS
const { notifications } = storeToRefs(notificationStore)
</script>

<template>
  <Teleport to="body">
    <div class="notifications">
      <div>
        <div class="notifications__item"
          v-for="notification in notifications"
          :key="notification.id"
          :class="`notifications__item--${notification.type}`">
          <p class="notification__item-message">
            {{ notification.message }}
          </p>
          <Icon class="notifications__item-close-icon"
            size="medium"
            @click="notificationStore.removeNotification(notification.id)">
            close
          </Icon>
        </div>
      </div>
    </div>
  </Teleport>
</template>
