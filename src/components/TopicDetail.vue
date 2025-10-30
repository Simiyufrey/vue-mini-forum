
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getTopics } from '../utils/storage.js'

const route = useRoute()
const topic = ref(null)

onMounted(() => {
  const topics = getTopics()
  topic.value = topics.find(t => t.id === Number(route.params.id))
})
</script>


<template>
  <div v-if="topic">
    <div class="card mb-4 shadow-sm p-3">
      <h3>{{ topic.title }}</h3>
      <p class="text-muted">{{ topic.description }}</p>
    </div>

    <div>
      <p>This is where we’ll show discussions for this topic.</p>
    </div>
  </div>

  <div v-else class="alert alert-warning text-center">
    Topic not found.
  </div>
</template>


