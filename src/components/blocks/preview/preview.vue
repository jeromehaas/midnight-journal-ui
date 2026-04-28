<script setup>

// IMPORTS
import './preview.scss'
import MarkdownIt from 'markdown-it'
import Icon from '@/components/display/icon/icon.vue'
import markdownItAnchor from 'markdown-it-anchor';
import DOMPurify from 'dompurify'
import taskLists from 'markdown-it-task-lists'
import { computed } from 'vue'
import { useUiStore } from '@/stores/ui.js'

// SETUP STORES
const uiStore = useUiStore()

// DEFINE PROPS
const props = defineProps({
  diaryEntry: {
    type: Object,
    default: () => ({})
  }
})

// SETUP MARKDOWN
const md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true
});

// ENDABLE MD PLUGINS
md.use(taskLists, { enabled: true })
md.use(markdownItAnchor);

// FUNCTION: RENDER HTML
const renderedHtml = computed(() => {
  const title = props.diaryEntry?.title ?? ''
  const text = props.diaryEntry?.text ?? ''

  // RETURN
  return {
    title: title,
    text: DOMPurify.sanitize(md.render(text))
  };

});

// HANDLER: ON VIEW ICON CLICK
const onViewIconClick = () => {

  // TOGGLE VIEW MODE
  uiStore.actions.toggleViewMode()

}
</script>

<template>
  <div class="preview">
    <div class="preview__wrapper">
      <Icon class="preview__view-switch-icon" @click="onViewIconClick" size="medium">brush</Icon>
      <h1 class="preview__title">{{ renderedHtml.title }}</h1>
      <div class="preview__text" v-html="renderedHtml.text"></div>
    </div>
  </div>
</template>
