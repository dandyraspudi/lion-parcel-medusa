# Stage build
FROM node:14 as builder

ARG ENV
ARG SENTRY_URL="https://sentry.thelionparcel.com"
ARG SENTRY_ORG="lionparcel"
ARG SENTRY_PROJECT="medusa"
ARG SENTRY_AUTH_TOKEN
# version number
ARG SENTRY_RELEASE
ARG SENTRY_DEBUG


WORKDIR /app

COPY package*.json ./

RUN git config --global url.https://github.com/.insteadOf git://github.com/
RUN git config --global url."https".insteadOf "git+https"


RUN mkdir /root/.ssh && chmod 0700 /root/.ssh
RUN ssh-keyscan -t rsa github.com >> /root/.ssh/known_hosts
RUN git config -l

RUN echo "StrictHostKeyChecking no " > /root/.ssh/config


RUN npm ci

COPY ./ .

RUN npm run build:${ENV}

# Stage runtime application
FROM nginx as production-stage

COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/nginx.conf /etc/nginx/conf.d/default.conf

RUN touch /var/run/nginx.pid && \
  chown nginx:nginx /var/run/nginx.pid &&\
  chown  -R nginx:nginx /var/cache/nginx

CMD ["nginx", "-g", "daemon off;"]
