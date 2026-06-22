const { expect } = require("@playwright/test");

exports.Loginpage =
class Loginpage{

// Constructor

    constructor(page)
    {
            this.page           = page;
            this.Login_Link     = "#login2";
            this.User_Name      = "#loginusername";
            this.User_Password  = "#loginpassword"
            this.Login_Button   = "//button[normalize-space()='Log in']"
    }

    // Navigate Login Page

    async GotoLoginPage()
    {
        await this.page.goto("https://demoblaze.com/index.html")
    }

    // Login through Username and Password

    async Login(username, password)
    {
        await this.page.locator(this.Login_Link).click()
        await this.page.locator(this.User_Name).fill(username)
        await this.page.locator(this.User_Password).fill(password)
        await this.page.locator(this.Login_Button).click()

        await this.page.waitForTimeout(3000)

        await expect(this.page.locator("#nameofuser")).toHaveText("Welcome suhel shaikh")
    }

}