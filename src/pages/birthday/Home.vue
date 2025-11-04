<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay slideshow-bg"
        :style="{backgroundImage: `url('${currentBackgroundImage}')`}"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Joyeux Anniversaire {{ data.surnom || data.nom }} !</h1>
          <div class="text-center">
            <h3>{{ data.age }} ans de vie, d'amour et de bénédictions</h3>
            <h5>{{ data.theme }}</h5>
          </div>
        </div>
      </div>
    </div>

    <!-- Section À propos -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">À Propos de {{ data.nom }}</h2>
            <h5 class="description">{{ data.bio }}</h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
        <div class="section-story-overview">
          <div class="row">
            <div class="col-md-6">
              <div
                class="image-container image-left"
                style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36.jpeg')"
              >
                <p class="blockquote blockquote-primary">
                  "{{ data.citation }}"
                  <br />
                  <br />
                  <small>- {{ data.nom }}</small>
                </p>
              </div>
              <div
                class="image-container"
                style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (2).jpeg')"
              ></div>
            </div>
            <div class="col-md-5">
              <div
                class="image-container image-right"
                style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (3).jpeg')"
              ></div>
              <h3>{{ data.theme }}</h3>
              <p><strong>Nom :</strong> {{ data.nom }}</p>
              <p><strong>Surnom :</strong> {{ data.surnom }}</p>
              <p><strong>Date de naissance :</strong> {{ formatDate(data.dateNaissance) }}</p>
              <p><strong>Lieu :</strong> {{ data.lieu }}</p>
              <p><strong>Âge :</strong> {{ data.age }} ans</p>
              <div class="text-center mt-4">
                <n-button type="primary" round @click="$router.push('/apropos')">
                  En savoir plus
                </n-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message de la famille professionnelle et amicale -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-10 ml-auto mr-auto">
            <div class="card card-plain card-blog">
              <div class="card-body">
                <h3 class="card-title text-center" style="color: #9368E9;">
                  💐 Mot de ta deuxième famille professionnelle et amicale 💐
                </h3>
                <p class="card-description" style="font-size: 16px; line-height: 1.8; text-align: justify; padding: 20px;">
                  🎉 Heureux anniversaire à toi, chère Nelly Kuntwa Kibambe ! 🎉
                  <br /><br />
                  En ce jour exceptionnel, nous voulons prendre un moment pour honorer la femme remarquable que tu es.
                  45 ans de vie, de courage, d'amour, de foi et de générosité partagée autour de toi.
                  <br /><br />
                  Tu es belle à l'intérieur comme à l'extérieur, toujours battante et prête à relever les défis.
                  Ta présence illumine nos journées, ta bonne humeur est contagieuse, et ton attention envers chacun de nous fait de toi une personne unique et précieuse.
                  <br /><br />
                  Aujourd'hui, ta deuxième famille, celle professionnelle et amicale, veut simplement te dire <strong>merci</strong>.
                  Merci pour ta présence bienveillante, ton écoute, ton sens du partage et ta chaleur humaine.
                  <br /><br />
                  Nous rendons grâce à Dieu pour le cadeau précieux qu'Il nous a fait en te plaçant sur notre chemin.
                  Nous prions qu'Il te bénisse abondamment, qu'Il comble cette nouvelle année de belles surprises, d'amour, de santé et de moments inoubliables, entourée de ceux qui t'aiment.
                  <br /><br />
                  ✨ <strong>Joyeux 45ᵉ anniversaire, chère Nelly Kuntwa Kibambe !</strong> ✨
                  <br />
                  Sache que nous t'aimons énormément et que tu auras toujours une place spéciale dans nos cœurs.
                  <br /><br />
                  <em>Avec toute notre affection,<br />
                  Ta famille professionnelle et amicale.</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Galerie photos de Nelly -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Portrait de Nelly en Images</h2>
            <h5 class="description">
              Découvrez la femme exceptionnelle qu'est Nelly à travers ces moments capturés
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div class="row">
          <div 
            v-for="(photo, index) in photosNelly" 
            :key="index"
            class="col-md-4 col-sm-6 mb-4"
          >
            <card class="card-plain">
              <div class="card-image">
                <a href="#" @click.prevent="openPhotoModal(index)">
                  <img 
                    :src="photo.url" 
                    :alt="photo.titre"
                    class="img-raised"
                    style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; cursor: pointer;"
                  />
                </a>
              </div>
              <div class="card-body">
                <h5 class="card-title">{{ photo.titre }}</h5>
                <p class="card-description">
                  {{ photo.description.length > 120 ? photo.description.substring(0, 120) + '...' : photo.description }}
                </p>
                <n-button 
                  type="info" 
                  round 
                  size="sm"
                  @click="openPhotoModal(index)"
                >
                  Voir plus
                </n-button>
              </div>
            </card>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal pour afficher la photo complète -->
    <modal :show.sync="showPhotoModal" v-if="selectedPhoto">
      <template slot="header">
        <h5 class="modal-title">{{ selectedPhoto.titre }}</h5>
      </template>
      <div class="modal-message text-center">
        <img 
          :src="selectedPhoto.url" 
          :alt="selectedPhoto.titre" 
          class="img-fluid mb-3"
          style="max-width: 100%; border-radius: 10px;"
        />
        <p class="message-text mt-4" style="font-size: 16px; line-height: 1.8; text-align: justify; padding: 0 20px;">
          {{ selectedPhoto.description }}
        </p>
      </div>
      <template slot="footer">
        <n-button type="primary" @click="closePhotoModal">
          Fermer
        </n-button>
      </template>
    </modal>
  </div>
