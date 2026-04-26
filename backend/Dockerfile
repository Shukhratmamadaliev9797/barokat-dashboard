# syntax=docker/dockerfile:1.7

FROM node:20-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS runner
ENV NODE_ENV=production
ENV HEALTHCHECK_PATH=/health
ENV HEALTHCHECK_PORT=5000
WORKDIR /usr/src/app

RUN apk add --no-cache postgresql-client

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

COPY --from=builder /usr/src/app/dist ./dist
COPY entrypoint.sh ./entrypoint.sh

RUN chmod +x ./entrypoint.sh

EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD node -e "const http=require('http');const port=process.env.HEALTHCHECK_PORT||5000;const path=process.env.HEALTHCHECK_PATH||'/health';const req=http.request({host:'127.0.0.1',port,path,timeout:4000},res=>{process.exit(res.statusCode&&res.statusCode<500?0:1);});req.on('error',()=>process.exit(1));req.end();"
CMD ["sh", "/usr/src/app/entrypoint.sh"]
