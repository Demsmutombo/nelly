<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36 (2).jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Merci ❤️</h1>
          <div class="text-center">
            <h3>Avec toute ma gratitude - {{ data.nom }}</h3>
            <h5>Un grand merci à tous ceux qui ont rendu cette célébration spéciale</h5>
          </div>
        </div>
      </div>
    </div>
    <!-- Message principal -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <div class="text-center mb-4">
              <img 
                src="/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36.jpeg" 
                alt="Photo de Nelly"
                class="rounded-circle img-fluid img-raised"
                style="width: 150px; height: 150px; object-fit: cover;"
              />
            </div>
            <h2 class="title">Merci du fond du cœur</h2>
            <h5 class="description">
              {{ data.remerciements }}
            </h5>
            <h5 class="description">
              Cette célébration n'aurait pas été la même sans vous tous. 
              Vos messages, votre présence, votre amour et votre soutien 
              ont rendu ce moment vraiment inoubliable.
            </h5>
            <p class="blockquote blockquote-primary">
              "Que Dieu vous bénisse tous et vous accorde la joie, la paix 
              et la prospérité dans tous les domaines de votre vie. 
              Vous êtes une bénédiction pour moi !"
              <br />
              <br />
              <small>- {{ data.nom }}</small>
            </p>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Remerciements spéciaux -->
    <div class="section section-team text-center">
      <div class="container">
        <h2 class="title">Remerciements Spéciaux</h2>
        <div class="team">
          <div class="row justify-content-center">
            <div 
              v-for="(personne, index) in data.personnel" 
              :key="index"
              class="col-md-3"
            >
              <div class="team-player">
                <img 
                  :src="personne.photo" 
                  :alt="personne.nom"
                  class="rounded-circle img-fluid img-raised"
                />
                <h4 class="title">{{ personne.nom }}</h4>
                <p class="category text-primary">{{ personne.role }}</p>
                <p class="description">Merci pour tout 🙏</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Vidéo Surprise YouTube -->
    <div class="section section-video-surprise text-center">
      <div class="container">
        <div class="row">
          <div class="col-md-6 ml-auto mr-auto">
            <h2 class="title mb-4">🎉 Surprise Vidéo ! 🎉</h2>
            <a 
              href="https://youtu.be/NexOP1IEOo8" 
              target="_blank"
              class="video-surprise-card"
            >
              <div class="video-card">
                <img 
                  src="/img/videos/annivnelly-Couverture.jpg" 
                  alt="Surprise Vidéo"
                  class="img-fluid img-raised rounded"
                />
                <div class="video-overlay">
                  <i class="now-ui-icons media-1_button-play"></i>
                  <h4 class="mt-3">Cliquez pour voir la vidéo surprise ! 🎬</h4>
                  <p class="text-white">Une belle surprise vous attend sur YouTube</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Appel à rester connecté -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h3>Restons Connectés</h3>
        <p class="description">
          Continuons à partager de beaux moments ensemble. 
          N'hésitez pas à me contacter à tout moment !
        </p>
        <div class="mt-4">
          <n-button 
            type="primary" 
            round 
            size="lg"
            @click="$router.push('/contact')"
          >
            Me contacter
          </n-button>
          <n-button 
            type="info" 
            round 
            size="lg"
            @click="$router.push('/')"
            class="ml-2"
          >
            Retour à l'accueil
          </n-button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { Parallax, Button } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'Remerciements',
  bodyClass: 'landing-page',
  components: {
    Parallax,
    'n-button': Button
  },
  data() {
    return {
      data: anniversaireData
    };
  }
};
</script>
<style scoped>
.section-video-surprise {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 80px 0;
}

.video-surprise-card {
  display: block;
  text-decoration: none;
  color: inherit;
}

.video-card {
  position: relative;
  overflow: hidden;
  border-radius: 15px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.video-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 60px rgba(147, 104, 233, 0.4);
}

.video-card img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.3s ease;
}

.video-card:hover img {
  transform: scale(1.05);
}

.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(147, 104, 233, 0.8) 0%, rgba(233, 30, 99, 0.8) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.video-card:hover .video-overlay {
  opacity: 1;
}

.video-overlay i {
  font-size: 80px;
  color: white;
  animation: pulse 2s infinite;
}

.video-overlay h4,
.video-overlay p {
  color: white;
  margin: 0;
  padding: 0 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.15);
  }
}
</style>

