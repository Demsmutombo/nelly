<template>
  <div id="app">
    <router-view name="header" />
    <div class="wrapper">
      <router-view />
    </div>
    <router-view name="footer" />
  </div>
</template>
<script>
export default {};
</script>
<style>
/* Overlay sombre global sur les images d'arrière-plan */
.dark-overlay::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.70) !important;
  z-index: 1;
}

.page-header .content-center {
  z-index: 2;
  position: relative;
}

.page-header-image {
  position: relative;
}
</style>
