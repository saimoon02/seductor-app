FROM node:22-alpine

WORKDIR /app

# Copiar únicamente los archivos necesarios de producción
COPY package.json server.js index.html landing.html admin.html privacidad.html terminos.html ./
COPY css ./css
COPY js ./js
COPY assets ./assets

# Crear volumen persistente con permisos para usuario no-root
RUN mkdir -p /app/data/progress && chown -R node:node /app

USER node

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    DATA_DIR=/app/data

EXPOSE 3000

VOLUME ["/app/data"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
