import { createRouter, createWebHistory } from 'vue-router'
import TopicList from '../components/TopicList.vue'
import TopicDetail from '../components/TopicDetail.vue'

const routes = [
  { path: '/', name: 'home', component: TopicList },
  { path: '/topic/:id', name: 'topic-detail', component: TopicDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
