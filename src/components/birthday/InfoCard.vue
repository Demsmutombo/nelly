<template>
  <card class="info-card" :class="cardClass">
    <div class="card-icon" v-if="icon || iconSlot">
      <slot name="icon">
        <i :class="icon"></i>
      </slot>
    </div>
    <div class="card-body">
      <h4 class="card-title" v-if="titre">{{ titre }}</h4>
      <p class="card-description" v-if="description">{{ description }}</p>
      <slot></slot>
    </div>
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </card>
</template>

<script>
import { Card } from '@/components';

export default {
  name: 'InfoCard',
  components: {
    Card
  },
  props: {
    titre: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
    icon: {
      type: String,
      default: ''
    },
    iconSlot: {
      type: Boolean,
      default: false
    },
    cardClass: {
      type: String,
      default: ''
    }
  }
};
</script>

<style scoped>
.info-card {
  margin-bottom: 30px;
}

.card-icon {
  text-align: center;
  margin-bottom: 20px;
  font-size: 50px;
  color: #f96332;
}

.card-title {
  margin-top: 20px;
  margin-bottom: 15px;
  font-weight: 700;
}

.card-description {
  color: #9A9A9A;
}
</style>

