FROM eclipse-temurin:21-jdk-alpine

RUN apk add --no-cache nodejs npm \
  && addgroup -S sandbox && adduser -S sandbox -G sandbox

WORKDIR /app
COPY server.mjs ./server.mjs

USER sandbox
ENV PORT=8080
EXPOSE 8080

CMD ["node", "server.mjs"]
