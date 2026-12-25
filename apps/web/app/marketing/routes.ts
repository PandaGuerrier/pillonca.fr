import router from '@adonisjs/core/services/router'

const SitemapController = () => import('#marketing/controllers/sitemap_controller')
const MarketingController = () => import('#marketing/controllers/marketing_controller')

router.get('/', [MarketingController, 'handle']).as('marketing.show')
router.get('/sitemap.xml', [SitemapController, 'handle']).as('marketing.sitemap')
router
  .get('/mentions-legales', [MarketingController, 'mentionsLegales'])
  .as('marketing.mentions_legales')
router
  .get('/politique-de-confidentialite', [MarketingController, 'politiqueDeConfidentialite'])
  .as('marketing.politique_de_confidentialite')
