<template>
  <div class="page-header clear-filter" :filter-color="filterColor">
    <parallax
      class="page-header-image"
      :style="`background-image:url('${backgroundImage}')`"
    >
    </parallax>
    <div class="container">
      <div class="content-center brand">
        <slot name="icon">
          <i v-if="icon" :class="icon" class="hero-icon"></i>
        </slot>
        <h1 class="h1-seo">{{ titre }}</h1>
        <h3 v-if="soustitre">{{ soustitre }}</h3>
        <p v-if="description" class="description">{{ description }}</p>
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script>
import { Parallax } from '@/components';

export default {
  name: 'HeroBanner',
  components: {
    Parallax
  },
  props: {
    titre: {
      type: String,
      required: true
    },
    soustitre: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
    backgroundImage: {
      type: String,
      default: 'img/bg5.jpg'
    },
    filterColor: {
      type: String,
      default: 'orange'
    },
    icon: {
      type: String,
      default: ''
    }
  }
};
</script>

<style scoped>
.hero-icon {
  font-size: 80px;
  color: white;
  margin-bottom: 20px;
}

.description {
  color: white;
  font-size: 1.2rem;
  margin-top: 20px;
}
</style>

