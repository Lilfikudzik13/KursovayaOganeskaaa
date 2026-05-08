import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import MovieDetailsView from '../views/MovieDetailsView.vue'
import AboutView from '../views/AboutView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'catalog', component: HomeView },
    { path: '/movie/:id', name: 'movie', component: MovieDetailsView },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
    { path: '/about', name: 'about', component: AboutView },
  ],
})

