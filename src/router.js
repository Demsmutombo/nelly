import Vue from 'vue';
import Router from 'vue-router';

// Pages d'anniversaire
import Home from './pages/birthday/Home.vue';
import APropos from './pages/birthday/APropos.vue';
import Evenement from './pages/birthday/Evenement.vue';
import Moments from './pages/birthday/Moments.vue';
import Galerie from './pages/birthday/Galerie.vue';
import Famille from './pages/birthday/Famille.vue';
import Messages from './pages/birthday/Messages.vue';
import Contact from './pages/birthday/Contact.vue';
import Remerciements from './pages/birthday/Remerciements.vue';
import NotFound from './pages/birthday/NotFound.vue';

// Layout
import BirthdayNavbar from './layout/BirthdayNavbar.vue';
import MainFooter from './layout/MainFooter.vue';

Vue.use(Router);

export default new Router({
  linkExactActiveClass: 'active',
  routes: [
    {
      path: '/',
      name: 'home',
      components: { 
        default: Home, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/apropos',
      name: 'apropos',
      components: { 
        default: APropos, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/evenement',
      name: 'evenement',
      components: { 
        default: Evenement, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/moments',
      name: 'moments',
      components: { 
        default: Moments, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/galerie',
      name: 'galerie',
      components: { 
        default: Galerie, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/famille',
      name: 'famille',
      components: { 
        default: Famille, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/messages',
      name: 'messages',
      components: { 
        default: Messages, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/contact',
      name: 'contact',
      components: { 
        default: Contact, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '/remerciements',
      name: 'remerciements',
      components: { 
        default: Remerciements, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    },
    {
      path: '*',
      name: 'notfound',
      components: { 
        default: NotFound, 
        header: BirthdayNavbar, 
        footer: MainFooter 
      },
      props: {
        header: { colorOnScroll: 400 },
        footer: { backgroundColor: 'black' }
      }
    }
  ],
  scrollBehavior: to => {
    if (to.hash) {
      return { selector: to.hash };
    } else {
      return { x: 0, y: 0 };
    }
  }
});
