import "dotenv/config";
import { app } from "./app.js";

const port = Number(process.env.PORT) || 4000;
const server = app.listen(port, () => {
  console.log("AURA API listening on http://localhost:" + port);
});

function shutdown(signal: string) {
  console.log(signal + " received. Closing AURA API...");
  server.close((error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }
    process.exit();
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
