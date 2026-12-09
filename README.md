# Invitación digital · María Camila (23)

## Ejecutar
Abre `index.html` en el navegador (o sírvelo con cualquier hosting estático: Netlify, GitHub Pages, Vercel).

## Personalizar (todo en `js/app.js`, bloque `CONFIG`)
- `eventDate`: `"2026-12-11T20:00"` activa la cuenta regresiva (vacío = mensaje "por confirmar").
- `eventDateLabel`, `eventTimeLabel`, `venue`, `address`, `dressCode`, `notes`: textos de las tarjetas. Los vacíos muestran "por confirmar"; vestimenta e indicaciones se ocultan si quedan vacías.
- `whatsappNumber`: con código de país, sin `+` (ej. `573001234567`). El RSVP abre WhatsApp con el mensaje listo. No se guarda nada en ninguna base de datos.

## Fotos (`assets/fotos/`)
`bebe-1.jpg`, `infancia-1.jpg`, `infancia-2.jpg`, `adolescencia-1.jpg`, `adolescencia-2.jpg`, `actual-1.jpg`, `actual-2.jpg`, `actual-3.jpg`.
Mientras falten, se muestra un marco plateado con el nombre del archivo. Recomendado: JPG de ~1200 px de lado largo, menos de 300 KB (usa squoosh.app).
Para más fotos, duplica un `<figure class="frame">` en `index.html`.

## Música
Coloca tu archivo de audio legal en `assets/musica.mp3` (o cambia `musicSrc`; si prefieres `musica-bts.mp3`, ajústalo ahí). Suena al pulsar "Descubrir invitación" a volumen 30 % (`musicVolume`). Si el archivo no existe, el botón de música se oculta solo.

## Notas
- Las fuentes vienen de Google Fonts (requieren internet; hay alternativas de respaldo).
- Respeta `prefers-reduced-motion`.
