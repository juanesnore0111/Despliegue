# Usamos Nginx.
FROM nginx:alpine

# Copiamos tu código al directorio donde Nginx sirve la web
COPY . /usr/share/nginx/html

# Exponemos el puerto estándar
EXPOSE 80

# Comando para que el servidor esté siempre activo
CMD ["nginx", "-g", "daemon off;"]
