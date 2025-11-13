# Configuración de CORS para Spring Boot

## Opción 1: Configuración Global (Recomendada)

Crea una clase de configuración en tu proyecto Spring Boot:

```java
package com.parquehotel.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();
        
        // Permitir credenciales
        config.setAllowCredentials(true);
        
        // Orígenes permitidos
        config.setAllowedOrigins(Arrays.asList(
            "http://localhost:5173",
            "http://localhost:3000",
            "https://parquehotel.com" // Producción
        ));
        
        // Headers permitidos
        config.setAllowedHeaders(Arrays.asList(
            "Origin",
            "Content-Type",
            "Accept",
            "Authorization",
            "X-Requested-With"
        ));
        
        // Métodos HTTP permitidos
        config.setAllowedMethods(Arrays.asList(
            "GET",
            "POST",
            "PUT",
            "DELETE",
            "PATCH",
            "OPTIONS"
        ));
        
        // Tiempo de caché de preflight
        config.setMaxAge(3600L);
        
        source.registerCorsConfiguration("/api/**", config);
        return new CorsFilter(source);
    }
}
```

## Opción 2: Usando WebMvcConfigurer

```java
package com.parquehotel.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "http://localhost:5173",
                    "http://localhost:3000"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
```

## Configuración en application.properties

```properties
# Puerto del servidor
server.port=8080

# Contexto de la aplicación
server.servlet.context-path=/

# CORS (opcional, complementa la configuración Java)
spring.web.cors.allowed-origins=http://localhost:5173,http://localhost:3000
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,PATCH,OPTIONS
spring.web.cors.allowed-headers=*
spring.web.cors.max-age=3600
```

## Controladores de Ejemplo

### AuthController

```java
package com.parquehotel.controller;

import com.parquehotel.dto.LoginRequest;
import com.parquehotel.dto.LoginResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        // Lógica de autenticación
        LoginResponse response = new LoginResponse();
        response.setEmail(request.getEmail());
        response.setName("Administrador");
        response.setRole("ADMIN");
        response.setToken("jwt-token-aqui");
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/validate")
    public ResponseEntity<Void> validateToken() {
        return ResponseEntity.ok().build();
    }
}
```

### PasajerosController

```java
package com.parquehotel.controller;

import com.parquehotel.model.Pasajero;
import com.parquehotel.service.PasajeroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pasajeros")
public class PasajerosController {

    @Autowired
    private PasajeroService pasajeroService;

    @GetMapping
    public ResponseEntity<List<Pasajero>> getAll() {
        return ResponseEntity.ok(pasajeroService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Pasajero> getById(@PathVariable Long id) {
        return ResponseEntity.ok(pasajeroService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Pasajero> create(@RequestBody Pasajero pasajero) {
        return ResponseEntity.ok(pasajeroService.save(pasajero));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pasajero> update(@PathVariable Long id, @RequestBody Pasajero pasajero) {
        pasajero.setId(id);
        return ResponseEntity.ok(pasajeroService.update(pasajero));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        pasajeroService.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/search")
    public ResponseEntity<List<Pasajero>> search(@RequestParam String q) {
        return ResponseEntity.ok(pasajeroService.search(q));
    }
}
```

### HabitacionesController

```java
package com.parquehotel.controller;

import com.parquehotel.model.Habitacion;
import com.parquehotel.service.HabitacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/habitaciones")
public class HabitacionesController {

    @Autowired
    private HabitacionService habitacionService;

    @GetMapping
    public ResponseEntity<List<Habitacion>> getAll() {
        return ResponseEntity.ok(habitacionService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Habitacion> getById(@PathVariable Long id) {
        return ResponseEntity.ok(habitacionService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Habitacion> create(@RequestBody Habitacion habitacion) {
        return ResponseEntity.ok(habitacionService.save(habitacion));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Habitacion> update(@PathVariable Long id, @RequestBody Habitacion habitacion) {
        habitacion.setId(id);
        return ResponseEntity.ok(habitacionService.update(habitacion));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        habitacionService.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/disponibles")
    public ResponseEntity<List<Habitacion>> getDisponibles(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut) {
        return ResponseEntity.ok(habitacionService.findDisponibles(checkIn, checkOut));
    }
}
```

### ReservasController

```java
package com.parquehotel.controller;

import com.parquehotel.model.Reserva;
import com.parquehotel.service.ReservaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservas")
public class ReservasController {

    @Autowired
    private ReservaService reservaService;

    @GetMapping
    public ResponseEntity<List<Reserva>> getAll() {
        return ResponseEntity.ok(reservaService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Reserva> getById(@PathVariable Long id) {
        return ResponseEntity.ok(reservaService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Reserva> create(@RequestBody Reserva reserva) {
        return ResponseEntity.ok(reservaService.save(reserva));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Reserva> update(@PathVariable Long id, @RequestBody Reserva reserva) {
        reserva.setId(id);
        return ResponseEntity.ok(reservaService.update(reserva));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        reservaService.delete(id);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<Reserva> updateEstado(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String estado = body.get("estado");
        return ResponseEntity.ok(reservaService.updateEstado(id, estado));
    }

    @GetMapping("/pasajero/{pasajeroId}")
    public ResponseEntity<List<Reserva>> getByPasajero(@PathVariable Long pasajeroId) {
        return ResponseEntity.ok(reservaService.findByPasajeroId(pasajeroId));
    }

    @GetMapping("/habitacion/{habitacionId}")
    public ResponseEntity<List<Reserva>> getByHabitacion(@PathVariable Long habitacionId) {
        return ResponseEntity.ok(reservaService.findByHabitacionId(habitacionId));
    }
}
```

### DashboardController

```java
package com.parquehotel.controller;

import com.parquehotel.dto.DashboardStats;
import com.parquehotel.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStats> getStats() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    @GetMapping("/reservas-recientes")
    public ResponseEntity<?> getReservasRecientes(@RequestParam(defaultValue = "5") int limit) {
        return ResponseEntity.ok(dashboardService.getReservasRecientes(limit));
    }

    @GetMapping("/habitaciones-disponibles")
    public ResponseEntity<?> getHabitacionesDisponibles() {
        return ResponseEntity.ok(dashboardService.getHabitacionesDisponibles());
    }
}
```

## DTOs de Ejemplo

### LoginRequest
```java
public class LoginRequest {
    private String email;
    private String password;
    // getters y setters
}
```

### LoginResponse
```java
public class LoginResponse {
    private String email;
    private String name;
    private String role;
    private String token;
    // getters y setters
}
```

### DashboardStats
```java
public class DashboardStats {
    private Long totalPasajeros;
    private Long totalHabitaciones;
    private Long reservasActivas;
    private Double ingresosMes;
    // getters y setters
}
```

## Dependencias necesarias en pom.xml

```xml
<dependencies>
    <!-- Spring Boot Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Spring Boot Security (opcional) -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    
    <!-- JWT -->
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt</artifactId>
        <version>0.9.1</version>
    </dependency>
    
    <!-- JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    
    <!-- Base de datos (ejemplo con PostgreSQL) -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>
</dependencies>
```
