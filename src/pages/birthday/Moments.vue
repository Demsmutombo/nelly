<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.33 (1).jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Moments et Souvenirs</h1>
          <div class="text-center">
            <h3>{{ data.age }} années de vie, d'amour et de bénédictions</h3>
            <h5>Les moments précieux qui ont marqué mon parcours</h5>
          </div>
        </div>
      </div>
    </div>

    <!-- Introduction -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Mon Parcours</h2>
            <h5 class="description">
              Chaque année est une nouvelle aventure, chaque moment une nouvelle leçon. 
              Voici les étapes marquantes qui ont façonné la personne que je suis aujourd'hui.
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Timeline -->
    <div class="section">
      <div class="container">
        <timeline :moments="data.moments" />
      </div>
    </div>

    <!-- Galerie de Souvenirs -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Mes Souvenirs Précieux</h2>
            <h5 class="description">
              Les moments capturés qui racontent mon histoire, mes joies, mes aventures et les personnes qui ont illuminé ma vie.
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Galerie photos de souvenirs -->
    <div class="section">
      <div class="container">
        <div class="row">
          <div 
            v-for="(souvenir, index) in souvenirs" 
            :key="index"
            class="col-md-4 col-sm-6 mb-4"
          >
            <card class="card-plain">
              <div class="card-image">
                <a href="#" @click.prevent="openModal(index)">
                  <img 
                    :src="souvenir.photo" 
                    :alt="souvenir.titre"
                    class="img-raised"
                    style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; cursor: pointer;"
                  />
                </a>
              </div>
              <div class="card-body">
                <h4 class="card-title">{{ souvenir.titre }}</h4>
                <p class="card-description">
                  {{ souvenir.description.length > 150 ? souvenir.description.substring(0, 150) + '...' : souvenir.description }}
                </p>
                <n-button 
                  type="info" 
                  round 
                  size="sm"
                  @click="openModal(index)"
                >
                  Voir plus
                </n-button>
              </div>
            </card>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal pour afficher le souvenir complet -->
    <modal :show.sync="showModal" v-if="selectedSouvenir">
      <template slot="header">
        <h5 class="modal-title">{{ selectedSouvenir.titre }}</h5>
      </template>
      <div class="modal-message text-center">
        <img 
          :src="selectedSouvenir.photo" 
          :alt="selectedSouvenir.titre" 
          class="img-fluid mb-3"
          style="max-width: 100%; border-radius: 10px;"
        />
        <p class="message-text mt-4" style="font-size: 16px; line-height: 1.8; text-align: justify;">
          {{ selectedSouvenir.description }}
        </p>
      </div>
      <template slot="footer">
        <n-button type="primary" @click="closeModal">
          Fermer
        </n-button>
      </template>
    </modal>

    <!-- Citation -->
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
  </div>
</template>

