


<template>
  <div>
    <div class="bg-light shadow-sm shadow-bg-secondary p-1 rounded">
    <h2 class="mb-4 text-center">Forum Topics</h2>
    </div>


    <!-- Form -->

    <div class="d-flex justify-content-between p-2 m-3 g-2">

   
    <TopicForm @add-topic="addTopic" class="col col-lg-5 col-md-6"/>

    <!-- Topics List -->

    <div class="col col-lg-6 col-md-8 shadow-sm">
    <div v-if="topics.length" class="list-group">
      <RouterLink
        v-for="topic in topics"
        :key="topic.id"
        class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
        :to="`/topic/${topic.id}`"
      >
        <div>
          <h5 class="mb-1">{{ topic.title }}</h5>
          <small class="text-muted">{{ topic.description }}</small>
        </div>
        <span class="badge bg-secondary rounded-pill">
          {{ topic.discussions?.length || 0 }} discussions
        </span>
      </RouterLink>
    </div>

    <div v-else class="alert alert-info text-center">
      No topics yet. Create one above!
    </div>

      </div>
 </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import TopicForm from './TopicForm.vue'
import { getTopics, saveTopics } from '../utils/storage.js'

const topics = ref([])

// Load from localStorage on mount
onMounted(() => {
  topics.value = getTopics()
})

// Watch topics and auto-save
watch(topics, (newVal) => {
  saveTopics(newVal)
}, { deep: true })

function addTopic(topic) {
  topics.value.push(topic)
}
</script>
