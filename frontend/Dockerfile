# syntax=docker/dockerfile:1.7

FROM node:20-alpine AS builder
WORKDIR /app
ARG PUBLIC_HOST=localhost
ENV VITE_ROOT_API_URL=http://${PUBLIC_HOST}:9000/api
ENV VITE_GATEWAY_API_URL=http://${PUBLIC_HOST}:9000/api
ENV VITE_REMOTE_2=http://${PUBLIC_HOST}:8001
ENV VITE_REMOTE_3=http://${PUBLIC_HOST}:8002
ENV VITE_REMOTE_4=http://${PUBLIC_HOST}:8003
ENV VITE_REMOTE_5=http://${PUBLIC_HOST}:8004
ENV VITE_REMOTE_6=http://${PUBLIC_HOST}:8005
ENV VITE_REMOTE_7=http://${PUBLIC_HOST}:8006
ENV VITE_REMOTE_8=http://${PUBLIC_HOST}:8007
ENV VITE_REMOTE_9=http://${PUBLIC_HOST}:8008
ENV VITE_REMOTE_4210=http://${PUBLIC_HOST}:8009
ENV VITE_REMOTE_4211=http://${PUBLIC_HOST}:8013
ENV VITE_REMOTE_4212=http://${PUBLIC_HOST}:8010
ENV VITE_REMOTE_4213=http://${PUBLIC_HOST}:8011
ENV VITE_REMOTE_4214=http://${PUBLIC_HOST}:8012
ENV VITE_REMOTE_4215=http://${PUBLIC_HOST}:8014

COPY package*.json ./
RUN npm ci

COPY . .
RUN rm -rf .nx
RUN find apps -type d -name dist -prune -exec rm -rf {} +
RUN npx nx reset
RUN NX_DAEMON=false NX_NO_COLOR=1 CI=true npx nx run-many -t build -p shell main-warehouse clients workers pos branches online-shop inspection suppliers branch-pos branch-movements branch-inventory branch-inspection core-settings branch-user --skip-nx-cache --parallel=1

FROM nginx:alpine AS runner
ENV APP_ROOT=/srv/apps/shell/dist

COPY --from=builder /app/apps /srv/apps
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
