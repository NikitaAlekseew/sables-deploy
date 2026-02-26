FROM node:20-alpine
WORKDIR /client
COPY package.json .
COPY package-lock.json .
RUN npm ci
COPY . .
EXPOSE 5173
CMD [ "npm", "run", "dev" ]