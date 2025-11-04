<template>
  <div class="quote-card">
    <div class="quote-icon">
      <i class="now-ui-icons ui-2_chat-round"></i>
    </div>
    <blockquote class="quote-text">
      {{ citation }}
    </blockquote>
    <div class="quote-author" v-if="auteur">
      <p>— {{ auteur }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuoteCard',
  props: {
    citation: {
      type: String,
      required: true
    },
    auteur: {
      type: String,
      default: ''
    }
  }
};
</script>

<style scoped>
.quote-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 40px;
  border-radius: 12px;
  text-align: center;
  color: white;
  margin: 40px 0;
  box-shadow: 0 10px 40px 0 rgba(0,0,0,0.2);
}

.quote-icon {
  font-size: 50px;
  margin-bottom: 20px;
  opacity: 0.8;
}

.quote-text {
  font-size: 1.5rem;
  font-style: italic;
  line-height: 1.8;
  margin: 20px 0;
  border: none;
  padding: 0;
}

.quote-author {
  margin-top: 20px;
}

.quote-author p {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
  opacity: 0.9;
}

@media (max-width: 768px) {
  .quote-card {
    padding: 40px 25px;
  }

  .quote-text {
    font-size: 1.2rem;
  }
}
</style>

