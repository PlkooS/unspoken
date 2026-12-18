FROM node:24-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:24-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

RUN apk upgrade --no-cache

COPY package*.json ./
RUN npm ci --omit=dev

RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY --from=build /app/dist ./dist
COPY --from=build /app/views ./views
COPY --from=build /app/public ./public

ARG APP_VERSION=dev
ARG BUILD_DATE=onbekend

ENV APP_VERSION=$APP_VERSION
ENV BUILD_DATE=$BUILD_DATE

USER node

EXPOSE 3000
CMD ["node", "dist/app.js"]