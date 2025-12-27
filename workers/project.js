console.log(' Project worker started, waiting for jobs...');
const { Worker } = require('bullmq');
const { redisConnection } = require('../queues/redis');
const { PROJECT_QUEUE } = require('../queues/project');


const projectWorker = new Worker(
    PROJECT_QUEUE,
    async (job) => {
        console.log('Processing project job:', job.name);
        console.log('Job data:', job.data);

        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log('✅ Project job completed');
    },
    {
        connection: redisConnection,
    }
);

projectWorker.on('completed', (job) => {
    console.log(`🎉 Job ${job.id} completed`);
});

projectWorker.on('failed', (job, err) => {
    console.error(`❌ Job ${job?.id} failed`, err);
});

module.exports = { projectWorker };
