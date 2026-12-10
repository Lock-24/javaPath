# JavaPath Isolated Java Sandbox Service

Dedicated containerized Java 21 (`javac` + `java`) execution microservice for JavaPath.
Designed to run separately on **Railway**, **Render**, **Fly.io**, or **Google Cloud Run** while the main Next.js website remains on **Vercel**.

```text
Vercel Website -> Vercel Backend (/api/compiler/run, /api/questions/submit)
  -> HTTPS + Bearer JAVA_SANDBOX_TOKEN -> Dedicated Docker Sandbox (OpenJDK 21)
```

## Security & Isolation
- Runs as unprivileged non-root user `sandbox` inside `eclipse-temurin:21-jdk-alpine`.
- Binds to `0.0.0.0:${PORT:-8080}`.
- Constant-time (`crypto.timingSafeEqual`) Bearer token authentication (`JAVA_SANDBOX_TOKEN`).
- Request size limits (`150 KB` JSON, `50 KB` source, `32 KB` stdin, max `25` test cases).
- Sliding-window rate limiting (`60` req/min/IP) and concurrent execution cap (`6`).
- Fresh `0700` temp directory per execution, stripped environment variables (no secrets passed to Java), JVM memory caps (`-Xmx128m -XX:MaxMetaspaceSize=64m`), `10s` compile timeout, `4s` execution timeout (kills entire process group), and automatic temp cleanup.

## Deploy on Railway (Recommended)
1. Push your repo (`Lock-24/javaPath`) to GitHub.
2. In **Railway** → **New Project** → **Deploy from GitHub repo** → select `Lock-24/javaPath`.
3. Open **Service Settings**:
   - **Root Directory**: `sandbox-service`
   - **Builder**: Dockerfile (`railway.toml` is already configured with `healthcheckPath = "/health"`).
4. Under **Variables**, add:
   - `JAVA_SANDBOX_TOKEN` = `<generate a strong random secret, e.g. openssl rand -hex 32>`
5. Under **Settings → Networking**, click **Generate Domain** (e.g. `https://javapath-sandbox-production.up.railway.app`).
6. Verify health check:
   - `GET https://<your-railway-domain>/health` → `{"ok":true,"service":"javapath-sandbox","jdk":"javac 21...","authEnabled":true}`

## Connect Vercel to Sandbox
In **Vercel → Project Settings → Environment Variables**, add:
- `JAVA_SANDBOX_URL` = `https://<your-railway-domain>` *(no trailing slash)*
- `JAVA_SANDBOX_TOKEN` = `<exact same token set on Railway>`

Then **Redeploy** your Vercel project.

## API Endpoints
- `GET /health` — Health & JDK readiness check (no auth required for platform health probes).
- `POST /run` — `{ "code": "...", "stdin": "..." }` → `{ success, stdout, stderr, compilationError, runtimeError, timedOut, executionTimeMs }`
- `POST /evaluate` — `{ "code": "...", "testCases": [...] }` → `{ allPassed, passedCount, totalCount, compilationError, results, totalTimeMs }`
