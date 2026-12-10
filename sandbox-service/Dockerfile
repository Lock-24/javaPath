FROM eclipse-temurin:21-jdk-alpine

# Install Node.js 20+ for the HTTP sandbox controller and verify JDK binaries
RUN apk add --no-cache nodejs \
  && javac -version \
  && java -version \
  && addgroup -S sandbox \
  && adduser -S sandbox -G sandbox

WORKDIR /app
COPY --chown=sandbox:sandbox server.mjs ./server.mjs

USER sandbox

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 8080) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.mjs"]
