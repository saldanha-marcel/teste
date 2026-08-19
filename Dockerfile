FROM node:20-alpine

WORKDIR /app

# Copia dependências e esquemas
COPY package*.json ./
COPY prisma ./prisma/

# Instala dependências
RUN npm ci

# Copia todo o código fonte
COPY . .

# Gera o cliente do Prisma
RUN npx prisma generate

# Constrói a aplicação Next.js
RUN npm run build

# Expõe a porta 4000
EXPOSE 4000

ENV PORT=4000
ENV NODE_ENV=production

CMD ["npm", "run", "start", "--", "-p", "4000"]
