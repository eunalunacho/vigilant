# # react
# FROM node:20-alpine as build

# # set work directory
# WORKDIR /app

# # install dependencies
# COPY package.json yarn.lock ./
# RUN yarn install --frozen-lockfile

# # build
# COPY . .
# # ENV NODE_ENV=production
# # RUN yarn build --mode production
# RUN yarn build 

# # nginx
# FROM nginx:alpine 
# COPY --from=build /app/build /usr/share/nginx/html