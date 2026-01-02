const redis = require("redis");

const client = redis.createClient();

async function processJobs() {
  await client.connect();
  console.log("Waiting for jobs...");

  while (true) {
    // BRPOP waits until a job is available
    const job = await client.brPop("jobQueue", 0);

    const jobData = JSON.parse(job.element);

    console.log("Processing job:", jobData);

    // simulate work
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("Job completed:", jobData.id);
  }
}

processJobs();
