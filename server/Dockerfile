FROM node:20-alpine

WORKDIR /app

COPY ./package*.json .

RUN npm ci

COPY . .

VOLUME [ "/app/data" ]

EXPOSE 3001

CMD ["npm", "start"]