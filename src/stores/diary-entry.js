// IMPORTS
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useNotificationStore } from '@/stores/notification';
import { useSecretKeyStore } from '@/stores/secret-key.js';
import diaryEntryApi from '@/api/diary-entries.js';

// STORE: DIARY ENTRY STORE
export const useDiaryEntriesStore = defineStore('diary-entry', () => {

  // BRING IN STORES
  const notificationStore = useNotificationStore();
  const secretKeyStore = useSecretKeyStore();

  // SETUP REFS
  const items = ref([]);
  const entries = ref([]);
  const entry = ref(null);
  const loading = ref(false);

  // FUNCTION: LOAD DIARY ENTRY
  const loadDiaryEntry = async ({ data }) => {

    // UPDATE LOADING STATE
    loading.value = true;

    // TRY-CATCH BLOCK
    try {

      // GET MASTER SECRET KEY
      await secretKeyStore.actions.getMasterSecretKey();

      // UPDATE ENTRY VALUE
      entry.value = await diaryEntryApi.getDiaryEntry({
        data: {
          id: data.selectedDiaryEntry.id,
        },
        masterKey: secretKeyStore.state.masterSecretKey,
      })

    // HANDLE ERRORS
    } catch {

      // SHOW ERROR NOTIFICATION
      notificationStore.notify('error', 'Could not delete diary entry.');

    // FINALLY
    } finally {

      // UPDATE LOADING STATE
      loading.value = false;

    }

  }

  // FUNCTION: LOAD DIARY ENTRIES
  const loadDiaryEntries = async () => {

    // UPDATE LOADING STATE
    loading.value = true

    // TRY-CATCH BLOCK
    try {

      // GET MASTER SECRET KEY
      await secretKeyStore.actions.getMasterSecretKey()

      // UPDATE ENTRIES AND CURRENT ENTRY
      const diaryEntries = await diaryEntryApi.getDiaryEntries({
        masterSecretKey: secretKeyStore.state.masterSecretKey
      })

      // UPDATE STATE
      entries.value = diaryEntries
      entry.value = diaryEntries[0] ?? null

     // HANDLE ERRORS
    } catch {

      // UPDATE STATE
      entries.value = []
      entry.value = null

      // SHOW ERROR NOTIFICATION
      notificationStore.notify('error', 'Could not load diary entries.');

    }

      // FINALLY
    finally {

      // UPDATE LOADING STATE
      loading.value = false

    }

  }

  // FUNCTION: CREATE NEW DIARY ENTRY
  const createNewDiaryEntry = async () => {

    // UPDATE LOADING STATE
    loading.value = true

    // TRY-CATCH BLOCK
    try {

      // GET MASTER SECRET KEY
      await secretKeyStore.actions.getMasterSecretKey()

      // CREATE DIARY ENTRY AND RELOAD ALL ENTRIES
      await diaryEntryApi.createDiaryEntry({
        masterSecretKey: secretKeyStore.state.masterSecretKey,
      });

      // LOAD ALL ENTRIES
      await loadDiaryEntries();

      // SHOW NOTIFICATION
      notificationStore.notify('success', 'Diary entry created.')

    // HANDLE ERRORS
    } catch {

      // SHOW ERROR NOTIFICATION
      notificationStore.notify('error', 'Could not create new diary entry.');

    // FINALLY
    } finally {

      // UPDATE LOADING STATE
      loading.value = false

    }

  };

  // FUNCTION: UPDATE DIARY ENTRY
  const updateDiaryEntry = async ({ data }) => {

    // UPDATE LOADING STATE
    loading.value = true

    // TRY-CATCH BLOCK
    try {

      // GET MASTER SECRET KEY
      await secretKeyStore.actions.getMasterSecretKey({
        masterSecretKey: secretKeyStore.state.masterSecretKey,
      });

      // UPDATE DIARY ENTRY
      await diaryEntryApi.updateDiaryEntry({
        data: {
          id: data.id,
          title: data.title,
          text: data.text,
        },
        masterSecretKey: secretKeyStore.state.masterSecretKey,
      });

      // SHOW MESSAGE
      notificationStore.notify('success', 'Diary entry was updated.')

    }

      // HANDLE ERRORS
    catch {

      // SHOW MESSAGE
      notificationStore.notify('error', 'Diary could not be updated.')

    }

    // FINALLY
    finally {

      // UPDATE LOADING STATE
      loading.value = true;

    }

  }

  // FUNCTION: UPDATE DIARY ENTRY TITLE
  const updateDiaryEntryTitle = async ({ data }) => {

    // UPDATE LOADING STATE
    loading.value = true

    // TRY-CATCH BLOCK
    try {

      // UPDATE ENTRY TITLE
      entry.value.title = data.title;

    // HANDLE ERRORS
    } catch {

      // SHOW ERROR NOTIFICATION
      notificationStore.notify('error', 'Could not update diary entry.')

    // FINALLY
    } finally {

      // UPDATE LOADING STATE
      loading.value = false;

    }

  }

  // FUNCTION: RESET DIARY ENTRIES
  const resetDiaryEntries = () => {
    entries.value = []
    entry.value = null
  }

  // FUNCTION: REMOVE DIARY ENTRY
  const removeDiaryEntry = async ({ data }) => {

    // UPDATE LOADING STATE
    loading.value = true

    // TRY-CATCH BLOCK
    try {

      // DELETE DIARY ENTRY AND RELEAD ENTRIES
      await diaryEntryApi.deleteDiaryEntry({
        masterSecretKey: secretKeyStore.state.masterSecretKey,
        data: {
          id: data.id,
        }
      })
      await loadDiaryEntries()

      // SHOW MESSAGE
      notificationStore.notify('success', 'Diary entry deleted.')

    // HANDLE ERRORS
    } catch {

      // SHOW ERROR NOTIFICATION
      notificationStore.notify('error', 'Could not delete diary entry.')

    // FINALLY
    } finally {

      // UPDATE LOADING STATE
      loading.value = false

    }

  };

  // RETURN
  return {
    state: {
      items,
      entries,
      entry,
      loading
    },
    actions: {
      loadDiaryEntry,
      loadDiaryEntries,
      createNewDiaryEntry,
      updateDiaryEntry,
      updateDiaryEntryTitle,
      removeDiaryEntry,
      resetDiaryEntries
    }
  }

});
