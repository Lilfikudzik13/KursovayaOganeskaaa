<script setup>
import { computed, ref } from 'vue'

import FavoriteButton from '../components/FavoriteButton.vue'
import  moviesData  from '../data/movies.json'

const movies = moviesData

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

const favorites = computed(() => {
  const set = new Set(favoriteIds.value)
  return movies.filter((m) => set.has(m.id))
})
</script>

<template>
  <main class="page">
    <h1 class="h1">Избранное</h1>

    <p v-if="favorites.length === 0" class="hint">
      Пока пусто. Добавь фильмы в избранное на странице каталога.
    </p>

    <section v-else class="grid">
      <article v-for="m in favorites" :key="m.id" class="card">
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
