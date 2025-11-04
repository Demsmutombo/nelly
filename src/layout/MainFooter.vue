<template>
  <footer
    class="footer"
    :class="{ [`footer-${type}`]: type }"
    :data-background-color="backgroundColor"
  >
    <div class="container">
      <nav>
        <ul>
          <li>
            <a @click="$router.push('/')">
              Accueil
            </a>
          </li>
          <li>
            <a @click="$router.push('/apropos')">
              À Propos
            </a>
          </li>
          <li>
            <a @click="$router.push('/galerie')">
              Galerie
            </a>
          </li>
          <li>
            <a @click="$router.push('/contact')">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <div class="copyright">
        &copy; {{ year }} {{ data.nom }} - {{ data.theme }} 
        <i class="now-ui-icons ui-2_favourite-28 text-danger"></i>
      </div>
      
      <!-- Section À propos du site -->
      <div class="row mt-4">
        <div class="col-md-8 ml-auto mr-auto text-center">
          <div class="about-site">
            <img src="/favicon.ico" alt="Logo IM" class="logo-im mb-2" />
            <p class="mb-2">
              <strong>💻 Créé avec amour par IM</strong> pour honorer les 45 ans de <strong>Nelly Kuntwa Kibambe</strong>
            </p>
            <p class="text-muted small">
              📞 Contact : <a href="tel:+243893002461" class="text-primary">+243 893 002 461</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
<script>
import anniversaireData from '@/data/anniversaire.js';

export default {
  props: {
    backgroundColor: String,
    type: String
  },
  data() {
    return {
      year: new Date().getFullYear(),
      data: anniversaireData
    };
  }
};
</script>
<style scoped>
nav ul li a {
  cursor: pointer;
}

.about-site {
  padding: 20px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 20px;
}

.logo-im {
  height: 40px;
  width: auto;
  object-fit: contain;
  margin-bottom: 10px;
  filter: brightness(1.2);
}

.about-site p {
  margin: 5px 0;
  font-size: 14px;
}

.about-site a {
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.3s ease;
}

.about-site a:hover {
  opacity: 0.8;
}
</style>
