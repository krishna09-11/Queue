const redis = require("redis");

const client = redis.createClient();

async function addJob() {
  await client.connect();

  const job = {
    id: Date.now(),
    task: "Send Welcome Email",
    user: "krishna@example.com"
  };

  await client.lPush("jobQueue", JSON.stringify(job));

  console.log("Job added to queue:", job);

  await client.disconnect();
}

addJob();
