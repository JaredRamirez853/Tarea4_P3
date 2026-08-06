const { By, until } = require("selenium-webdriver");
const getDriver = require("../utils/driver");
const assert = require("assert");
const fs = require("fs");

describe("HU-1 - Inicio de sesión", function () {

    this.timeout(30000);

    let driver;

    beforeEach(async function () {
        driver = await getDriver();
    });

    afterEach(async function () {
        await driver.quit();
    });

    it("Camino feliz - Debe iniciar sesión correctamente", async function () {

        await driver.get("http://127.0.0.1:5500/frontend/login.html");

        await driver.findElement(By.id("username")).clear();
        await driver.findElement(By.id("username")).sendKeys("admin");

        await driver.findElement(By.id("password")).clear();
        await driver.findElement(By.id("password")).sendKeys("admin123");

        await driver.findElement(By.id("btnLogin")).click();

        await driver.wait(until.urlContains("books.html"), 10000);

        const currentUrl = await driver.getCurrentUrl();

        assert.ok(currentUrl.includes("books.html"));

        if (!fs.existsSync("./screenshots")) {
            fs.mkdirSync("./screenshots");
        }

        const screenshot = await driver.takeScreenshot();

        fs.writeFileSync(
            "./screenshots/login-success.png",
            screenshot,
            "base64"
        );

    });

    it("Prueba negativa - Debe rechazar credenciales incorrectas", async function () {

        await driver.get("http://127.0.0.1:5500/frontend/login.html");

        await driver.findElement(By.id("username")).clear();
        await driver.findElement(By.id("username")).sendKeys("admin");

        await driver.findElement(By.id("password")).clear();
        await driver.findElement(By.id("password")).sendKeys("incorrecta");

        await driver.findElement(By.id("btnLogin")).click();

        const message = driver.findElement(By.id("message"));

        await driver.wait(async () => {
            return (await message.getText()) !== "";
        }, 5000);

        const text = await message.getText();

        assert.strictEqual(text, "Usuario o contraseña incorrectos.");

        const screenshot = await driver.takeScreenshot();

        fs.writeFileSync(
            "./screenshots/login-invalid.png",
            screenshot,
            "base64"
        );

    });

    it("Prueba de límites - Debe validar campos vacíos", async function () {

        await driver.get("http://127.0.0.1:5500/frontend/login.html");

        await driver.findElement(By.id("username")).clear();
        await driver.findElement(By.id("password")).clear();

        await driver.findElement(By.id("btnLogin")).click();

        const message = driver.findElement(By.id("message"));

        await driver.wait(async () => {
            return (await message.getText()) !== "";
        }, 5000);

        const text = await message.getText();

        assert.strictEqual(text, "Todos los campos son obligatorios.");

        const screenshot = await driver.takeScreenshot();

        fs.writeFileSync(
            "./screenshots/login-empty-fields.png",
            screenshot,
            "base64"
        );

    });

});