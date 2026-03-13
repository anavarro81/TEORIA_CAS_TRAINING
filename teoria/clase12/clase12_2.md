# Ejercicio

A partir de este código:

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:      #0d0d0f;
      --surface: #16161a;
      --card:    #1e1e24;
      --accent:  #e8c547;
      --accent2: #e8773e;
      --text:    #ececec;
      --muted:   #7a7a8c;
      --border:  #2a2a35;
    }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding: 2rem 1rem 4rem;
    }

    header {
      text-align: center;
      margin-bottom: 3rem;
    }
    header h1 {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(3rem, 8vw, 6rem);
      letter-spacing: .06em;
      color: var(--accent);
      line-height: 1;
    }
    header p {
      color: var(--muted);
      font-size: .9rem;
      margin-top: .4rem;
      letter-spacing: .08em;
      text-transform: uppercase;
    }

    #cartelera {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.25rem;
      max-width: 900px;
      margin: 0 auto 3rem;
    }

    div.pelicula {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1.1rem 1.2rem;
      transition: border-color .2s, transform .2s;
    }
    div.pelicula:hover {
      border-color: var(--accent);
      transform: translateY(-3px);
    }

    div.pelicula h3 {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.3rem;
      letter-spacing: .04em;
      color: var(--accent);
      margin-bottom: .4rem;
    }

    div.pelicula p {
      font-size: .9rem;
      color: var(--text);
      margin-bottom: .5rem;
    }

    div.pelicula span {
      font-size: .8rem;
      color: var(--muted);
    }

    .indice {
      display: inline-block;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--accent2);
      font-size: .7rem;
      letter-spacing: .08em;
      padding: .15rem .45rem;
      border-radius: 4px;
      margin-bottom: .6rem;
      font-family: monospace;
    }

    .btn-wrap {
      text-align: center;
      margin-bottom: 2rem;
    }
    button {
      padding: .75rem 2.5rem;
      background: var(--accent);
      color: #0d0d0f;
      border: none;
      border-radius: 8px;
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.15rem;
      letter-spacing: .08em;
      cursor: pointer;
      transition: background .2s, transform .15s;
    }
    button:hover { background: #f0d060; transform: scale(1.02); }

    #resultado {
      max-width: 500px;
      margin: 0 auto;
      padding: 1rem 1.3rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 1rem;
      color: var(--accent2);
      text-align: center;
      display: none;
    }
    #resultado.visible { display: block; }
```

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cartelera de Cine — Ejercicio DOM</title>
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="estilos.css">
</head>
<body>

  <header>
    <h1>Cartelera</h1>
    <p>Ejercicio de navegación DOM</p>
  </header>

  <div id="cartelera">

    <div class="pelicula">
      <span class="indice">índice 0</span>
      <h3>Mulholland Drive</h3>
      <p>David Lynch</p>
      <span>2001</span>
    </div>

    <div class="pelicula">
      <span class="indice">índice 1</span>
      <h3>Parásitos</h3>
      <p>Bong Joon-ho</p>
      <span>2019</span>
    </div>

    <div class="pelicula">
      <span class="indice">índice 2</span>
      <h3>Blade Runner 2049</h3>
      <p>Denis Villeneuve</p>
      <span>2017</span>
    </div>

    <div class="pelicula">
      <span class="indice">índice 3</span>
      <h3>Mad Max: Fury Road</h3>
      <p>George Miller</p>
      <span>2015</span>
    </div>

    <div class="pelicula">
      <span class="indice">índice 4</span>
      <h3>Annihilation</h3>
      <p>Alex Garland</p>
      <span>2018</span>
    </div>

    <div class="pelicula">
      <span class="indice">índice 5</span>
      <h3>Roma</h3>
      <p>Alfonso Cuarón</p>
      <span>2018</span>
    </div>

  </div>

  <div class="btn-wrap">
    <button onclick="obtenerDato()">Obtener dato</button>
  </div>
  <div id="resultado"></div>

  <script>
    function obtenerDato() {
      // ► TU CÓDIGO VA AQUÍ ◄
      // 1. Pide al usuario el índice de la película (0-5) con prompt()
      // 2. Pide qué dato quiere: "titulo", "director" o "año"
      // 3. Navega el DOM usando solo getElementsByTagName
      // 4. Muestra 

      document.getElementById("resultado").className = "";
    }
  </script>

</body>
</html>

```

1. Pide al usuario con prompt() el índice de la película que quiere consultar (0–5)

2. Pide con otro prompt() qué dato quiere: titulo, director o año

3. Navega por el DOM usando únicamente getElementsByTagName para obtener el dato que quiere el usuario

4. Muéstrale el resultado al usuario.