import { createServer } from "node:http";

const port = Number(process.env.PORT || 3000);

// Wrong on purpose: this makes `npm run build` fail.
const version: number = "v1";

createServer((req, res) => {
  res.end(`c2d-fail-build ${version}\n`);
}).listen(port, "0.0.0.0", () => console.log(`c2d-fail-build listening on port ${port}`));
