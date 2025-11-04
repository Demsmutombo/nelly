<template>
  <navbar
    position="fixed"
    type="primary"
    :transparent="transparent"
    :color-on-scroll="colorOnScroll"
    menu-classes="ml-auto"
  >
    <template>
      <router-link class="navbar-brand" to="/">
        <img src="/favicon.ico" alt="Logo" class="navbar-logo" />
        {{ data.surnom || data.nom }}
      </router-link>
    </template>
    <template slot="navbar-menu">
      <li class="nav-item">
        <router-link to="/" class="nav-link" exact>
          <i class="now-ui-icons objects_globe"></i>
          <p>Accueil</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/apropos" class="nav-link">
          <i class="now-ui-icons users_circle-08"></i>
          <p>À Propos</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/moments" class="nav-link">
          <i class="now-ui-icons media-1_album"></i>
          <p>Moments</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/galerie" class="nav-link">
          <i class="now-ui-icons design_image"></i>
          <p>Galerie</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/famille" class="nav-link">
          <i class="now-ui-icons users_single-02"></i>
          <p>Famille</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/messages" class="nav-link">
          <i class="now-ui-icons ui-1_send"></i>
          <p>Messages</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/remerciements" class="nav-link">
          <i class="now-ui-icons emoticons_satisfied"></i>
          <p>Merci</p>
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/contact" class="nav-link">
          <i class="now-ui-icons ui-1_email-85"></i>
          <p>Contact</p>
        </router-link>
      </li>
    </template>
  </navbar>
</template>

<script>
import { Navbar } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'BirthdayNavbar',
  components: {
    Navbar
  },
  props: {
    transparent: {
      type: Boolean,
      default: true
    },
    colorOnScroll: {
      type: Number,
      default: 400
    }
  },
  data() {
    return {
      data: anniversaireData
    };
  }
};
</script>

<style scoped>
.navbar-brand .navbar-logo {
  height: 40px;
  width: auto;
  margin-right: 8px;
  object-fit: contain;
}
</style>

