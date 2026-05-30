<script setup>
import { computed, ref } from 'vue'

import FavoriteButton from '../components/FavoriteButton.vue'
import moviesData  from '../data/movies.json'

const movies = ref(moviesData)

// избранное тут же, чтобы было проще
const STORAGE_KEY = 'favorites'
const favoriteIds = ref([])

try {
  const raw = localStorage.getItem(STORAGE_KEY)
  favoriteIds.value = raw ? JSON.parse(raw) : []
} catch {
  favoriteIds.value = []
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
}

function isFavorite(id) {
  return favoriteIds.value.includes(id)
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favoriteIds.value = favoriteIds.value.filter((x) => x !== id)
  } else {
    favoriteIds.value.push(id)
  }
  saveFavorites()
}

const genres = computed(() => {
  const list = []
  movies.value.forEach((m) => {
    ;(m.genres || []).forEach((g) => {
      if (!list.includes(g)) list.push(g)
    })
  })
  return list
})

// тут храним текст поиска и выбранный жанр
const query = ref('')
const genre = ref('')

const filtered = computed(() => {
  // список сам обновится, когда меняется поиск или жанр
  const q = query.value.trim().toLowerCase()
  const g = genre.value

  return movies.value.filter((m) => {
    const okQuery = !q || String(m.title || '').toLowerCase().includes(q)
    const okGenre = !g || (m.genres || []).includes(g)
    return okQuery && okGenre
  })
})
</script>

<template>
  <main class="page">
    <section class="bar">
      <input v-model="query" class="field" type="search" placeholder="Поиск по названию..." />

      <select v-model="genre" class="field">
        <option value="">Все жанры</option>
        <option v-for="g in genres" :key="g" :value="g">{{ g }}</option>
      </select>
    </section>

    <p v-if="filtered.length === 0" class="hint">Ничего не найдено.</p>

    <section v-else class="grid">
      <article v-for="m in filtered" :key="m.id" class="card">
        <RouterLink class="imgWrap" :to="`/movie/${m.id}`">
          <img class="cardImg" :src="m.poster" :alt="m.title" loading="lazy" />
        </RouterLink>

        <div class="body">
          <div>
            <h3 class="t">
              <RouterLink class="cardLink" :to="`/movie/${m.id}`">{{ m.title }}</RouterLink>
            </h3>
            <div class="m">
              <span>{{ m.year }}</span>
              <span>•</span>
              <span>{{ m.rating }}</span>
            </div>
          </div>

          <p class="g">{{ (m.genres || []).join(' • ') }}</p>

          <div class="a">
            <FavoriteButton :active="isFavorite(m.id)" @toggle="toggleFavorite(m.id)" />
          </div>
        </div>
      </article>
    </section>
  </main>
</template>