<script>
import { Card, Parallax, Button, Modal } from '@/components';
import Timeline from '@/components/birthday/Timeline.vue';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'Moments',
  bodyClass: 'landing-page',
  components: {
    Card,
    Parallax,
    Timeline,
    Modal,
    'n-button': Button
  },
  data() {
    return {
      data: anniversaireData,
      souvenirs: [
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.32.32 (4).jpeg",
          titre: "Moments de tendresse",
          description: "Un moment de complicité et de joie partagée en famille. Ces instants précieux où l'on se retrouve ensemble, dans la simplicité et l'amour, sont ceux qui réchauffent le cœur et nourrissent l'âme. Chaque sourire, chaque rire est un trésor que je garde précieusement dans mon cœur."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.32.32 (5).jpeg",
          titre: "Journée mémorable",
          description: "Cette journée reste gravée dans ma mémoire comme un moment de grâce divine. Entourée des personnes qui comptent le plus pour moi, j'ai ressenti une paix profonde et une joie indescriptible. Dieu nous a comblés de Sa présence et de Ses bénédictions. Ces instants de bonheur pur sont des rappels constants de Sa fidélité."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.32.33.jpeg",
          titre: "Célébration en famille",
          description: "Une belle célébration familiale où nous avons partagé rires, repas délicieux et moments de communion fraternelle. C'est dans ces rassemblements que je réalise à quel point ma famille est une bénédiction. Chacun apporte sa couleur, sa personnalité unique, et ensemble nous formons un tableau magnifique de l'amour de Dieu."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.37.jpeg",
          titre: "Moments de grâce",
          description: "Un moment de pure grâce où la présence de Dieu était palpable. Dans ces instants bénis, j'ai senti Son amour m'envelopper, Sa paix remplir mon cœur et Sa joie illuminer mon visage. Ces moments spirituels sont comme des oasis dans le désert, des sources de rafraîchissement pour mon âme."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.39.jpeg",
          titre: "Réunion de famille",
          description: "Quand toute la famille se retrouve, c'est toujours un moment magique et inoubliable. Les enfants qui jouent, les adultes qui discutent, les aînés qui partagent leur sagesse... Chaque génération apporte quelque chose de spécial. Ces moments de communion nous rappellent l'importance des liens familiaux et de l'unité."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.39 (1).jpeg",
          titre: "Joie partagée",
          description: "La joie est décuplée quand elle est partagée avec ceux qu'on aime. Ce moment de bonheur collectif, où tous les visages rayonnaient de sourires sincères, restera gravé dans ma mémoire. C'est dans ces instants simples que se trouve la vraie richesse de la vie : l'amour et la communion fraternelle."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.39 (2).jpeg",
          titre: "Instant précieux",
          description: "Certains moments sont si précieux qu'on voudrait les figer dans le temps. Cette photo capture l'essence même de ce que signifie être entouré d'amour, de chaleur humaine et de bienveillance. Chaque détail de cet instant me rappelle combien je suis bénie d'avoir ces personnes dans ma vie."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.39 (3).jpeg",
          titre: "Complicité fraternelle",
          description: "La complicité entre frères et sœurs est un cadeau unique. Ces liens tissés depuis l'enfance, renforcés par les années, les épreuves et les victoires partagées, sont indestructibles. Cette photo témoigne de l'amour fraternel qui nous unit et de la force que nous puisons les uns dans les autres."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.39 (4).jpeg",
          titre: "Bénédictions familiales",
          description: "Chaque membre de ma famille est une bénédiction divine dans ma vie. Ensemble, nous formons une chaîne d'amour, de soutien et de prière. Cette photo représente l'unité, la force et la beauté de notre famille. Que Dieu continue à nous garder unis et à nous combler de Ses grâces infinies."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40.jpeg",
          titre: "Souvenirs d'enfance",
          description: "Les souvenirs d'enfance sont comme des perles précieuses dans le collier de la vie. Ces premières années, remplies d'innocence, de découvertes et d'émerveillement, ont posé les fondations de ce que je suis aujourd'hui. Chaque souvenir est un témoignage de l'amour et des soins dont j'ai été entourée."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40 (1).jpeg",
          titre: "Moments de joie",
          description: "La joie qui transparaît dans cette photo est le reflet de la bonté de Dieu dans ma vie. Même dans les moments difficiles, Il a toujours été là pour me relever et me redonner le sourire. Ces moments de joie pure sont des rappels constants de Sa fidélité et de Son amour inébranlable pour moi."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40 (2).jpeg",
          titre: "Aventures ensemble",
          description: "Les meilleures aventures sont celles vécues avec les personnes qu'on aime. Cette photo capture un de ces moments où nous avons décidé de sortir de notre routine pour créer des souvenirs inoubliables ensemble. L'aventure n'est pas dans la destination, mais dans le voyage partagé et les rires en chemin."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40 (3).jpeg",
          titre: "Célébration de vie",
          description: "Chaque jour est une raison de célébrer la vie que Dieu nous a donnée. Cette photo représente un de ces moments où nous avons choisi de célébrer ensemble la bonté de Dieu, Ses bénédictions innombrables et le cadeau précieux de la vie. Que chaque jour soit une célébration de Son amour !"
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40 (4).jpeg",
          titre: "Liens d'amour",
          description: "L'amour qui unit une famille est le plus beau cadeau que Dieu puisse nous offrir. Ces liens profonds, tissés au fil des années, résistent à toutes les tempêtes et se renforcent avec le temps. Cette photo illustre parfaitement la force et la beauté de l'amour familial qui nous lie."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40 (5).jpeg",
          titre: "Générations réunies",
          description: "Quand plusieurs générations se retrouvent, c'est un moment riche en enseignements et en partages. Les aînés transmettent leur sagesse, les jeunes apportent leur énergie, et ensemble nous créons des souvenirs qui traverseront le temps. Cette photo est un témoignage de la continuité de l'amour à travers les générations."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.40 (6).jpeg",
          titre: "Moments de paix",
          description: "Dans le tourbillon de la vie, ces moments de paix sont comme des havres de repos. Entourée de mes proches, dans une atmosphère de sérénité et d'harmonie, je ressens pleinement la paix que Dieu donne. Ces instants me rappellent que le vrai bonheur se trouve dans les choses simples."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 11.36.41.jpeg",
          titre: "Souvenirs inoubliables",
          description: "Certains souvenirs marquent notre vie de manière indélébile. Cette photo représente un de ces moments qui resteront à jamais gravés dans mon cœur. Les émotions ressenties, les paroles échangées, les rires partagés... tout contribue à faire de cet instant un trésor inestimable que je chérirai toujours."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 14.35.29.jpeg",
          titre: "Moments de communion",
          description: "La communion fraternelle est un don de Dieu qui nourrit l'esprit et réjouit le cœur. Dans ces moments de partage authentique, de prières communes et de soutien mutuel, je ressens la présence du Saint-Esprit qui nous unit. Ces instants de communion sont des piliers qui soutiennent ma foi et ma vie."
        },
        {
          photo: "/img/souvenirs/WhatsApp Image 2025-11-04 at 14.35.33.jpeg",
          titre: "Bénédictions quotidiennes",
          description: "Chaque jour apporte son lot de bénédictions, grandes et petites. Cette photo capture un de ces moments ordinaires qui deviennent extraordinaires quand on prend le temps de reconnaître la grâce de Dieu qui opère dans les détails de notre vie. Merci Seigneur pour Ta fidélité constante et Tes bontés qui se renouvellent chaque matin !"
        }
      ],
      showModal: false,
      selectedSouvenirIndex: 0
    };
  },
  computed: {
    selectedSouvenir() {
      return this.souvenirs[this.selectedSouvenirIndex];
    }
  },
  methods: {
    openModal(index) {
      this.selectedSouvenirIndex = index;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    }
  }
};
</script>
<style></style>

