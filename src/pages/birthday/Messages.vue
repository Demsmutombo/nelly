<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.32 (3).jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Messages d'amour</h1>
          <div class="text-center">
            <h3>Mots doux et témoignages</h3>
          </div>
        </div>
      </div>
    </div>

    <!-- Introduction -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Vos Messages</h2>
            <h5 class="description">
              Chaque mot compte, chaque message réchauffe mon cœur. 
              Merci à tous ceux qui ont pris le temps de m'envoyer leurs vœux d'anniversaire.
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Messages -->
    <div class="section">
      <div class="container">
        <h2 class="title text-center mb-5">Tous les messages de vœux</h2>
        <div class="row">
          <div 
            v-for="(message, index) in messagesVoeux" 
            :key="index"
            class="col-md-6 col-lg-4 mb-4"
          >
            <card class="card-profile card-plain">
              <div class="card-avatar">
                <a @click.prevent="openModal(index)" style="cursor: pointer;">
                  <img
                    class="img img-raised"
                    :src="message.photo"
                    :alt="message.nom"
                    style="width: 150px; height: 150px; object-fit: cover; border-radius: 50%;"
                  />
                </a>
              </div>
              <div class="card-body">
                <h4 class="card-title">{{ message.nom }}</h4>
                <h6 class="card-category text-muted">{{ message.role }}</h6>
                <p class="card-description" style="min-height: 100px;">
                  {{ message.message.length > 200 ? message.message.substring(0, 200) + '...' : message.message }}
                </p>
                <n-button 
                  type="primary" 
                  round 
                  size="sm"
                  @click="openModal(index)"
                >
                  Voir le message complet
                </n-button>
              </div>
            </card>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal pour afficher le message complet -->
    <modal :show.sync="showModal" v-if="selectedMessage">
      <template slot="header">
        <h5 class="modal-title">Message de {{ selectedMessage.nom }}</h5>
      </template>
      <div class="modal-message text-center">
        <img 
          :src="selectedMessage.photo" 
          :alt="selectedMessage.nom" 
          class="rounded-circle mb-3"
          style="width: 200px; height: 200px; object-fit: cover;"
        />
        <h4>{{ selectedMessage.nom }}</h4>
        <p class="text-primary"><strong>{{ selectedMessage.role }}</strong></p>
        <p class="message-text mt-4" style="font-size: 16px; line-height: 1.8;">
          {{ selectedMessage.message }}
        </p>
      </div>
      <template slot="footer">
        <n-button type="primary" @click="closeModal">
          Fermer
        </n-button>
      </template>
    </modal>

    <!-- Citation de remerciement -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <p class="blockquote blockquote-primary">
              "{{ data.remerciements }}"
              <br />
              <br />
              <small>- {{ data.nom }}</small>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Appel à l'action -->
    <div class="section section-contact-us text-center" v-if="data.contact && data.contact.afficher">
      <div class="container">
        <h2 class="title">Vous souhaitez m'envoyer un message ?</h2>
        <p class="description">N'hésitez pas à me contacter directement</p>
        <n-button 
          type="primary" 
          round 
          size="lg"
          @click="$router.push('/contact')"
        >
          Me contacter
        </n-button>
      </div>
    </div>
  </div>
</template>

