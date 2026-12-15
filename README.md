# c2d-fail-build

> **Expected result:** the analysis works, then the build fails with one TypeScript error in `src/server.ts`:
> `TS2322: Type 'string' is not assignable to type 'number'`.
>
> This is on purpose. Do not fix it.

- **Tests:** how the platform shows a failed build and its log
- **Framework:** Node.js with TypeScript
- **Port:** 3000 (reads `PORT`)
- **Databases and services:** none
- **Variables:** `PORT` (optional)
- **Commands:** `npm ci`, `npm run build` (fails), `npm start`
