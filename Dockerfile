# Use the lightweight Nginx Alpine image
FROM nginx:alpine

# Create the directory structure where your application files live
RUN mkdir -p /var/www/dev/app-test

# Copy your local static website files into the container's root directory
# (Assumes your HTML files are in a local folder named 'dist' or 'public'. Change '.' to your folder name if needed)
COPY . /var/www/dev/app-test

# Copy your custom Nginx configuration over the default one
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 7202 to tell Docker which port the container listens on
EXPOSE 7203
# Start Nginx in the foreground so the container stays active
CMD ["nginx", "-g", "daemon off;"]