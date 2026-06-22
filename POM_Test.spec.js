import {test,expect} from '@playwright/test'

import { Loginpage } from '../Pages/Loginpage'
import {Homepage} from '../Pages/Homepage'
import {Cartpage} from '../Pages/Cartpage'


test("POM Class", async ({page}) => {

    
// Login
    
const login = new Loginpage(page)

await login.GotoLoginPage()
await login.Login("suhel shaikh", "suhel@123")

// Home Page

const Home = new Homepage(page)

await Home.Add_Product_To_Cart("Samsung galaxy s6")
await Home.Goto_Cart()

// Cart Page

const Cart = new Cartpage(page)

await page.waitForTimeout(2000)
const status =  await Cart.Check_Product_in_Cart("Samsung galaxy s6")
await expect(await status).toBe(true)

})