<script>
import { Card, Parallax, Button, Modal } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'Messages',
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
      messagesVoeux: [
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 11.43.26 (2).jpeg",
          nom: "Annita Bonheur Tshiteya",
          role: "Sœur",
          message: "Chère Nelly, que Dieu te bénisse abondamment en cette journée spéciale ! Tu es une femme forte et inspirante. Joyeux anniversaire ma sœur ! 🎉"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.32.53.jpeg",
          nom: "Israel Mutombo IM",
          role: "Petit frère",
          message: "💐 Chère grande sœur Nelly, en ce jour béni où nous célébrons tes 45 ans, je rends grâce à Dieu pour le merveilleux cadeau que tu es dans ma vie. Tu es plus qu'une sœur : tu es une femme de cœur, une âme pleine de lumière, un pilier dans les moments d'épreuves et un refuge dans les tempêtes de la vie. Je n'oublierai jamais toutes ces fois où tu m'as tendu la main quand je ne savais plus comment m'en sortir. Quand tout semblait perdu, Dieu t'a utilisée comme un instrument de paix et de réconfort. Par tes paroles, tes prières et ton amour constant, tu as semé dans mon cœur la foi, l'espérance et la force de continuer. Tu es cette femme de valeur, d'une douceur rare et d'une sagesse profonde. Ta vie est une bénédiction pour tous ceux qui ont la grâce de te connaître. Aujourd'hui, je prie que le Seigneur te comble encore de santé, de joie et d'une paix qui surpasse toute intelligence. Que chaque jour de cette nouvelle année de ta vie soit rempli de rires, de grâces et d'amour sincère. Merci d'être celle que tu es : une femme forte, inspirante et profondément aimée. Joyeux 45ᵉ anniversaire, ma grande sœur ! Que Dieu te bénisse et t'élève toujours plus haut. 🌹💖 Avec tout mon amour, Ton frère, Israël Mutombo (IM)"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.32.54.jpeg",
          nom: "Shekinah Kisangi",
          role: "Petite sœur",
          message: "Mbotama elamu dada de nous que Dieu te bénisse richement Nelly Kany le bébé de ma tante"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.32.56-2.jpeg",
          nom: "Eunice Mwimbi Nyongony",
          role: "Petite sœur",
          message: "Très joyeux anniversaire à toi ma cadette Nelly kany je t'aime énormément ma fille soit Beni au nom de Jésus Christ notre seigneur qu'il te donne le désir de ton cœur et une longue vie 🎂🎂💃💃❤️🎊🎊🎊🎊❤️🎉🎉🎉🎉❤️🎂🎂🎂❤️"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.35.25.jpeg",
          nom: "Achille Kibambe",
          role: "Frère",
          message: "Joyeux anniversaire ma chère sœur Nelly ! Que Dieu te bénisse abondamment et te comble de santé, de joie et de prospérité. Tu es une femme exceptionnelle et je suis fier de toi. Que cette nouvelle année de vie t'apporte tout ce que ton cœur désire. 🎉🎂"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.35.26.jpeg",
          nom: "Patrick Tshala",
          role: "Frère",
          message: "Nelly, quelle joie de célébrer cette journée avec toi ! Que cette année soit remplie de moments précieux et de bénédictions infinies. Bon anniversaire ! 🎊"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.35.27-2.jpeg",
          nom: "Gauthier Kab",
          role: "Frère",
          message: "Hbd grande sœur kuntwa que notre dieu te protège"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.35.28.jpeg",
          nom: "Clarisse Buka",
          role: "Petite sœur",
          message: "Joyeux anniversaire à toi ma dada chérie je t'aime fort longue vie à toi 💃💃🥳🥳🥳🎉🎉🎉🥂🍾🎂🎈🎈🎈❤️"
        },
        {
          photo: "/img/voeux/WhatsApp Image 2025-11-04 at 14.35.34.jpeg",
          nom: "Miriam Ntumba",
          role: "Petite sœur",
          message: "Joyeux anniversaire à toi ma Dada princesse mukaji mutoka, muasi atonda, madame Kany 💐🫶que Dieu te benisse richement qu'il t,ťaccorde les desirs les plus profont de ton coeur ma belle et longue vie à toi 🎊🎂🍩🧁💃💃"
        }
      ],
      showModal: false,
      selectedMessageIndex: 0
    };
  },
  computed: {
    selectedMessage() {
      return this.messagesVoeux[this.selectedMessageIndex];
    }
  },
  methods: {
    openModal(index) {
      this.selectedMessageIndex = index;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    }
  }
};
</script>

<style scoped>
.card-profile {
  margin-top: 30px;
  text-align: center;
}

.card-avatar {
  max-width: 150px;
  max-height: 150px;
  margin: -60px auto 0;
  border-radius: 50%;
  overflow: hidden;
  padding: 0;
  box-shadow: 0 16px 38px -12px rgba(0, 0, 0, 0.56), 0 4px 25px 0px rgba(0, 0, 0, 0.12), 0 8px 10px -5px rgba(0, 0, 0, 0.2);
}

.card-avatar img {
  width: 100%;
  transition: transform 0.3s ease;
}

.card-avatar:hover img {
  transform: scale(1.1);
}

.card-description {
  font-size: 14px;
  color: #6c757d;
  margin-bottom: 20px;
}

.modal-message {
  padding: 20px;
}

.message-text {
  text-align: justify;
  padding: 0 20px;
}
</style>

