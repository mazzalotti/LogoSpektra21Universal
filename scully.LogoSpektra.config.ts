import { ScullyConfig } from '@scullyio/scully';

export const config: ScullyConfig = {
  projectRoot: "./src",
  projectName: "LogoSpektra",
  outDir: './dist/static',
  routes: {

    "/tretmani/:slug": {
      type: 'json',

      slug: {
        url: 'https://api.logospektra.rs/api/pro/tretmani',
        property: 'slug',
        resultsHandler: (response: any) => {
          return Object.values(response);
        }
      },
    },
    "/razvojna-mapa/:slug": {
      type: 'json',

      slug: {
        url: 'https://api.logospektra.rs/api/pro/razvojna-mapa',
        property: 'slug',
        resultsHandler: (response: any) => {
          return Object.values(response);
        }
      },
    },
    "/poremecaji/:slug": {
      type: 'json',

      slug: {
        url: 'https://api.logospektra.rs/api/pro/poremecaji',
        property: 'slug',
        resultsHandler: (response: any) => {
          return Object.values(response);
        }
      },
    },
    "/nas-tim/:slug": {
      type: 'json',

      slug: {
        url: 'https://api.logospektra.rs/api/aboutus/',
        property: 'slug',
        resultsHandler: (response: any) => {
          return Object.values(response);
        }
      },
    },
    "/blog/:slug": {
      type: 'json',

      slug: {
        url: 'https://api.logospektra.rs/api/blog/',
        property: 'slug',
        resultsHandler: (response: any) => {
          return Object.values(response);
        }
      },
    },
    "/opste/:slug": {
      type: 'json',

      slug: {
        url: 'https://api.logospektra.rs/api/pro/ostalo',
        property: 'slug',
        resultsHandler: (response: any) => {
          return Object.values(response);
        }
      },
    }
  },

  handle404: 'index',

  //extraRoutes: [
  //  '/nas-tim',
  //  '/nas-tim/milica-dragicevic',
  //  '/nas-tim/tijana-mazalica',
  //  '/o-nama/nas-tim',
  //  '/o-nama/nas-tim/milica-dragicevic',
  //  '/o-nama/nas-tim/tijana-mazalica',
  //  '/tretmani/individualni-logopedski-tretman',
  //  '/tretmani/specificni-tretman',
  //  '/tretmani/senzorna-integracija',
  //  '/tretmani/reedukacija-psihomotorike',
  //  '/razvojna-mapa/1-godina',
  //  '/razvojna-mapa/2-godina',
  //  '/razvojna-mapa/3-godina',
  //  '/razvojna-mapa/4-godina',
  //  '/razvojna-mapa/5-godina',
  //  '/razvojna-mapa/6-godina',
  //  '/razvojna-mapa/7-godina',
  //  '/poremecaji/autizam',
  //  '/poremecaji/disfazija',
  //  '/poremecaji/dislalija',
  //  '/poremecaji/mucanje',
  //  '/poremecaji/daunov-sindrom',
  //  '/poremecaji/aspergerov-sindrom',
  //  '/poremecaji/disleksija',
  //  '/poremecaji/disgrafija',
  //  '/poremecaji/diskalkulija',
  //  '/poremecaji/adh-adhd',
  //  '/poremecaji/nedovoljna-mentalna-razvijenost',
  //  '/poremecaji/verbalna-i-oralna-apraksija',
  //  '/poremecaji/poremecaji-glasa',
  //  '/poremecaji/ostecenje-sluha',
  //  '/poremecaji/rascepi-usne-i-nepca',
  //  '/poremecaji/afazija',
  //  '/blog/ko-je-logoped',
  //  '/blog/sta-je-senzorna-soba',
  //  '/blog/5-predloga-za-senzorne-igre-kod-kuce',
  //  '/opste/senzorna-integracija',
  //  '/opste/kada-potraziti-pomoc-logopeda',
  //  '/opste/rana-intervencija',
  //]
};
