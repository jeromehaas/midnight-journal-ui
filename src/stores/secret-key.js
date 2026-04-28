// IMPORTS
import { ref } from 'vue'
import { defineStore } from 'pinia'
import authorizerApi from '@/api/authorizer.js'
import { useDiaryEntriesStore } from '@/stores/diary-entry.js'

// FUNCTION: USE SECRET KEY STORE
export const useSecretKeyStore = defineStore('secret-key', () => {

  // BRING IN STORES
  const diaryEntryStore = useDiaryEntriesStore()

  // SETUP REFS
  const secretKey = ref(JSON.parse(sessionStorage.getItem('secret-key')) || '')
  const masterSecretKey = ref('')
  const connectionStatus = ref('neutral')

  // FUNCTION: UPDATE SECRET KEY
  const updateSecretKey = (value) => {

    // UPDATE SECRET KEY VALUE
    secretKey.value = value ?? ''

    // ADD WARNING IF SECRET KEY IS EMPTY
    if (!secretKey.value) {
      connectionStatus.value = 'warning'
    }

  };

  // FUNCTION: UPDATE MASTER SECRET KEY
  const updateMasterSecretKey = (value) => {

    // UPDATE MASTER SECRET KEY
    masterSecretKey.value = value ?? ''

  };

  // FUNCTION: GET MASTER SECRET KEY
  const getMasterSecretKey = async () => {

    // TRY-CATCH BLOCK
    try {

      // ADD WARNING FACET WHEN MASTER KEY IS EMPTY
      if (!secretKey.value) {
        connectionStatus.value = 'warning'
      }

      // IF SECRET KEY IS SET
      if (secretKey.value) {

        // GET AUTH TOKEN
        const authToken = await authorizerApi.getAuthToken({
          secretKey: secretKey.value
        })

        // UPDATE MASTER SECRET KEY
        updateMasterSecretKey(authToken.masterSecretKey)

        // UPDATE MODE
        connectionStatus.value = 'success'

      }

    } catch {

      // UPDATE MODE
      connectionStatus.value = 'error'

      // RESET SECRET KEY
      masterSecretKey.value = ''

      await diaryEntryStore.actions.resetDiaryEntries()

    }

  };

  // FUNCTION: SAVE SECRET KEY
  const saveSecretKey = async () => {

    // ADD SECRET KEY TO SESSION STORAGE
    sessionStorage.setItem('secret-key', JSON.stringify(secretKey.value))

    // TRY-CATCH BLOCK
    try {

      // LOAD DIARY ENTRIES
      await diaryEntryStore.actions.loadDiaryEntries(secretKey.value)

      // HANDLE ERRORS
    } catch {

      // REMOVE SECRETE KEY FROM SESSION STORAGE
      sessionStorage.removeItem('secret-key')

      // RESET ENTRIES
      diaryEntryStore.actions.resetDiaryEntries()
    }

  };

  // FUNCTION: RESET SECRET KEY
  const resetSecretKey = async () => {

    // REMOVE SECRET KEY FROM SESSION STORAGE
    sessionStorage.removeItem('secret-key')

    // RESET REFS
    secretKey.value = ''
    masterSecretKey.value = ''
    connectionStatus.value = 'neutral'

    // RESET DIARY ENTRIES
    await diaryEntryStore.actions.resetDiaryEntries()
  };

  // RETURN
  return {
    state: {
      secretKey,
      masterSecretKey,
      connectionStatus
    },
    actions: {
      updateSecretKey,
      saveSecretKey,
      getMasterSecretKey,
      resetSecretKey,
    }
  };

});
