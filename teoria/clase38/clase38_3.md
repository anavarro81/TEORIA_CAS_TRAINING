# Dos ejemplos de API Rest con Spring

La estructura de los dos proyectos es la siguiente: 

```
src/
├── main/
│   ├── java/com/example/biblioteca/
│   │   ├── model/
│   │   │   └── Libro.java
│   │   ├── repository/
│   │   │   └── LibroRepository.java
│   │   ├── service/
│   │   │   └── LibroService.java
│   │   └── controller/
│   │       └── LibroController.java
│   └── resources/
│       └── application.properties
```

## Un proyecto Spring tiene esta estructura típica:

1. Paquete principal (com.example.proyecto): Clase principal con anotación @SpringBootApplication

2. Subpaquetes:

- controller: Contiene los controladores REST

- service: Contiene la lógica de negocio

- repository: Interfaces para acceso a datos

- model: Entidades y objetos de dominio

3. Recursos:

- application.properties: Configuración de la aplicación

4. pom.xml:

- Dependencias y configuración del proyecto Maven

## Sping + MongoDB

### src/main/java/com/example/biblioteca/model/Libro.java

```java

package com.example.biblioteca.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "libros")
public class Libro {
    @Id
    private String id;
    private String titulo;
    private Double precio;
    private String isbn;
    private String autor;

    // Getters y Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public Double getPrecio() { return precio; }
    public void setPrecio(Double precio) { this.precio = precio; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public String getAutor() { return autor; }
    public void setAutor(String autor) { this.autor = autor; }
}
```

### src/main/java/com/example/biblioteca/repository/LibroRepository.java
```java
package com.example.biblioteca.repository;

import com.example.biblioteca.model.Libro;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface LibroRepository extends MongoRepository<Libro, String> {
}
```

### src/main/java/com/example/biblioteca/service/LibroService.java
```java
package com.example.biblioteca.service;

import com.example.biblioteca.model.Libro;
import com.example.biblioteca.repository.LibroRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LibroService {

    @Autowired
    private LibroRepository libroRepository;

    public List<Libro> getAllLibros() {
        return libroRepository.findAll();
    }

    public Optional<Libro> getLibroById(String id) {
        return libroRepository.findById(id);
    }

    public Libro createLibro(Libro libro) {
        return libroRepository.save(libro);
    }

    public Libro updateLibro(String id, Libro libroDetails) {
        Libro libro = libroRepository.findById(id).orElseThrow();
        libro.setTitulo(libroDetails.getTitulo());
        libro.setPrecio(libroDetails.getPrecio());
        libro.setIsbn(libroDetails.getIsbn());
        libro.setAutor(libroDetails.getAutor());
        return libroRepository.save(libro);
    }

    public void deleteLibro(String id) {
        libroRepository.deleteById(id);
    }
}

```

### src/main/java/com/example/biblioteca/controller/LibroController.java

```java
package com.example.biblioteca.controller;

import com.example.biblioteca.model.Libro;
import com.example.biblioteca.service.LibroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/libros")
public class LibroController {

    @Autowired
    private LibroService libroService;

    @GetMapping
    public ResponseEntity<List<Libro>> getAllLibros() {
        return new ResponseEntity<>(libroService.getAllLibros(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Libro> getLibroById(@PathVariable String id) {
        Optional<Libro> libro = libroService.getLibroById(id);
        return libro.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                   .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<Libro> createLibro(@RequestBody Libro libro) {
        return new ResponseEntity<>(libroService.createLibro(libro), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Libro> updateLibro(@PathVariable String id, @RequestBody Libro libro) {
        return new ResponseEntity<>(libroService.updateLibro(id, libro), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLibro(@PathVariable String id) {
        libroService.deleteLibro(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}

```

### application.properties

```
spring.data.mongodb.uri=mongodb://localhost:27017/biblioteca
server.port=8080

```

### Estructura del proyecto Maven (pom.xml) -> Gestor de dependencias (algo como el package.json)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-mongodb</artifactId>
        </dependency>
    </dependencies>
</project>

```

### Ejecución: 

```
mvn spring-boot:run
```

### Endpoints disponibles:

```

