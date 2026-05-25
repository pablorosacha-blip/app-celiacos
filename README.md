# 🍽️ Restaurantes para Celíacos

App web para encontrar restaurantes aptos para celíacos cerca de tu ubicación, con integración a Google Maps.

## ✨ Características

- ✅ Geolocalización automática del usuario
- ✅ Mapa interactivo con Google Maps
- ✅ Listado de restaurantes celíacos ordenados por distancia
- ✅ Información completa: nombre, dirección, rating, horario, teléfono
- ✅ Links directos a Google Maps para cada restaurante
- ✅ Diseño responsive y moderno
- ✅ Interfaz intuitiva y amigable

## 🚀 Instalación

### Requisitos previos
- Node.js (v14 o superior)
- npm o yarn
- Google Maps API Key

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/pablorosacha-blip/app-celiacos.git
   cd app-celiacos
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar Google Maps API Key**
   - Ve a [Google Cloud Console](https://console.cloud.google.com/)
   - Crea un nuevo proyecto
   - Habilita "Maps JavaScript API" y "Geolocation API"
   - Crea una API Key
   - Copia `.env.example` a `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Agrega tu API Key en `.env.local`:
     ```
     REACT_APP_GOOGLE_MAPS_API_KEY=tu_api_key_aqui
     ```

4. **Ejecutar la aplicación en desarrollo**
   ```bash
   npm start
   ```
   La app se abrirá en `http://localhost:3000`

## 📦 Build para Producción

```bash
npm run build
```

Esto crea una carpeta `build` lista para desplegar.

## 🌐 Desplegar en Netlify

### Opción 1: Conectar con GitHub
1. Push el código a GitHub
2. Ve a [Netlify](https://netlify.com) e inicia sesión
3. Haz clic en "New site from Git"
4. Selecciona tu repositorio de GitHub
5. Configura:
   - Build command: `npm run build`
   - Publish directory: `build`
6. En variables de entorno, agrega:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=tu_api_key
   ```
7. Despliega

### Opción 2: Deploy directo desde CLI
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=build
```

## 📁 Estructura del Proyecto

```
app-celiacos/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── RestaurantList.jsx
│   │   └── RestaurantCard.jsx
│   ├── styles/
│   │   ├── RestaurantList.css
│   │   └── RestaurantCard.css
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🛠️ Tecnologías Utilizadas

- **React 18** - Librería de UI
- **@react-google-maps/api** - Integración con Google Maps
- **CSS3** - Estilos modernos y responsive
- **Geolocation API** - Obtener ubicación del usuario

## 📝 Próximas Mejoras

- [ ] Conectar con API real de restaurantes celíacos
- [ ] Base de datos local con más restaurantes
- [ ] Filtros avanzados (horario, distancia, rating)
- [ ] Sistema de autenticación de usuarios
- [ ] Guardar restaurantes favoritos
- [ ] Reseñas y comentarios de usuarios
- [ ] App móvil nativa (iOS/Android)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 👤 Autor

**Pablo Rosacha**
- GitHub: [@pablorosacha-blip](https://github.com/pablorosacha-blip)

## 📞 Soporte

Para reportar problemas o hacer sugerencias, abre un [Issue](https://github.com/pablorosacha-blip/app-celiacos/issues).

---

**¡Hecho con ❤️ para la comunidad celíaca!**
