# Subir proyecto React + Vite a GitHub

## Pasos

**1. Inicializar el repositorio local**
```bash
git init
```

**2. Añadir todos los archivos y hacer el primer commit**
```bash
git add .
git commit -m "Initial commit"
```

**3. Crear el repositorio en GitHub**
Ir a [github.com](https://github.com) → botón **New** → poner nombre → **Create repository**. Sin inicializar con README ni .gitignore.

**4. Enlazar el repositorio local con GitHub**
```bash
git remote add origin https://github.com/tu-usuario/nombre-repo.git
```
> La URL la encuentras en tu repo → botón verde **Code** → pestaña **HTTPS**

**5. Verificar que el remote se añadió correctamente**
```bash
git remote -v
```
> Debe aparecer `origin` (no `orign` ni otro). Si hay un error de nombre, corrígelo con:
> ```bash
> git remote rename nombre-incorrecto origin
> ```

**6. Subir el código**
```bash
git branch -M main
git push -u origin main
```

## Modificadores de git branch y git push

### `git branch -M main`

- `-M` → Renombra la rama actual a `main` forzando el cambio, aunque ya exista una rama con ese nombre.

### `git push -u origin main`

- `-u` → (`--set-upstream`) Vincula la rama local con la rama remota. Solo es necesario la primera vez; a partir de ahí con `git push` es suficiente, ya sabe a dónde subir.
- `origin` → Nombre del repositorio remoto.
- `main` → Rama que se sube.