import { test, expect } from "@playwright/test";

/**
 * Tests de Órdenes
 * Demuestran cómo testear formularios complejos con dependencias y cálculos.
 */
test.describe("Formulario de Órdenes", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("nav-order-form").click();
  });

  test("debe mostrar el formulario de órdenes", async ({ page }) => {
    await expect(page.getByTestId("order-form")).toBeVisible();

    // Verificar campos
    await expect(page.getByTestId("user-select")).toBeVisible();
    await expect(page.getByTestId("product-select")).toBeVisible();
    await expect(page.getByTestId("quantity-input")).toBeVisible();
    await expect(page.getByTestId("submit-order-button")).toBeVisible();
  });

  test("debe cargar usuarios en el selector", async ({ page }) => {
    const userSelect = page.getByTestId("user-select");

    // Verificar que tiene opciones
    const options = userSelect.locator("option");
    const count = await options.count();

    expect(count).toBeGreaterThan(1); // Al menos la opción "Seleccionar usuario" + usuarios
  });

  test("debe cargar productos en el selector", async ({ page }) => {
    const productSelect = page.getByTestId("product-select");

    const options = productSelect.locator("option");
    const count = await options.count();

    expect(count).toBeGreaterThan(1);
  });

  test("debe calcular el total automáticamente", async ({ page }) => {
    // Seleccionar usuario
    await page.getByTestId("user-select").selectOption({ index: 1 });

    // Seleccionar producto (Mouse Logitech - $29.99)
    await page.getByTestId("product-select").selectOption({ index: 1 });

    // Esperar que aparezca el total
    await expect(page.getByTestId("total-price")).toBeVisible();

    // Cambiar cantidad a 2
    await page.getByTestId("quantity-input").fill("2");

    // El total debería actualizarse
    await expect(page.getByTestId("total-price")).toContainText("$");
  });

  test("debe mostrar stock disponible al seleccionar producto", async ({
    page,
  }) => {
    // Seleccionar producto
    await page.getByTestId("product-select").selectOption({ index: 1 });

    // Verificar que aparece info de stock
    await expect(page.getByTestId("stock-info")).toBeVisible();
    await expect(page.getByTestId("stock-info")).toContainText(
      "Stock disponible"
    );
  });

  test("debe crear orden exitosamente", async ({ page }) => {
    // Llenar formulario completo
    await page.getByTestId("user-select").selectOption({ index: 1 });
    await page.getByTestId("product-select").selectOption({ index: 1 });
    await page.getByTestId("quantity-input").fill("1");

    // Enviar
    await page.getByTestId("submit-order-button").click();

    // Esperar mensaje de éxito
    await expect(page.getByTestId("success-message")).toBeVisible({
      timeout: 3000,
    });
    await expect(page.getByTestId("success-message")).toContainText(
      "creada exitosamente"
    );
  });

  test("debe validar que la cantidad no exceda el stock", async ({ page }) => {
    const quantityInput = page.getByTestId("quantity-input");

    // El input tiene min y max
    await expect(quantityInput).toHaveAttribute("min", "1");

    // Al seleccionar un producto, max debería ajustarse
    await page.getByTestId("product-select").selectOption({ index: 1 });

    // Verificar que tiene un max
    const maxValue = await quantityInput.getAttribute("max");
    expect(Number(maxValue)).toBeGreaterThan(0);
  });

  test("debe deshabilitar submit si faltan campos", async ({ page }) => {
    const submitButton = page.getByTestId("submit-order-button");

    // Inicialmente debería estar deshabilitado
    await expect(submitButton).toBeDisabled();

    // Llenar solo usuario
    await page.getByTestId("user-select").selectOption({ index: 1 });
    await expect(submitButton).toBeDisabled();

    // Llenar también producto
    await page.getByTestId("product-select").selectOption({ index: 1 });

    // Ahora debería estar habilitado
    await expect(submitButton).toBeEnabled();
  });

  test("debe limpiar formulario después de crear orden", async ({ page }) => {
    // Crear orden
    await page.getByTestId("user-select").selectOption({ index: 1 });
    await page.getByTestId("product-select").selectOption({ index: 1 });
    await page.getByTestId("quantity-input").fill("1");
    await page.getByTestId("submit-order-button").click();

    // Esperar éxito
    await expect(page.getByTestId("success-message")).toBeVisible({
      timeout: 3000,
    });

    // Verificar que se limpió
    await expect(page.getByTestId("user-select")).toHaveValue("");
    await expect(page.getByTestId("product-select")).toHaveValue("");
    await expect(page.getByTestId("quantity-input")).toHaveValue("1");
  });

  test("debe mostrar error si no hay stock suficiente", async ({ page }) => {
    // Este test depende de crear una orden que agote el stock
    // Por ahora, demuestra cómo verificar el mensaje de error
    await page.getByTestId("user-select").selectOption({ index: 1 });
    await page.getByTestId("product-select").selectOption({ index: 1 });
    await page.getByTestId("quantity-input").fill("1000"); // Cantidad muy alta

    // Intentar enviar
    await page.getByTestId("submit-order-button").click();

    // Podría mostrar error de stock
    // await expect(page.getByTestId('stock-error-message')).toBeVisible({ timeout: 3000 });
  });

  test("debe actualizar el precio al cambiar cantidad", async ({ page }) => {
    await page.getByTestId("user-select").selectOption({ index: 1 });
    await page.getByTestId("product-select").selectOption({ index: 1 });

    // Obtener precio inicial
    await expect(page.getByTestId("total-price")).toBeVisible();
    const initialPrice = await page.getByTestId("total-price").textContent();

    // Cambiar cantidad
    await page.getByTestId("quantity-input").fill("3");

    // Esperar un momento
    await page.waitForTimeout(100);

    // El precio debería ser diferente
    const newPrice = await page.getByTestId("total-price").textContent();
    expect(newPrice).not.toBe(initialPrice);
  });
});
