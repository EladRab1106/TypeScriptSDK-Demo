import { enableInterception, login } from "@aztm/sdk";
import { demoUsers, libraryPath, meshConfig, meshHttp } from "../shared/config.js";

async function main() {
  const auth = await login(
    demoUsers.client.identity,
    demoUsers.client.password,
    {
      ...meshConfig,
      libraryPath,
    },
  );

  const interception = enableInterception({
    session: auth.session,
    targets: [
      {
        host: meshHttp.host,
        pathPrefix: "/demo",
        targetIdentity: demoUsers.server.identity,
        topic: meshHttp.topic,
      },
    ],
  });

  try {
    console.log("Running intercepted GET request...");
    const healthResponse = await fetch(`https://${meshHttp.host}/demo/health`);
    console.log("GET /demo/health status:", healthResponse.status);
    console.log("GET /demo/health body:", await healthResponse.json());

    console.log("");
    console.log("Running intercepted POST request...");
    const echoResponse = await fetch(`https://${meshHttp.host}/demo/echo`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        message: "hello over AZTM",
        from: auth.identity,
      }),
    });
    console.log("POST /demo/echo status:", echoResponse.status);
    console.log("POST /demo/echo body:", await echoResponse.json());
  } finally {
    interception.disable();
    await auth.logout();
  }
}

main().catch((error) => {
  console.error("Client demo failed:", error);
  process.exit(1);
});
