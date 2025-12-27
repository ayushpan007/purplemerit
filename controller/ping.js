const publicPing = (_, res) => {
    res.send({
        status: 'ok',
    });
};
const privatePing = (req, res) => {
    res.send({
        status: 'ok',
        user: req.user,
    });
}
module.exports = { publicPing, privatePing };
