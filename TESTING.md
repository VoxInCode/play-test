# Guía de Testing con Playwright

Este proyecto es un ejemplo educativo para aprender testing E2E (End-to-End) con Playwright.

## 📚 Contenido del Proyecto

### Servicios Mock

- **userService.ts**: Gestión de usuarios (CRUD completo)
- **productService.ts**: Catálogo de productos con búsqueda y filtros
- **orderService.ts**: Sistema de órdenes con validación de stock

### Componentes React

- **UserList**: Lista de usuarios con tabla y acciones
- **UserForm**: Formulario con validaciones
- **ProductList**: Catálogo con búsqueda y filtros
- **OrderForm**: Formulario complejo con cálculos
- **LoginForm**: Autenticación simulada

## 🚀 Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Instalar navegadores de Playwright

```bash
npx playwright install
```

### 3. Iniciar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🧪 Ejecutar Tests

### Todos los tests

```bash
npm test
```

### Tests en modo UI (interfaz visual)

```bash
npm run test:ui
```

### Tests con navegador visible

```bash
npm run test:headed
```

### Ver reporte de tests

```bash
npm run test:report
```

### Generar tests automáticamente (Codegen)

```bash
npm run test:codegen
```

## 📝 Estructura de Tests

### `navigation.spec.ts`

- ✅ Navegación básica entre páginas
- ✅ Verificación de elementos visibles
- ✅ Tests responsivos

### `login.spec.ts`

- ✅ Validación de formularios
- ✅ Autenticación exitosa/fallida
- ✅ Manejo de estados (loading, success, error)

### `users.spec.ts`

- ✅ Listado de datos en tablas
- ✅ Operaciones CRUD
- ✅ Confirmaciones con diálogos
- ✅ Visualización de detalles

### `user-form.spec.ts`

- ✅ Validaciones de formularios
- ✅ Mensajes de error
- ✅ Formato de campos
- ✅ Estados de submit

### `products.spec.ts`

- ✅ Búsqueda y filtros
- ✅ Grillas de datos
- ✅ Manejo de resultados vacíos
- ✅ Botones condicionales (stock)

### `orders.spec.ts`

- ✅ Formularios complejos
- ✅ Cálculos dinámicos
- ✅ Validación de dependencias
- ✅ Actualización de stock

## 🎯 Conceptos Clave de Playwright

### Locators (Selectores)

```typescript
// Por test-id (recomendado)
page.getByTestId("submit-button");

// Por rol
page.getByRole("button", { name: "Enviar" });

// Por texto
page.getByText("Bienvenido");

// CSS Selector
page.locator(".product-card");
```

### Assertions (Verificaciones)

```typescript
// Visible/Oculto
await expect(element).toBeVisible();
await expect(element).toBeHidden();

// Contenido
await expect(element).toHaveText("texto");
await expect(element).toContainText("parte del texto");

// Atributos
await expect(element).toHaveAttribute("disabled");
await expect(element).toHaveValue("valor");

// Clases CSS
await expect(element).toHaveClass(/active/);
```

### Interacciones

```typescript
// Click
await button.click();

// Rellenar input
await input.fill("texto");

// Seleccionar option
await select.selectOption("valor");

// Presionar tecla
await input.press("Enter");
```

### Esperas

```typescript
// Esperar elemento
await expect(element).toBeVisible({ timeout: 5000 });

// Esperar tiempo fijo (evitar si es posible)
await page.waitForTimeout(500);

// Esperar navegación
await page.waitForURL("/nueva-ruta");
```

## 💡 Tips para tus Alumnos

### 1. Usar data-testid

Es la mejor práctica para seleccionar elementos:

```html
<button data-testid="submit-button">Enviar</button>
```

### 2. Tests independientes

Cada test debe poder ejecutarse solo, sin depender de otros.

### 3. Limpiar estado

Usa `beforeEach` para resetear el estado antes de cada test.

### 4. Nombres descriptivos

```typescript
test("debe mostrar error al enviar formulario vacío", async ({ page }) => {
  // Test claro y específico
});
```

### 5. Debug con UI Mode

Cuando un test falla, usa:

```bash
npm run test:ui
```

### 6. Screenshots y Videos

Playwright captura automáticamente screenshots en fallos.

## 🔍 Debugging

### Ver paso a paso

```bash
npx playwright test --debug
```

### Inspeccionar con Playwright Inspector

```bash
npx playwright test --debug navigation.spec.ts
```

### Ver trace de un test fallido

```bash
npx playwright show-trace test-results/.../trace.zip
```

## 📖 Recursos Adicionales

- [Documentación oficial de Playwright](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-playwright)

## 🎓 Ejercicios para Alumnos

1. **Básico**: Crear un test que navegue a productos y verifique que hay al menos 5 productos
2. **Intermedio**: Crear un test que cree un usuario y luego lo busque en la lista
3. **Avanzado**: Crear un test que cree una orden, verifique que el stock se actualizó, y que aparece en órdenes

## 🐛 Credenciales de Prueba

**Login:**

- Email: `test@example.com`
- Password: `password123`

**Datos Mock:**

- 4 usuarios predefinidos
- 5 productos en 2 categorías
- 3 órdenes de ejemplo

---

¡Happy Testing! 🚀
