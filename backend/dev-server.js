import "dotenv/config";
import { createApiServer } from "./server.js";
const port = Number(process.env.API_PORT || 3000);
const server = createApiServer();

server.listen(port, () => {
  console.log("api_server_listening", { port });
});
