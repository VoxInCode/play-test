import { test, expect } from "@playwright/test";

/**
 * Tests de Gestión de Usuarios
 * Demuestran cómo testear listas, tablas y operaciones CRUD.
 */
test.describe("Lista de Usuarios", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("nav-users").click();
  });

  test("debe mostrar la lista de usuarios", async ({ page }) => {
    // Esperar a que termine de cargar
    await expect(page.getByTestId("loading")).toBeHidden();

    // Verificar que la tabla esté visible
    await expect(page.getByTestId("user-list")).toBeVisible();

    // Verificar que hay encabezados de tabla
    await expect(
      page.getByRole("columnheader", { name: "Nombre" })
    ).toBeVisible();
    await expect(
      page.getByRole("columnheader", { name: "Email" })
    ).toBeVisible();
    await expect(page.getByRole("columnheader", { name: "Rol" })).toBeVisible();
  });

  test("debe mostrar usuarios iniciales", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    await expect(page.getByText("Juan Pérez")).toBeVisible();
    await expect(page.getByText("María García")).toBeVisible();
    await expect(page.getByText("Carlos López")).toBeVisible();
  });

  test("debe mostrar el rol de cada usuario", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    const adminBadges = page.locator(".role-badge.admin");
    const userBadges = page.locator(".role-badge.user");

    await expect(adminBadges.first()).toBeVisible();
    await expect(userBadges.first()).toBeVisible();
  });

  test("debe ver detalles de un usuario", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    // Click en el botón "Ver" del primer usuario
    await page.getByTestId("view-user-1").click();

    // Verificar que se muestra el detalle
    await expect(page.getByTestId("user-detail")).toBeVisible();
    await expect(page.getByText("Juan Pérez")).toBeVisible();
  });

  test("debe cerrar el detalle de usuario", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    // Abrir detalle
    await page.getByTestId("view-user-1").click();
    await expect(page.getByTestId("user-detail")).toBeVisible();

    // Cerrar detalle
    await page.getByRole("button", { name: "Cerrar" }).click();

    // Verificar que se cerró
    await expect(page.getByTestId("user-detail")).toBeHidden();
  });

  test("debe confirmar antes de eliminar usuario", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    // Preparar para interceptar el diálogo de confirmación
    page.on("dialog", (dialog) => dialog.dismiss());

    // Intentar eliminar
    await page.getByTestId("delete-user-2").click();

    // El usuario debería seguir ahí después de cancelar
    await expect(page.getByText("María García")).toBeVisible();
  });

  test("debe eliminar usuario al confirmar", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    // Aceptar el diálogo de confirmación
    page.on("dialog", (dialog) => dialog.accept());

    // Eliminar usuario
    await page.getByTestId("delete-user-4").click();

    // Esperar un momento para que se recargue
    await page.waitForTimeout(500);

    // El usuario no debería estar en la lista
    await expect(page.getByText("Ana Martínez")).toBeHidden();
  });

  test("debe mostrar el conteo correcto de usuarios", async ({ page }) => {
    await expect(page.getByTestId("loading")).toBeHidden();

    // Contar las filas de la tabla (excluyendo el header)
    const rows = page.locator("tbody tr");
    const count = await rows.count();

    // Debería haber 4 usuarios iniciales
    expect(count).toBe(4);
  });
});
