// IMPORTS
import { ref } from 'vue'
import { defineStore } from 'pinia'

// STORE: NOTIFICATION STORE
export const useNotificationStore = defineStore('notification', () => {

  // SETUP REFS
  const notifications = ref([])
  const nextNotificationId = ref(1);

  const timeoutMap = new Map()

  // ACTION: REMOVE NOTIFICATION
  const removeNotification = (id) => {

    // REMOVE NOTIFICATION
    notifications.value = notifications.value.filter(
      (notification) => notification.id !== id
    );

    // SET TIMEOUT
    const timeout = timeoutMap.get(id)

    // IF AVAILABLE, CLEAR AND DELETE TIMEOUT
    if (timeout) {
      clearTimeout(timeout)
      timeoutMap.delete(id)
    }

  };

  // ACTION: NOTIFY
  const notify = (type, message, duration = 5000) => {

    // GET NOTIFICATION ID
    const id = nextNotificationId.value++

    // ADD NOTIFICATION
    notifications.value.push({ id, type, message, duration })

    // SET TIMEOUT TO REMOVE NOTIFICATION
    const timeout = setTimeout(() => {
      removeNotification(id)
    }, duration)

    // ADD TIMEOUT TO MAP
    timeoutMap.set(id, timeout)

  };

  // ACTION: CLEAR ALL NOTIFICATIONS
  const clearAllNotifications = () => {

    // CLEAR ALL NOTIFICATIONS
    timeoutMap.forEach((timeout) => {
      clearTimeout(timeout)
    });

    // CLEAR NOTIFICATION TIMEOUT MAP
    timeoutMap.clear()
    notifications.value = []

  }

  // RETURN
  return {
    notifications,
    notify,
    removeNotification,
    clearAllNotifications,
  };

});
