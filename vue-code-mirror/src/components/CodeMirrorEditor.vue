<template>
  <div class="codemirror-container" ref="container" :style="{ height }"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, shallowRef } from 'vue'
import { EditorView, basicSetup } from 'codemirror'
import { EditorState } from '@codemirror/state'
import { oneDark } from '@codemirror/theme-one-dark'
import { keymap } from '@codemirror/view'
import { indentWithTab } from '@codemirror/commands'
import { autocompletion, closeBrackets } from '@codemirror/autocomplete'
import { foldGutter, indentOnInput, bracketMatching } from '@codemirror/language'

import { javascript } from '@codemirror/lang-javascript'
import { json } from '@codemirror/lang-json'
import { python } from '@codemirror/lang-python'
import { java } from '@codemirror/lang-java'
import { cpp } from '@codemirror/lang-cpp'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { xml } from '@codemirror/lang-xml'
import { sql } from '@codemirror/lang-sql'
import { markdown } from '@codemirror/lang-markdown'

const props = defineProps({
  modelValue: { type: String, default: '' },
  language: { type: String, default: 'javascript' },
  theme: { type: String, default: 'light' },
  readonly: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
  height: { type: String, default: '400px' },
  lineNumbers: { type: Boolean, default: true },
  foldGutter: { type: Boolean, default: true },
  tabSize: { type: Number, default: 2 },
})

const emit = defineEmits(['update:modelValue'])

const container = ref(null)
const editor = shallowRef(null)

const languageMap = {
  c: cpp,
  cpp: cpp,
  java: java,
  python: python,
  go: () => [],
  js: javascript,
  jsx: javascript,
  ts: javascript,
  tsx: javascript,
  json: json,
  html: html,
  css: css,
  xml: xml,
  sql: sql,
  md: markdown,
  markdown: markdown,
}

function getLanguageExtension(lang) {
  const ext = languageMap[lang.toLowerCase()]
  return ext ? ext() : []
}

const extensions = [
  basicSetup,
  keymap.of([indentWithTab]),
  closeBrackets(),
  indentOnInput(),
  bracketMatching(),
  EditorView.updateListener.of((update) => {
    if (update.docChanged) {
      emit('update:modelValue', update.state.doc.toString())
    }
  }),
]

function buildExtensions() {
  const result = [...extensions]

  result.push(getLanguageExtension(props.language))

  if (props.theme === 'dark') {
    result.push(oneDark)
  }

  if (props.readonly) {
    result.push(EditorView.editable.of(false))
  }

  if (props.placeholder) {
    result.push(EditorView.placeholder(props.placeholder))
  }

  if (!props.lineNumbers) {
    result.push(EditorView.lineNumbers.of(false))
  }

  if (props.foldGutter) {
    result.push(foldGutter())
  }

  result.push(EditorState.tabSize.of(props.tabSize))

  return result
}

function initEditor() {
  if (editor.value) {
    editor.value.destroy()
  }

  const state = EditorState.create({
    doc: props.modelValue,
    extensions: buildExtensions(),
  })

  editor.value = new EditorView({
    state,
    parent: container.value,
  })
}

function updateDoc(value) {
  if (!editor.value) return
  const currentContent = editor.value.state.doc.toString()
  if (currentContent !== value) {
    editor.value.dispatch({
      changes: { from: 0, to: currentContent.length, insert: value },
    })
  }
}

watch(() => props.language, () => initEditor())
watch(() => props.theme, () => initEditor())
watch(() => props.readonly, () => initEditor())
watch(() => props.tabSize, () => initEditor())

watch(
  () => props.modelValue,
  (newVal) => updateDoc(newVal)
)

onMounted(() => initEditor())

onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<style scoped>
.codemirror-container {
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  overflow: hidden;
  width: 100%;
}

.codemirror-container :deep(.cm-editor) {
  height: 100%;
}

.codemirror-container :deep(.cm-scroller) {
  font-family: 'Cascadia Code', 'Fira Code', 'JetBrains Mono', 'Consolas', monospace;
  font-size: 14px;
}

.codemirror-container :deep(.cm-focused) {
  outline: none;
}
</style>