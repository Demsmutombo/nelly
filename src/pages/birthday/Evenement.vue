<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.37.jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">{{ data.evenement.titre }}</h1>
          <div class="text-center">
            <h3>{{ data.evenement.date }} à {{ data.evenement.heure }}</h3>
            <h5>{{ data.evenement.lieu }}</h5>
          </div>
        </div>
      </div>
    </div>
    <!-- Description -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Détails de l'événement</h2>
            <h5 class="description">{{ data.evenement.description }}</h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Informations de l'événement -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h2 class="title">Informations pratiques</h2>
        <div class="row">
          <div class="col-md-3">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons ui-1_calendar-60"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Date</h4>
                <p>{{ data.evenement.date }}</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons tech_watch-time"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Heure</h4>
                <p>{{ data.evenement.heure }}</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons location_pin"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Lieu</h4>
                <p>{{ data.evenement.lieu }}</p>
              </div>
            </div>
          </div>
          <div class="col-md-3" v-if="data.evenement.dresscode">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons shopping_tag-content"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Dress Code</h4>
                <p>{{ data.evenement.dresscode }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Programme de la journée -->
    <div class="section section-about-us" v-if="data.evenement.programme">
      <div class="container">
        <h2 class="title text-center">Programme de la Soirée</h2>
        <div class="row justify-content-center">
          <div class="col-md-8">
            <div class="timeline-programme">
              <div 
                v-for="(item, index) in data.evenement.programme" 
                :key="index"
                class="programme-item"
              >
                <div class="programme-time">
                  <i class="now-ui-icons tech_watch-time"></i>
                  {{ item.heure }}
                </div>
                <div class="programme-activity">
                  {{ item.activite }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Carte et contact -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h2 class="title">Comment s'y rendre</h2>
        <p class="description">{{ data.evenement.adresse || data.evenement.lieu }}</p>
        <n-button 
          type="primary" 
          round
          size="lg"
          @click="openMaps"
        >
          <i class="now-ui-icons location_pin"></i>
          Ouvrir dans Google Maps
        </n-button>
      </div>
    </div>
  </div>
</template>

<script>
import { Parallax, Button } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'Evenement',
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
    openMaps() {
      const address = encodeURIComponent(this.data.evenement.adresse || this.data.evenement.lieu);
      window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
    }
  }
};
</script>

<style scoped>
.timeline-programme {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 5px 25px 0 rgba(0,0,0,0.1);
}

.programme-item {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 20px 0;
  border-bottom: 1px solid #e3e3e3;
}

.programme-item:last-child {
  border-bottom: none;
}

.programme-time {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 120px;
  color: #f96332;
  font-weight: 700;
  font-size: 1.1rem;
}

.programme-time i {
  font-size: 24px;
}

.programme-activity {
  flex: 1;
  color: #666;
  font-size: 1rem;
}

@media (max-width: 768px) {
  .programme-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>

