FROM php:8.3-cli
WORKDIR /app
COPY public /app/public
EXPOSE 10000
CMD ["sh", "-c", "php -S 0.0.0.0:${PORT:-10000} -t /app/public"]
