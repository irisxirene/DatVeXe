FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_API_GATEWAY_URL=""
ENV VITE_API_GATEWAY_URL=${VITE_API_GATEWAY_URL}
RUN npm run build

FROM nginx:1.27-alpine
RUN apk add --no-cache tzdata
ENV TZ=Asia/Ho_Chi_Minh
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
