

<template>
  <form @submit.prevent="addTopic" class="card p-3 mb-4 shadow-sm">
    <h5 class="card-title">Create New Topic</h5>
    <div class="mb-3">
      <label class="form-label">Topic Title</label>
      <input v-model="title" class="form-control" required placeholder="Enter topic name" />
    </div>

    <div class="mb-3">
      <label class="form-label">Description</label>
      <textarea v-model="description" class="form-control" placeholder="Brief description"></textarea>
    </div>

    <button class="btn btn-primary w-100">Add Topic</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-topic'])

const title = ref('')
const description = ref('')

function addTopic() {
  if (!title.value.trim()) return
  emit('add-topic', {
    id: Date.now(),
    title: title.value,
    description: description.value,
    discussions: []
  })
  title.value = ''
  description.value = ''
}
</script>
