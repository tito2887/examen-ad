FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y asterisk gettext-base && rm -rf /var/lib/apt/lists/*

# pjsip.conf lleva la IP y las claves, así que se guarda como plantilla
# y el entrypoint lo genera al arrancar con los valores del .env
COPY pjsip.conf /etc/asterisk/pjsip.conf.template
COPY extensions.conf rtp.conf /etc/asterisk/
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 5060/udp
ENTRYPOINT ["/entrypoint.sh"]
