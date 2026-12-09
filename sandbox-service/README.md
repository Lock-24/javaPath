# JavaPath Isolated Java Sandbox Service

Standard Vercel Serverless Functions (`nodejs20.x`) do not bundle a JDK (`javac`/`java`). Deploy this lightweight non-root OpenJDK 21 microservice on **Render**, **Railway**, **Fly.io**, or **Google Cloud Run**, then configure two environment variables in Vercel:

- `JAVA_SANDBOX_URL=https://your-sandbox-service.onrender.com`
- `JAVA_SANDBOX_TOKEN=your-strong-secret-token`

## Endpoints
- `GET /health` → `{ ok: true, service: "javapath-sandbox" }`
- `POST /run` `{ code, stdin }` → Compiles and executes Java inside a fresh `0700` temp directory with `-Xmx128m` memory caps and 4s execution timeout.
- `POST /evaluate` `{ code, testCases }` → Compiles once and evaluates all public + hidden test cases without returning hidden case inputs/outputs.

## Alternative Providers
You can also point `src/lib/java-runner.ts` at Judge0 or Piston via:
- `JUDGE0_API_URL` (+ optional `JUDGE0_API_KEY`)
- `PISTON_API_URL`
