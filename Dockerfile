FROM node:20-alpine AS base
WORKDIR /usr/src/app

COPY package.json yarn.lock ./

# ---------- DEV STAGE ----------
FROM base AS dev
RUN yarn install
COPY . .
EXPOSE 3000
CMD ["yarn", "start:dev"]


# ---------- BUILD STAGE ----------
FROM base AS builder
RUN yarn install --production=false
COPY . .
RUN yarn build

# ---------- PROD STAGE ----------
FROM node:20-alpine AS prod
WORKDIR /usr/src/app

COPY package.json yarn.lock ./
RUN yarn install --production

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/main.js"]
