import { app } from "./app";
import { env } from "./env";

app.listen(env.PORT, (err) => {
  if (err) throw err;
  console.log(`API em http://localhost:${env.PORT}`);
});
