# Ejemplos del renderizado condicional (Fuente: Documentación de React)

## 1
```js
let content;
if (isLoggedIn) {
  content = <AdminPanel />;
} else {
  content = <LoginForm />;
}
return (
  <div>
    {content}
  </div>
);

```

## 2
```js
<div>
  {isLoggedIn ? (
    <AdminPanel />
  ) : (
    <LoginForm />
  )}
</div>

```

## 3

```js
<div>
  {isLoggedIn && <AdminPanel />}
</div>
```