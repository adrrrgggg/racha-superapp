# Racha
`npm install && npm run dev`. En Codemagic, elige el flujo `android-debug`.
- Cambia `appId` en capacitor.config.json antes de publicar.
- Nuevo reto: archivo en src/games, alta en games/index.js y en data/catalog.json.
- Kill switch: `killSwitchUrl` apunta a un JSON `{"enabled":false}` (con CORS).
- Cambia `appId` solo en capacitor.config.json.
- Modos y microjuegos se apagan con `enabled:false` en catalog.json (`modes` y `games`).
- Anuncios: sustituye el proveedor en src/core/ads.js.

## Súper App (shell)
- La navegación vive en `src/main.js` (pestañas: Racha, Reto del día, Historias, Retos por código, Utilidades, Métricas y ajustes) y `src/style.css`. El juego sigue dibujándose en el canvas desde `src/core/engine.js`; el shell solo decide qué pantalla se muestra.
- La barra inferior se oculta durante la partida, los resultados y la tarjeta, así el intersticial con cooldown de `AdBridge.between()` se sigue evaluando al salir de resultados. No hay banners.
- Recompensados y su origen: `reward_revive`, `reward_double`, `reward_pack:theme` (tema neón) y `reward_pack:story` (historias). Se ven en Métricas.
- Teclado: `main.js` ajusta la altura al área visible (`visualViewport`) y lleva el campo activo a la vista.
- Tarjeta PNG: si Compartir no existe, no admite archivos o falla, queda la tarjeta en pantalla con el aviso de hacer captura.

## appId
Cámbialo **únicamente** en `capacitor.config.json` (`"appId":"com.ejemplo.racha"`). `codemagic.yaml` no lo contiene: el flujo `android-debug` ejecuta `npx cap add android` y toma el valor de ese archivo. La carpeta `android/` se genera en Codemagic y no se sube al repositorio.
