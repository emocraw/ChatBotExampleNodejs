const app = require("./app");
const env = require("./config/env");

const port = env.port;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
