<template>
  <card class="contact-card">
    <h4 class="contact-title">{{ titre }}</h4>
    <div class="contact-methods">
      <a 
        v-if="contact.email" 
        :href="`mailto:${contact.email}`" 
        class="contact-item"
      >
        <i class="now-ui-icons ui-1_email-85"></i>
        <span>{{ contact.email }}</span>
      </a>
      
      <a 
        v-if="contact.whatsapp" 
        :href="`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`" 
        target="_blank"
        class="contact-item"
      >
        <i class="now-ui-icons tech_mobile"></i>
        <span>WhatsApp</span>
      </a>
      
      <a 
        v-if="contact.telephone" 
        :href="`tel:${contact.telephone}`" 
        class="contact-item"
      >
        <i class="now-ui-icons tech_mobile"></i>
        <span>{{ contact.telephone }}</span>
      </a>
      
      <a 
        v-if="contact.facebook" 
        :href="`https://facebook.com/${contact.facebook}`" 
        target="_blank"
        class="contact-item"
      >
        <i class="now-ui-icons business_bank"></i>
        <span>Facebook</span>
      </a>
      
      <a 
        v-if="contact.instagram" 
        :href="`https://instagram.com/${contact.instagram}`" 
        target="_blank"
        class="contact-item"
      >
        <i class="now-ui-icons ui-2_like"></i>
        <span>Instagram</span>
      </a>
    </div>
  </card>
</template>

<script>
import { Card } from '@/components';

export default {
  name: 'ContactCard',
  components: {
    Card
  },
  props: {
    contact: {
      type: Object,
      required: true
    },
    titre: {
      type: String,
      default: 'Me contacter'
    }
  }
};
</script>

<style scoped>
.contact-card {
  padding: 30px;
  text-align: center;
}

.contact-title {
  margin-bottom: 30px;
  color: #2c2c2c;
  font-weight: 700;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 15px 25px;
  border: 2px solid #f96332;
  border-radius: 30px;
  color: #f96332;
  text-decoration: none;
  transition: all 0.3s ease;
  font-weight: 500;
}

.contact-item:hover {
  background-color: #f96332;
  color: white;
  transform: translateX(5px);
}

.contact-item i {
  font-size: 20px;
}

@media (min-width: 768px) {
  .contact-methods {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .contact-item {
    flex: 0 0 auto;
  }
}
</style>

