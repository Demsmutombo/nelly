<template>
  <card class="message-card">
    <div class="message-header">
      <div class="message-avatar">
        <img :src="message.photo" :alt="message.nom" />
      </div>
      <div class="message-info">
        <h5 class="message-name">{{ message.nom }}</h5>
        <p class="message-role" v-if="message.role">{{ message.role }}</p>
      </div>
    </div>
    <div class="message-body">
      <p class="message-text">{{ message.message }}</p>
    </div>
  </card>
</template>

<script>
import { Card } from '@/components';

export default {
  name: 'MessageCard',
  components: {
    Card
  },
  props: {
    message: {
      type: Object,
      required: true
    }
  }
};
</script>

<style scoped>
.message-card {
  margin-bottom: 30px;
  padding: 25px;
  transition: all 0.3s ease;
}

.message-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 40px 0 rgba(0,0,0,0.15);
}

.message-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.message-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 15px;
  border: 3px solid #f96332;
}

.message-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.message-info {
  flex: 1;
}

.message-name {
  margin: 0;
  font-weight: 700;
  color: #2c2c2c;
}

.message-role {
  margin: 5px 0 0 0;
  color: #f96332;
  font-size: 0.9rem;
}

.message-body {
  padding-left: 75px;
}

.message-text {
  color: #666;
  line-height: 1.6;
  font-size: 1rem;
  margin: 0;
}

@media (max-width: 576px) {
  .message-body {
    padding-left: 0;
  }
}
</style>

