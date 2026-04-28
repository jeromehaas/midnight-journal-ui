<script setup>

// IMPORTS
import './editor.scss'
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { EditorState } from '@codemirror/state'
import { drawSelection, EditorView } from '@codemirror/view'
import { markdown } from '@codemirror/lang-markdown'
import { vim } from '@replit/codemirror-vim'
import Icon from '@/components/display/icon/icon.vue'
import { useUiStore } from '@/stores/ui.js'
import { history } from '@codemirror/commands'

// SETUP STORES
const uiStore = useUiStore()

// DEFINE PROPS
const props = defineProps({
  diaryEntry: {
    type: Object,
    default: () => null
  }
})

// DEFINE EMITS
const emit = defineEmits(['update:diary-entry'])

// DEFINE REFS
const editorEl = ref(null)
const view = shallowRef(null)
const syncingFromProps = ref(false)

// HANDLER: ON VIEW CLICK
const onViewIconClick = () => {
  uiStore.actions.toggleViewMode()
}

// HANDLER: ON MOUNTED
onMounted(() => {
  view.value = new EditorView({
    parent: editorEl.value,
    state: EditorState.create({
      doc: props.diaryEntry?.text ?? '',
      extensions: [
        vim(),
        markdown(),
        drawSelection(),
        history(),
        EditorView.lineWrapping,
        EditorView.updateListener.of((update) => {
          if (!update.docChanged) return
          emit('update:diary-entry', {
            ...props.diaryEntry,
            text: update.state.doc.toString()
          })
        })
      ]
    })
  })
})

// WATCHER
watch(

  // WATCH FOR NEW TEXT AND DIARY ENTRY
  () => [props.diaryEntry?.id, props.diaryEntry?.text],
  ([, newText]) => {

    // CHECK FOR VALUE
    if (view.value) {

      // GET CURRENT AND NEXT TEXT
      const currentText = view.value.state.doc.toString()
      const nextText = newText ?? ''

      // CHECK THAT TEXT IS DIFFERENT FROM PREVIOUS VALUE
      if (currentText !== nextText) {

        // SET SYNC
        syncingFromProps.value = true

        // UPDATE VALUE
        view.value.dispatch({
          changes: {
            from: 0,
            to: currentText.length,
            insert: nextText
          }
        })

        // UNSET SYNC
        syncingFromProps.value = false

      }

    }

  },
  { immediate: true }
)

// HANDLER: ON BEFORE MOUNT
onBeforeUnmount(() => {
  view.value?.destroy()
});
</script>

<template>
  <div class="editor">
    <div class="editor__wrapper">
      <Icon class="editor__view-switch-icon" @click="onViewIconClick" size="medium">visibility</Icon>
      <h1 class="editor__heading">
        {{ diaryEntry?.title }}
      </h1>
      <div ref="editorEl" class="editor__editor" />
    </div>
  </div>
</template>
