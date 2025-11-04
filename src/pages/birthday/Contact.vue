<template>
  <div>
    <div class="page-header page-header-small clear-filter" filter-color="purple">
      <parallax
        class="page-header-image dark-overlay"
        style="background-image: url('/img/nelly/WhatsApp Image 2025-11-04 at 11.32.34 (4).jpeg')"
      >
      </parallax>
      <div class="content-center">
        <div class="container">
          <h1 class="title">Me Contacter</h1>
          <div class="text-center">
            <h3>Restons en contact</h3>
            <div v-if="data.contact.facebook || data.contact.instagram || data.contact.whatsapp">
              <a v-if="data.contact.facebook" :href="`https://facebook.com/${data.contact.facebook}`" target="_blank" class="btn btn-primary btn-icon btn-round">
                <i class="fab fa-facebook-square"></i>
              </a>
              <a v-if="data.contact.instagram" :href="`https://instagram.com/${data.contact.instagram}`" target="_blank" class="btn btn-primary btn-icon btn-round">
                <i class="fab fa-instagram"></i>
              </a>
              <a v-if="data.contact.whatsapp" :href="`https://wa.me/${data.contact.whatsapp.replace(/[^0-9]/g, '')}`" target="_blank" class="btn btn-primary btn-icon btn-round">
                <i class="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Introduction -->
    <div class="section section-about-us">
      <div class="container">
        <div class="row">
          <div class="col-md-8 ml-auto mr-auto text-center">
            <h2 class="title">Contactez-moi</h2>
            <h5 class="description">
              Vous souhaitez me faire part de vos vœux, partager un souvenir ou simplement discuter ? 
              Choisissez le moyen de communication qui vous convient le mieux.
            </h5>
          </div>
        </div>
        <div class="separator separator-primary"></div>
      </div>
    </div>

    <!-- Informations de contact -->
    <div class="section section-contact-us text-center">
      <div class="container">
        <h2 class="title">Moyens de contact</h2>
        <p class="description">N'hésitez pas à me joindre par l'un de ces moyens</p>
        <div class="row">
          <div class="col-md-4" v-if="data.contact.email">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons ui-1_email-85"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Email</h4>
                <p>
                  <a :href="`mailto:${data.contact.email}`">{{ data.contact.email }}</a>
                </p>
              </div>
            </div>
          </div>
          <div class="col-md-4" v-if="data.contact.telephone">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="now-ui-icons tech_mobile"></i>
              </div>
              <div class="description">
                <h4 class="info-title">Téléphone</h4>
                <p>
                  <a :href="`tel:${data.contact.telephone}`">{{ data.contact.telephone }}</a>
                </p>
              </div>
            </div>
          </div>
          <div class="col-md-4" v-if="data.contact.whatsapp">
            <div class="info info-horizontal">
              <div class="icon icon-primary">
                <i class="fab fa-whatsapp"></i>
              </div>
              <div class="description">
                <h4 class="info-title">WhatsApp</h4>
                <p>
                  <a :href="`https://wa.me/${data.contact.whatsapp.replace(/[^0-9]/g, '')}`" target="_blank">Démarrer une conversation</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Parallax } from '@/components';
import anniversaireData from '@/data/anniversaire.js';

export default {
  name: 'Contact',
  bodyClass: 'landing-page',
  components: {
    Parallax
  },
  data() {
    return {
      data: anniversaireData
    };
  }
};
</script>
<style></style>

