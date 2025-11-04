<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35.jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">À Propos</h1>
          <div class="text-center">
            <h3>Découvrez l'histoire de {{ data.nom }}</h3>
          </div>
        </div>
      </div>
    </div>
    <!-- Biographie -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <div class="text-center mb-4">
              <img 
                src="/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36.jpeg" 
                alt="Photo de profil de Nelly"
                class="rounded-circle img-fluid img-raised"
                style="width: 200px; height: 200px; object-fit: cover;"
              />
            </div>
            <h2 class="title">{{ data.nom }}</h2>
            <h4 class="text-muted">"{{ data.surnom }}"</h4>
            <h5 class="description">{{ data.bio }}</h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Informations personnelles -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h2 class="title">Informations</h2>
        <div class="row">
          <div class="col-md-4">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons ui-1_calendar-60"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Date de naissance</h4>
                <p>{{ formatDate(data.dateNaissance) }}</p>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons location_pin"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Lieu de naissance</h4>
                <p>{{ data.lieu }}</p>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons ui-2_like"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Âge</h4>
                <p>{{ data.age }} ans</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Citation personnelle -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <p class="blockquote blockquote-primary">
              "{{ data.citation }}"
              <br />
              <br />
              <small>- {{ data.nom }}</small>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Call to action -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h3>Découvrez mon parcours</h3>
        <n-button 
          type="primary" 
          round 
          size="lg"
          @click="$router.push('/moments')"
        >
          Voir ma chronologie
        </n-button>
      </div>
    </div>
  </div>
</template>

<script>
import { Parallax, Button } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'APropos',
  bodyClass: 'landing-page',
  components: {
    Parallax,
    'n-button': Button
  },
  data() {
    return {
      data: anniversaireData
    };
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('fr-FR', options);
    }
  }
};
</script>
<style></style>

