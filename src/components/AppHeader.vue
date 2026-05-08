<script setup>
import { computed, ref } from 'vue'

// тема максимально просто: просто light/dark в localstorage
const STORAGE_KEY = 'theme'
const theme = ref(localStorage.getItem(STORAGE_KEY))
if (theme.value !== 'light' && theme.value !== 'dark') theme.value = 'light'
document.documentElement.dataset.theme = theme.value

const isDark = computed(() => theme.value === 'dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  localStorage.setItem(STORAGE_KEY, theme.value)
  document.documentElement.dataset.theme = theme.value
}

</script>

<template>
  <header class="top">
    <div class="topIn">
      <RouterLink to="/" class="pageTitle">Каталог фильмов</RouterLink>

      <div class="brand">
        <div class="brandInner">
          <img class="logoPhoto" src="/damonsalvatore.jpeg" alt="MoveBox" />
          <div class="brandText">
            <div class="siteName">MoveBox</div>
            <div class="author">by oganeskaaa</div>
          </div>
        </div>
      </div>

      <nav class="nav">
        <RouterLink to="/favorites" class="link" active-class="on">Избранное</RouterLink>
        <RouterLink to="/about" class="link" active-class="on">О проекте</RouterLink>
        <button class="themeBtn" type="button" :title="isDark ? 'Светлая тема' : 'Тёмная тема'" @click="toggleTheme">
          <span v-if="isDark">☀</span>
          <span v-else>☾</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.topIn {
  position: relative;
  width: 100%;
  margin: 0 auto;
  padding: 12px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
}

.brandInner {
  display: flex;
  align-items: center;
  gap: 9px;
}

.logoPhoto {
  width: 38px;
  height: 38px;
  display: block;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.brandText {
  display: grid;
  line-height: 1.05;
}

.siteName {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: 0;
}

.author {
  margin-top: 2px;
  font-size: 11px;
  font-style: italic;
  opacity: 0.72;
}

.pageTitle {
  padding: 9px 14px;
  border-radius: 4px;
  text-decoration: none;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(135deg, #3f3f3f, #171717);
  box-shadow: 0 5px 12px rgba(17, 17, 17, 0.12);
  font-family: 'Trebuchet MS', 'Segoe UI', Arial, sans-serif;
  font-weight: 700;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0.92;
}

.pageTitle:hover {
  background: linear-gradient(135deg, #5b5b5b, #1f1f1f);
  opacity: 1;
}

.nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

@media (max-width: 720px) {
  .topIn {
    align-items: stretch;
    flex-direction: column;
  }

  .brand {
    position: static;
    transform: none;
    justify-content: center;
    order: -1;
  }

  .nav {
    flex-wrap: wrap;
  }
}

.link {
  padding: 9px 14px;
  border-radius: 4px;
  text-decoration: none;
  color: #ffffff;
  opacity: 0.92;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(135deg, #3f3f3f, #171717);
  box-shadow: 0 5px 12px rgba(17, 17, 17, 0.12);
  font-family: 'Trebuchet MS', 'Segoe UI', Arial, sans-serif;
  font-size: 14px;
  font-weight: 700;
}

.link:hover {
  background: linear-gradient(135deg, #5b5b5b, #1f1f1f);
  opacity: 1;
}

.themeBtn {
  width: 36px;
  height: 36px;
  margin-left: 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 4px;
  background: linear-gradient(135deg, #3f3f3f, #171717);
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-size: 19px;
  line-height: 1;
  box-shadow: 0 5px 12px rgba(17, 17, 17, 0.12);
}

.themeBtn:hover {
  background: linear-gradient(135deg, #5b5b5b, #1f1f1f);
}

.on {
  background: linear-gradient(135deg, #777777, #303030);
  opacity: 1;
}
</style>
