# Emergency Events - App de registro (Prototype)

Pequeño prototipo para registrar eventos/misiones con fecha, título, descripción y foto. Los datos se guardan localmente en AsyncStorage.

Requisitos:
- Node.js LTS
- Powershell (Windows)
- Expo (se puede usar via npx)

Pasos rápidos (PowerShell):

```powershell
# 1) Crear proyecto con Expo (si aún no lo hiciste fuera de este scaffold)
# npx create-expo-app emergency-events
cd c:\Users\yendr\OneDrive\Desktop\911\emergency-events

# 2) Instalar dependencias
npx expo install expo-image-picker @react-native-async-storage/async-storage react-native-safe-area-context react-native-screens
npm install @react-navigation/native @react-navigation/native-stack uuid

# 3) Iniciar
npm run start
```

Uso:
- Abrir la app → Botón "Añadir evento" → completar título/descripcion → tomar o elegir foto → Guardar.
- En la lista tocar un evento para ver detalles y la foto.

Notas:
- Las fotos se guardan como URI (archivo de la galería o cámara). En un caso de producción, puede ser necesario copiar las imágenes a un almacenamiento gestionado (FileSystem) o subir a servidor.
- Para entregar en GitHub: inicializa git, crea repo y push. Si tienes GitHub CLI, puedes ejecutar `gh repo create NAME --public --source=. --push`.
