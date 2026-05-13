FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY prisma ./prisma
COPY next.config.js ./
COPY tsconfig.json ./
COPY src ./src
COPY README.md ./

RUN npm install
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
