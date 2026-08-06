const { By, until } = require("selenium-webdriver");
const getDriver = require("../utils/driver");
const assert = require("assert");

describe("HU-2 - Registrar libro", function () {

    this.timeout(30000);

    let driver;

    before(async () => {
        driver = await getDriver();
    });

    after(async () => {
        await driver.quit();
    });

    it("Debe registrar un libro correctamente", async () => {

        await driver.get("http://127.0.0.1:5500/frontend/login.html");

        await driver.findElement(By.id("username")).sendKeys("admin");
        await driver.findElement(By.id("password")).sendKeys("admin123");
        await driver.findElement(By.id("btnLogin")).click();

        await driver.wait(until.urlContains("books.html"), 10000);

        await driver.findElement(By.id("isbn")).sendKeys("9781801812331");
        await driver.findElement(By.id("title")).sendKeys("Selenium Testing");
        await driver.findElement(By.id("author")).sendKeys("OpenAI");
        await driver.findElement(By.id("year")).sendKeys("2025");
        await driver.findElement(By.id("category")).sendKeys("Testing");

        await driver.findElement(By.id("btnSave")).click();

        await driver.sleep(1500);

        const page = await driver.getPageSource();

        assert(page.includes("Selenium Testing"));

    });

});