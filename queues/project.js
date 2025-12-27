const { Queue } = require('bullmq');
const { redisConnection } = require('./redis');

const PROJECT_QUEUE = 'project-queue';

const projectQueue = new Queue(PROJECT_QUEUE, {
    connection: redisConnection,
});

module.exports = {
    projectQueue,
    PROJECT_QUEUE,
};
