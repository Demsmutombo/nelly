<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (2).jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Galerie Photos</h1>
          <div class="text-center">
            <h3>Souvenirs capturés en images</h3>
          </div>
        </div>
      </div>
    </div>

    <!-- Introduction -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Mes Souvenirs</h2>
            <h5 class="description">
              Revivez les plus beaux moments de ma vie en photos. 
              Chaque image raconte une histoire, chaque sourire est un trésor.
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Galerie de photos -->
    <div class="section">
      <div class="container">
        <div class="row">
          <div 
            v-for="(photo, index) in data.photos" 
            :key="index"
            class="col-md-4 col-sm-6 mb-4"
          >
            <div class="gallery-card" @click="openModal(index)">
              <img
                :src="photo.url"
                :alt="photo.titre"
                class="img-fluid rounded img-raised"
              />
              <div class="gallery-info">
                <h5>{{ photo.titre }}</h5>
                <p>{{ photo.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal pour afficher les photos en grand -->
    <modal :show.sync="showModal" v-if="selectedPhoto">
      <template slot="header">
        <h5 class="modal-title">{{ selectedPhoto.titre }}</h5>
      </template>
      <div class="modal-photo">
        <img :src="selectedPhoto.url" :alt="selectedPhoto.titre" />
        <p class="photo-description">{{ selectedPhoto.description }}</p>
      </div>
      <template slot="footer">
        <n-button type="secondary" @click="previousPhoto" :disabled="selectedPhotoIndex === 0">
          Précédent
        </n-button>
        <n-button type="secondary" @click="nextPhoto" :disabled="selectedPhotoIndex === data.photos.length - 1">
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
  name: 'Galerie',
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
      selectedPhotoIndex: 0
    };
  },
  computed: {
    selectedPhoto() {
      return this.data.photos[this.selectedPhotoIndex];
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
      if (this.selectedPhotoIndex < this.data.photos.length - 1) {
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
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.gallery-card:hover {
  transform: translateY(-10px);
}

.gallery-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.gallery-info {
  margin-top: 15px;
}

.gallery-info h5 {
  font-weight: 700;
  margin-bottom: 5px;
}

.gallery-info p {
  color: #9A9A9A;
  margin: 0;
}

.modal-photo {
  text-align: center;
}

.modal-photo img {
  max-width: 100%;
  max-height: 70vh;
  border-radius: 8px;
  margin-bottom: 20px;
}

.photo-description {
  color: #666;
  font-size: 1rem;
  margin: 0;
}
</style>