</template>

<script>
import { Card, Parallax, Button, Modal } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'BirthdayHome',
  bodyClass: 'landing-page',
  components: {
    Card,
    Parallax,
    Modal,
    'n-button': Button
  },
  data() {
    return {
      data: anniversaireData,
      showPhotoModal: false,
      selectedPhotoIndex: 0,
      currentBackgroundIndex: 0,
      backgroundImages: [
        '/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36.jpeg',
        '/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35.jpeg',
        '/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36 (2).jpeg',
        '/img/nelly/WhatsApp Image 2025-11-04 at 11.32.37.jpeg',
        '/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (1).jpeg'
      ],
      slideshowInterval: null,
      photosNelly: [
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36.jpeg",
          titre: "Nelly - Femme de grâce",
          description: "Portrait rayonnant de Nelly, femme vertueuse et forte selon Proverbes 31. Son sourire reflète la joie et la paix que Dieu a mises en elle. Belle à l'intérieur comme à l'extérieur, elle incarne l'élégance, la dignité et la foi profonde."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35.jpeg",
          titre: "Nelly - Femme de valeur",
          description: "Nelly dans toute sa splendeur, illustrant parfaitement la femme de valeur dont parle la Bible. Elle est battante, courageuse et toujours prête à relever les défis. Sa présence illumine chaque espace qu'elle occupe."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (1).jpeg",
          titre: "Élégance naturelle",
          description: "L'élégance de Nelly n'est pas seulement dans son apparence, mais dans son attitude, sa douceur et sa bienveillance envers tous. Elle porte avec grâce les années et les expériences de la vie, toujours avec le sourire."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (2).jpeg",
          titre: "Rayonnante de joie",
          description: "La joie de Nelly est contagieuse ! Elle a ce don rare de rendre les autres heureux par sa simple présence. Sa bonne humeur et son optimisme sont une source d'inspiration pour tous ceux qui la côtoient."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (3).jpeg",
          titre: "Femme de foi",
          description: "La foi de Nelly en Dieu est le fondement de sa vie. Elle s'appuie sur Lui dans chaque circonstance et témoigne de Sa fidélité par sa vie. Son cœur confiant en Dieu est une lumière qui guide ses pas."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.35 (6).jpeg",
          titre: "Beauté intérieure",
          description: "La vraie beauté de Nelly vient de l'intérieur. Son cœur généreux, son esprit bienveillant et son âme remplie d'amour pour Dieu et pour les autres font d'elle une personne exceptionnelle et unique."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.36 (2).jpeg",
          titre: "Femme forte",
          description: "Nelly est une femme forte au sens biblique du terme. Elle fait face aux défis avec courage, soutient les siens avec amour et avance avec détermination. Sa force puise sa source dans sa relation profonde avec Dieu."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.37.jpeg",
          titre: "Grâce et douceur",
          description: "La grâce et la douceur de Nelly touchent tous ceux qui la rencontrent. Elle a cette capacité rare d'apaiser les tensions, de réconforter les cœurs blessés et d'apporter la paix autour d'elle."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.32.jpeg",
          titre: "Nelly - Mère attentionnée",
          description: "En tant que mère, Nelly est un modèle d'amour, de patience et de dévouement. Elle veille sur sa famille avec tendresse, priant sans cesse pour chacun et donnant le meilleur d'elle-même pour leur bonheur."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.32 (2).jpeg",
          titre: "Épouse fidèle",
          description: "Le cœur de son mari a confiance en elle, comme le dit Proverbes 31. Nelly est une épouse fidèle, aimante et dévouée. Elle est le pilier de son foyer, apportant amour, sagesse et stabilité."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.32 (3).jpeg",
          titre: "Femme de prière",
          description: "La vie de prière de Nelly est exemplaire. Elle intercède pour sa famille, ses amis et tous ceux qui ont besoin. C'est dans ces moments d'intimité avec Dieu qu'elle puise sa force et sa sagesse."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (1).jpeg",
          titre: "Sourire radieux",
          description: "Le sourire de Nelly illumine chaque pièce où elle entre. C'est un sourire qui vient du cœur, un sourire qui reflète la paix intérieure et la joie que Dieu lui donne. Son sourire est un cadeau pour tous."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (3).jpeg",
          titre: "Femme battante",
          description: "Nelly ne se laisse jamais abattre. Face aux difficultés, elle se relève avec détermination. Battante et résiliente, elle avance toujours avec la certitude que Dieu est avec elle et que rien n'est impossible avec Lui."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (4).jpeg",
          titre: "Cœur généreux",
          description: "La générosité de Nelly n'a pas de limites. Elle donne de son temps, de son écoute, de ses ressources et de son amour sans compter. Son cœur ouvert et généreux est un reflet de l'amour de Christ."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (5).jpeg",
          titre: "Présence bienveillante",
          description: "La présence de Nelly est toujours bienveillante et réconfortante. Avec elle, on se sent écouté, compris et aimé. Elle a ce don rare de faire sentir à chacun qu'il est important et précieux."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (6).jpeg",
          titre: "Femme inspirante",
          description: "Nelly inspire par son parcours, sa foi et sa persévérance. Elle est un modèle pour ses proches, ses frères et sœurs et tous ceux qui la connaissent. Sa vie témoigne de la fidélité de Dieu et de Sa capacité à transformer nos vies."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.32.34 (4).jpeg",
          titre: "Élégance raffinée",
          description: "L'élégance de Nelly se manifeste dans chaque détail. Toujours soignée, toujours avec classe, elle montre que la dignité et le respect de soi sont des valeurs importantes. Son raffinement est le reflet de son âme noble."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.31.09 (1).jpeg",
          titre: "Nelly - Amie fidèle",
          description: "En amitié, Nelly est d'une fidélité rare. Elle est présente dans les bons moments comme dans les épreuves. Son amitié sincère et son écoute attentive font d'elle une amie précieuse et irremplaçable."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.31.10 (1).jpeg",
          titre: "Chaleur humaine",
          description: "La chaleur humaine de Nelly touche profondément les cœurs. Elle a cette capacité d'accueillir chacun avec amour, sans jugement, avec une empathie sincère. Auprès d'elle, on se sent chez soi."
        },
        {
          url: "/img/nelly/WhatsApp Image 2025-11-04 at 11.36.42.jpeg",
          titre: "Femme accomplie",
          description: "À 45 ans, Nelly est une femme accomplie qui a su équilibrer famille, foi et vie professionnelle. Elle est la preuve vivante qu'avec Dieu, on peut tout faire avec excellence et grâce."
        }
      ]
    };
  },
  computed: {
    selectedPhoto() {
      return this.photosNelly[this.selectedPhotoIndex];
    },
    currentBackgroundImage() {
      return this.backgroundImages[this.currentBackgroundIndex];
    }
  },
  mounted() {
    // Démarrer le slideshow automatique
    this.slideshowInterval = setInterval(() => {
      this.currentBackgroundIndex = (this.currentBackgroundIndex + 1) % this.backgroundImages.length;
    }, 5000); // Change toutes les 5 secondes
  },
  beforeUnmount() {
    // Nettoyer l'interval quand le composant est détruit
    if (this.slideshowInterval) {
      clearInterval(this.slideshowInterval);
    }
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('fr-FR', options);
    },
    openPhotoModal(index) {
      this.selectedPhotoIndex = index;
      this.showPhotoModal = true;
    },
    closePhotoModal() {
      this.showPhotoModal = false;
    }
  }
};
</script>
<style scoped>
/* Transition douce pour le slideshow */
.slideshow-bg {
  transition: background-image 1.5s ease-in-out;
}
</style>

