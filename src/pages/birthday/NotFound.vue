<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.31.09 (1).jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container text-center">
          <h1 class="title" style="font-size: 150px; color: #9368E9;">404</h1>
          <h3>Page non trouvée</h3>
        </div>
      </div>
    </div>
    
    <!-- Contenu -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Oups !</h2>
            <h5 class="description">
              Il semblerait que cette page n'existe pas. 
              Elle a peut-être été déplacée ou supprimée.
            </h5>
            <div class="mt-4">
              <n-button 
                type="primary" 
                round 
                size="lg"
                @click="$router.push('/')"
              >
                <i class="now-ui-icons arrows-1_minimal-left"></i>
                Retour à l'accueil
              </n-button>
            </div>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Liens rapides -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h2 class="title">Liens rapides</h2>
        <div class="row">
          <div class="col-md-3 col-sm-6">
            <div class="info info-hover" @click="$router.push('/apropos')">
              <div class="icon icon-primary">
                <i class="now-ui-icons users_circle-08"></i>
              </div>
              <div class="description">
                <h4 class="info-title">À propos</h4>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-sm-6">
            <div class="info info-hover" @click="$router.push('/evenement')">
              <div class="icon icon-primary">
                <i class="now-ui-icons ui-2_favourite-28"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Événement</h4>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-sm-6">
            <div class="info info-hover" @click="$router.push('/galerie')">
              <div class="icon icon-primary">
                <i class="now-ui-icons design_image"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Galerie</h4>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-sm-6">
            <div class="info info-hover" @click="$router.push('/contact')">
              <div class="icon icon-primary">
                <i class="now-ui-icons ui-1_email-85"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Contact</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Parallax, Button } from '@/components';

export default {
  name: 'NotFound',
  bodyClass: 'landing-page',
  components: {
    Parallax,
    'n-button': Button
  }
};
</script>

<style scoped>
.info-hover {
  cursor: pointer;
  transition: all 0.3s ease;
}

.info-hover:hover {
  transform: translateY(-5px);
}

.info-hover:hover .icon {
  transform: scale(1.1);
}
</style>

