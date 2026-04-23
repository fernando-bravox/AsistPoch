# Usar una imagen base de Node.js
FROM node:16

# Crear el directorio de trabajo
WORKDIR /app

# Copiar los archivos package.json y package-lock.json
COPY package*.json ./

# Instalar las dependencias
RUN npm install

# Copiar el código del servidor
COPY . .

# Exponer el puerto en el que el servidor escucha
EXPOSE 5000

# Comando para iniciar el servidor
CMD ["npm", "start"]