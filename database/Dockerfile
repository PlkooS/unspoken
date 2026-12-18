FROM mongo:8

RUN apt-get update && \
    apt-get upgrade -y && \
    apt-get purge -y mongodb-database-tools && \
    rm -rf /var/lib/apt/lists/* \
           /opt/js-yaml \
           /js-yaml.js \
           /usr/local/bin/gosu

COPY init.js /docker-entrypoint-initdb.d/init.js

USER mongodb