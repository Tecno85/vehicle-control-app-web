// En Android, la app instalada lleva otro ícono y otra pantalla al abrir (sesión 34). index.html hace la
// misma pregunta para escoger el manifiesto antes de que cargue la app.
export const ES_ANDROID = /Android/.test(navigator.userAgent)
