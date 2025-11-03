FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm","run","dev","--","--host"]