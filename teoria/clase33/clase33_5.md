# Flujo integrado de debug

Cuando algo falla, la pregunta no es "¿qué herramienta abro?" sino "¿qué tipo de problema es?". Cada tipo de bug tiene su herramienta natural.

---

### Las tres preguntas

```
¿El problema es visual o de estructura?
    → Panel Elements

¿El problema es que los datos no llegan o llegan mal?
    → Network + Consola

¿El problema es de estado o props en React?
    → React DevTools + Debugger
```

---

### En la práctica

**"Mi componente no se ve bien"**
Abre Elements, selecciona el elemento y mira el panel Styles. Busca propiedades tachadas o valores inesperados en Computed.

**"Mis datos no aparecen en pantalla"**
Abre Network, filtra por Fetch/XHR y comprueba si la petición existe, qué código de respuesta tiene y qué devuelve en Response. Si la petición ni aparece, el problema está antes del `fetch` — pon un breakpoint justo antes y comprueba que se ejecuta.

**"El componente no actualiza cuando debería"**
Abre React DevTools, selecciona el componente y observa el estado mientras interactúas. Si el estado cambia pero la pantalla no, el problema es el renderizado. Si el estado no cambia, el problema está en el evento o en la lógica que llama al `setState`.

**"Tengo un error rojo en consola"**
Lee el tipo de error y el mensaje. Haz click en el enlace del stack trace. Si no está claro, pon un breakpoint en esa línea y ejecuta paso a paso con Step Over hasta encontrar el valor inesperado.

---

### Regla general

> Empieza siempre por la consola — si hay un error, léelo antes de hacer nada más. El 80% de las veces el error te dice exactamente qué falló y dónde.

Solo cuando no hay error en consola o el error no es suficientemente descriptivo, abres el resto de herramientas.

---

### El orden de apertura que funciona

```
1. Consola           → ¿hay algún error?
2. Network           → ¿llegan los datos?
3. React DevTools    → ¿el estado es el esperado?
4. Breakpoint        → ¿qué valor tiene X en este momento exacto?
```

No hace falta abrir los cuatro siempre. En cuanto uno te da la respuesta, paras.