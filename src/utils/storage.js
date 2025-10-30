

// Simple Local Storage helper

const STORAGE_KEY = 'mini-forum-topics'

export function getTopics() {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function saveTopics(topics) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics))
}
