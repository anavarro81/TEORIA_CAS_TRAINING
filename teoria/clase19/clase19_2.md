# 🏁 La Carrera

**En parejas **

A partir del siguiente HTML simple:

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="styles.css" />
    <title>La Carrera</title>
  </head>
  <body>
    🐢 🐇 💤 🏁 🏆
    <p>¡La constancia vence!</p>
  </body>
</html>
```

Realiza usando media queries la siguiente animación:

---

![Especificación visual de la carrera](../../assets/clase19/spec.svg)

---

## Lo que tiene que pasar en cada momento

| Ancho de ventana | Qué se ve                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| Muy estrecha     | Solo el escenario: cielo y hierba. Ningún personaje visible.                                                        |
| 200px            | Aparece la tortuga 🐢 en el lado izquierdo.                                                                         |
| 400px            | Aparece la liebre 🐇, también en el lado izquierdo.                                                                 |
| 600px            | La liebre ha adelantado y está en el centro. Aparece la meta 🏁 en el lado derecho. La tortuga apenas se ha movido. |
| 800px            | La liebre llega cerca de la meta… y se duerme 💤. La tortuga sigue avanzando despacio.                              |
| 1000px           | La tortuga alcanza la meta 🏁. La liebre sigue dormida.                                                             |
| 1200px           | Desaparece todo. Solo queda el trofeo 🏆 y el texto **"¡La constancia vence!"**                                     |

---

## Reglas

- Tenéis que crear el HTML y el CSS completos vosotros.
- El `index.html` que os damos ya tiene los emojis. No lo modifiquéis.
- No hay una solución única. Cada pareja puede tomar sus propias decisiones.
- Si terminais antes de tiempo: añadid algo a la historia que no estaba en el enunciado.
