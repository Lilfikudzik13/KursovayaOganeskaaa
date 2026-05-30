<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

import FavoriteButton from '../components/FavoriteButton.vue'
import  moviesData  from '../data/movies.json'

const route = useRoute()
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

const movieId = computed(() => {
  const n = Number(route.params.id)
  return Number.isFinite(n) ? n : route.params.id
})

const movie = computed(() => movies.find((m) => m.id === movieId.value))

const otherMovies = computed(() => movies.filter((m) => m.id !== movieId.value))
</script>

<template>
  <main class="page">
    <section v-if="movie" class="det">
      <img class="detailImg" :src="movie.poster" :alt="movie.title" />

      <div class="txt">
        <div class="row">
          <h1 class="h1">{{ movie.title }}</h1>
          <FavoriteButton :active="isFavorite(movie.id)" @toggle="toggleFavorite(movie.id)" />
        </div>

        <p class="hint">
          {{ movie.year }} • {{ (movie.genres || []).join(', ') }} • рейтинг {{ movie.rating }} •
          {{ movie.durationMin }} мин
        </p>

        <p class="desc">{{ movie.description }}</p>

        <RouterLink class="back" to="/">Назад в каталог</RouterLink>
      </div>
    </section>

    <section v-if="movie && otherMovies.length" class="moreBlock">
      <h2 class="sectionTitle">Другие фильмы</h2>

      <div class="moreGrid">
        <article v-for="m in otherMovies" :key="m.id" class="card smallCard">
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
      </div>
    </section>

    <p v-if="!movie" class="hint">Не нашли фильм. Вернись в каталог.</p>
  </main>
</template>
