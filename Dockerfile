FROM node:22-bookworm-slim
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev
COPY backend/ ./
COPY public/ /app/public/
USER node

EXPOSE 3000

CMD ["node", "server.js"]


