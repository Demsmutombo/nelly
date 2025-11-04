<template>
  <footer class="birthday-footer">
    <div class="container">
      <div class="row">
        <div class="col-md-12 text-center">
          <h3 class="footer-title">{{ nom }}</h3>
          <p class="footer-subtitle">{{ theme }}</p>
          
          <div class="social-links" v-if="contact && contact.afficher">
            <a 
              v-if="contact.facebook" 
              :href="`https://facebook.com/${contact.facebook}`" 
              target="_blank"
              class="social-link"
            >
              <i class="now-ui-icons business_bank"></i>
            </a>
            <a 
              v-if="contact.instagram" 
              :href="`https://instagram.com/${contact.instagram}`" 
              target="_blank"
              class="social-link"
            >
              <i class="now-ui-icons ui-2_like"></i>
            </a>
            <a 
              v-if="contact.whatsapp" 
              :href="`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`" 
              target="_blank"
              class="social-link"
            >
              <i class="now-ui-icons tech_mobile"></i>
            </a>
          </div>
          
          <div class="footer-copyright">
            <p>
              © {{ new Date().getFullYear() }} • Célébration d'anniversaire • 
              Fait avec <i class="now-ui-icons ui-2_favourite-28 text-danger"></i>
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterSection',
  props: {
    nom: {
      type: String,
      required: true
    },
    theme: {
      type: String,
      default: ''
    },
    contact: {
      type: Object,
      default: () => ({})
    }
  }
};
</script>

<style scoped>
.birthday-footer {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 60px 0 30px;
  margin-top: 80px;
}

.footer-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.footer-subtitle {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
}

.social-link {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-link:hover {
  background-color: white;
  color: #667eea;
  transform: translateY(-5px);
}

.footer-copyright {
  padding-top: 20px;
  border-top: 1px solid rgba(255,255,255,0.2);
}

.footer-copyright p {
  margin: 0;
  opacity: 0.8;
  font-size: 0.9rem;
}
</style>

