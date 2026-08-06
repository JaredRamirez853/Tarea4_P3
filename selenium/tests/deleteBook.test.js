const { By, until } = require("selenium-webdriver");
const getDriver = require("../utils/driver");

describe("HU-5 - Eliminar libro", function () {

    this.timeout(30000);

    let driver;

    before(async () => {
        driver = await getDriver();
    });

    after(async () => {
        await driver.quit();
    });

    it("Debe eliminar un libro", async () => {

        await driver.get("http://127.0.0.1:5500/frontend/login.html");

        await driver.findElement(By.id("username")).sendKeys("admin");
        await driver.findElement(By.id("password")).sendKeys("admin123");
        await driver.findElement(By.id("btnLogin")).click();

        await driver.wait(until.urlContains("books.html"), 10000);

        await driver.findElement(By.css(".delete")).click();

        await driver.switchTo().alert().accept();

        await driver.sleep(1500);

    });

});