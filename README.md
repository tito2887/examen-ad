# Sistema Distribuido: API REST, MySQL y Telefonía SIP (Asterisk)

Proyecto de arquitectura distribuida que integra una base de datos MySQL, una API REST en Node.js con validación Joi, una interfaz web en HTML/JavaScript y un servidor Asterisk configurado con PJSIP para llamadas VoIP entre clientes de escritorio y móviles.

## Estructura del repositorio

* `db/`: script inicial (`init.sql`) para la base de datos.
* `backend/`: API REST en Node.js con rutas CRUD, validaciones Joi, migraciones y datos semilla (Knex).
* `frontend/`: interfaz web estática (`index.html`, `app.js`, `styles.css`, `config.js`).
* `asterisk/`: configuración de central telefónica PJSIP (`pjsip.conf`, `extensions.conf`, `rtp.conf`, `entrypoint.sh`).
* `compose.yaml`: orquestación de los contenedores de base de datos, backend y Asterisk.
* `.env.example`: plantilla de variables de entorno necesarias para el despliegue.

## Requisitos previos

* Máquina virtual o servidor Linux con Docker y Docker Compose instalados.
* Entorno con Node.js (o `npx serve`) para servir la vista del frontend en el host.
* Clientes SIP instalados para las pruebas de voz: MicroSIP en Windows y Zoiper en el teléfono móvil.
* Todos los equipos (VM, host y celular) deben estar conectados a la misma red local (modo Bridged en la VM) para que el audio RTP y el registro SIP funcionen sin bloqueos.

## 1. Despliegue desde cero en la VM

1. Clonar el repositorio y entrar al directorio del proyecto:
   ```bash
   git clone [https://github.com/tito2887/examen-ad.git](https://github.com/tito2887/examen-ad.git)
   cd examen-ad
