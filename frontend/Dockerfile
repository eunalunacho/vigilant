# pull official base image
FROM node:20-alpine

# set work directory
WORKDIR /app

# install dependencies
COPY package.json yarn.lock ./
RUN yarn install

# build
COPY . .
RUN yarn build

EXPOSE 3000