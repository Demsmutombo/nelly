<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/famille/WhatsApp Image 2025-11-04 at 11.32.34.jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Famille et Amis</h1>
          <div class="text-center">
            <h3>Les personnes qui rendent ma vie spéciale</h3>
            <h5>Moments précieux partagés ensemble</h5>
          </div>
        </div>
      </div>
    </div>

    <!-- Introduction -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Ma Famille, Ma Joie</h2>
            <h5 class="description">
              La famille est le plus grand trésor que Dieu m'ait donné.
              Chaque moment passé ensemble est un cadeau précieux.
              Voici les visages de ceux qui illuminent ma vie chaque jour.
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Galerie de photos de famille -->
    <div class="section">
      <div class="container">
        <h3 class="title text-center mb-5">Nos Plus Beaux Moments</h3>
        <div class="row">
          <div
            v-for="(photo, index) in famillePhotos"
            :key="index"
            class="col-md-4 col-sm-6 mb-4"
          >
            <div class="gallery-card" @click="openModal(index)">
              <img
                :src="photo.url"
                :alt="photo.titre"
                class="img-fluid rounded img-raised"
                style="width: 100%; height: 300px; object-fit: cover; cursor: pointer;"
              />
              <div class="photo-caption text-center mt-3">
                <h5>{{ photo.titre }}</h5>
                <p class="text-muted">{{ photo.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Section Citation -->
    <div class="section section-about-us" style="background-color: #f4f3ef;">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <p class="blockquote blockquote-primary">
              "La famille est l'endroit où la vie commence et où l'amour ne finit jamais.
              Merci à chacun de vous d'être ma bénédiction quotidienne."
              <br />
              <br />
              <small>- {{ data.nom }}</small>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Retour -->
    <div class="section">
      <div class="container text-center">
        <n-button type="primary" round size="lg" @click="$router.push('/')">
          <i class="now-ui-icons arrows-1_minimal-left"></i>
          Retour à l'accueil
        </n-button>
      </div>
    </div>

    <!-- Modal pour afficher les photos en grand -->
    <modal :show.sync="showModal" v-if="selectedPhoto">
      <template slot="header">
        <h5 class="modal-title">{{ selectedPhoto.titre }}</h5>
      </template>
      <div class="modal-photo">
        <img 
          :src="selectedPhoto.url" 
          :alt="selectedPhoto.titre" 
          style="width: 100%; height: auto;"
        />
        <p class="photo-description mt-3">{{ selectedPhoto.description }}</p>
      </div>
      <template slot="footer">
        <n-button type="secondary" @click="previousPhoto" :disabled="selectedPhotoIndex === 0">
          Précédent
        </n-button>
        <n-button type="secondary" @click="nextPhoto" :disabled="selectedPhotoIndex === famillePhotos.length - 1">
          Suivant
        </n-button>
        <n-button type="primary" @click="closeModal">
          Fermer
        </n-button>
      </template>
    </modal>
  </div>
</template>

<script>
import { Parallax, Modal, Button } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'Famille',
  bodyClass: 'landing-page',
  components: {
    Parallax,
    Modal,
    'n-button': Button
  },
  data() {
    return {
      data: anniversaireData,
      showModal: false,
      selectedPhotoIndex: 0,
      famillePhotos: [
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.30.jpeg", titre: "Moment en famille", description: "Un moment précieux avec ceux que j'aime" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.32 (1).jpeg", titre: "Ensemble unis", description: "La famille unie dans l'amour" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.33 (2).jpeg", titre: "Joie partagée", description: "Le bonheur se multiplie quand on le partage" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.34 (1).jpeg", titre: "Célébration familiale", description: "Fêter ensemble les moments importants" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.34 (2).jpeg", titre: "Amour familial", description: "L'amour qui nous unit est éternel" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.34 (3).jpeg", titre: "Moments de bonheur", description: "Des souvenirs qui réchauffent le cœur" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.34 (5).jpeg", titre: "Famille bénie", description: "Bénis par la grâce de Dieu" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.34 (6).jpeg", titre: "Rires et sourires", description: "La joie d'être ensemble" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.34.jpeg", titre: "Unité familiale", description: "Ensemble, nous sommes plus forts" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.35 (4).jpeg", titre: "Tendresse familiale", description: "L'amour qui se voit dans chaque regard" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.35 (5).jpeg", titre: "Partage et complicité", description: "Les liens qui nous unissent" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.36 (4).jpeg", titre: "Moments inoubliables", description: "Des souvenirs gravés dans nos cœurs" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.36 (5).jpeg", titre: "Ensemble pour toujours", description: "Une famille soudée par l'amour" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.36 (6).jpeg", titre: "Bénédictions partagées", description: "Dieu nous a bénis les uns les autres" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.32.36 (7).jpeg", titre: "Amour inconditionnel", description: "Un amour qui ne connaît pas de limites" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.35.jpeg", titre: "Générations réunies", description: "Le lien entre les générations" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.41 (1).jpeg", titre: "Famille heureuse", description: "Le bonheur d'être ensemble" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.41 (3).jpeg", titre: "Souvenirs précieux", description: "Chaque moment compte" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.41 (4).jpeg", titre: "Complicité familiale", description: "Les liens qui se renforcent avec le temps" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.41 (5).jpeg", titre: "Amour et respect", description: "Le fondement de notre famille" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.41 (6).jpeg", titre: "Fierté familiale", description: "Fiers d'être ensemble" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.42 (1).jpeg", titre: "Harmonie familiale", description: "En paix les uns avec les autres" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.42 (2).jpeg", titre: "Support mutuel", description: "Toujours là les uns pour les autres" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.42 (3).jpeg", titre: "Amis proches", description: "Des amis devenus famille" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 11.36.42 (4).jpeg", titre: "Moments de grâce", description: "Reconnaissants pour chaque instant" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 14.32.39.jpeg", titre: "Célébrations ensemble", description: "Chaque fête est plus belle ensemble" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 14.35.30.jpeg", titre: "Famille élargie", description: "Notre grande famille aimante" },
        { url: "/img/famille/WhatsApp Image 2025-11-04 at 14.35.32.jpeg", titre: "Gratitude familiale", description: "Merci à chacun d'être dans ma vie" }
      ]
    };
  },
  computed: {
    selectedPhoto() {
      return this.famillePhotos[this.selectedPhotoIndex];
    }
  },
  methods: {
    openModal(index) {
      this.selectedPhotoIndex = index;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    },
    nextPhoto() {
      if (this.selectedPhotoIndex < this.famillePhotos.length - 1) {
        this.selectedPhotoIndex++;
      }
    },
    previousPhoto() {
      if (this.selectedPhotoIndex > 0) {
        this.selectedPhotoIndex--;
      }
    }
  }
};
</script>

<style scoped>
.gallery-card {
  transition: transform 0.3s ease;
}

.gallery-card:hover {
  transform: translateY(-10px);
}

.photo-caption h5 {
  margin-top: 10px;
  margin-bottom: 5px;
}

.photo-caption p {
  font-size: 14px;
}

.modal-photo {
  text-align: center;
}

.photo-description {
  font-size: 16px;
  color: #666;
}
</style>

