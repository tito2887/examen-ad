#!/bin/sh
# Genera pjsip.conf con la IP y las claves del .env y luego arranca Asterisk
set -e

envsubst '${HOST_IP} ${LOCAL_NET} ${SIP_PASS_1001} ${SIP_PASS_2001}' \
  < /etc/asterisk/pjsip.conf.template > /etc/asterisk/pjsip.conf

echo "[Asterisk] pjsip.conf generado con HOST_IP=${HOST_IP} y LOCAL_NET=${LOCAL_NET}"

exec asterisk -f -U asterisk -G asterisk
