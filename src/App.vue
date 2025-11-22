<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: #f0f5ff;
}

#app {
  width: 100%;
  min-height: 100vh;
}

:root {
  --primary-color: #1890ff;
  --bg-color: #f0f5ff;
  --card-bg: #ffffff;
}
</style>
