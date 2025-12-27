const { publicPing, privatePing } = require('../controller/ping');
const { requireAuth } = require('../middlewares/auth');
module.exports = (router) => {
    router.get('/publicPing', publicPing);
    router.get('/privatePing', requireAuth, privatePing);

};