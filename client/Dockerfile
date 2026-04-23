# Usar una imagen base de Node.js
FROM node:16

# Crear el directorio de trabajo
WORKDIR /app

# Copiar los archivos package.json y package-lock.json
COPY package*.json ./

# Instalar las dependencias
RUN npm install

# Copiar el código de la aplicación
COPY . .

# Construir la aplicación para producción
RUN npm run build

# Exponer el puerto 3000 donde corre React
EXPOSE 3000

# Ejecutar el cliente en modo producción
CMD ["npm", "start"]