GET    /api/libros       - Listar todos los libros
GET    /api/libros/{id}  - Obtener libro por ID
POST   /api/libros       - Crear nuevo libro
PUT    /api/libros/{id}  - Actualizar libro
DELETE /api/libros/{id}  - Eliminar libro

```

### JSON para pruebas: 

```js
{
    "titulo": "Cien años de soledad",
    "precio": 25.99,
    "isbn": "978-0307350483",
    "autor": "Gabriel García Márquez"
}
```


## Sping + MySQL

### src/main/java/com/example/biblioteca/model/Libro.java

```java
package com.example.biblioteca.model;

import jakarta.persistence.*;

@Entity
@Table(name = "libros")
public class Libro {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String titulo;
    
    @Column(nullable = false)
    private Double precio;
    
    @Column(unique = true, length = 13)
    private String isbn;
    
    @Column(nullable = false, length = 50)
    private String autor;

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public Double getPrecio() { return precio; }
    public void setPrecio(Double precio) { this.precio = precio; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public String getAutor() { return autor; }
    public void setAutor(String autor) { this.autor = autor; }
}


```

### src/main/java/com/example/biblioteca/repository/LibroRepository.java
```java
package com.example.biblioteca.repository;

import com.example.biblioteca.model.Libro;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LibroRepository extends JpaRepository<Libro, Long> {
}

```

### src/main/java/com/example/biblioteca/service/LibroService.java
```java
package com.example.biblioteca.service;

import com.example.biblioteca.model.Libro;
import com.example.biblioteca.repository.LibroRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LibroService {

    private final LibroRepository libroRepository;

    public LibroService(LibroRepository libroRepository) {
        this.libroRepository = libroRepository;
    }

    public List<Libro> getAllLibros() {
        return libroRepository.findAll();
    }

    public Optional<Libro> getLibroById(Long id) {
        return libroRepository.findById(id);
    }

    public Libro createLibro(Libro libro) {
        return libroRepository.save(libro);
    }

    public Libro updateLibro(Long id, Libro libroDetails) {
        Libro libro = libroRepository.findById(id).orElseThrow();
        libro.setTitulo(libroDetails.getTitulo());
        libro.setPrecio(libroDetails.getPrecio());
        libro.setIsbn(libroDetails.getIsbn());
        libro.setAutor(libroDetails.getAutor());
        return libroRepository.save(libro);
    }

    public void deleteLibro(Long id) {
        libroRepository.deleteById(id);
    }
}

```

### src/main/java/com/example/biblioteca/controller/LibroController.java

```java
package com.example.biblioteca.controller;

import com.example.biblioteca.model.Libro;
import com.example.biblioteca.service.LibroService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/libros")
public class LibroController {

    private final LibroService libroService;

    public LibroController(LibroService libroService) {
        this.libroService = libroService;
    }

    @GetMapping
    public ResponseEntity<List<Libro>> getAllLibros() {
        return new ResponseEntity<>(libroService.getAllLibros(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Libro> getLibroById(@PathVariable Long id) {
        Optional<Libro> libro = libroService.getLibroById(id);
        return libro.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                   .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<Libro> createLibro(@RequestBody Libro libro) {
        return new ResponseEntity<>(libroService.createLibro(libro), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Libro> updateLibro(@PathVariable Long id, @RequestBody Libro libro) {
        return new ResponseEntity<>(libroService.updateLibro(id, libro), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLibro(@PathVariable Long id) {
        libroService.deleteLibro(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}

```

### application.properties

```
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/biblioteca
spring.datasource.username=root
spring.datasource.password=tu_contraseña
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

```

### Estructura del proyecto Maven (pom.xml) -> Gestor de dependencias (algo como el package.json)

```xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>
</dependencies>

```

### Ejecución: 

```
mvn spring-boot:run
```

### Endpoints disponibles:

```

GET    /api/libros       - Listar todos los libros
GET    /api/libros/{id}  - Obtener libro por ID
POST   /api/libros       - Crear nuevo libro
PUT    /api/libros/{id}  - Actualizar libro
DELETE /api/libros/{id}  - Eliminar libro

```

### JSON para pruebas: 

```js
{
    "titulo": "Cien años de soledad",
    "precio": 25.99,
    "isbn": "978-0307350483",
    "autor": "Gabriel García Márquez"
}
```