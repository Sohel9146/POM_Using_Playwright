import {test, expect} from '@playwright/test' 


exports.Homepage = 
class Homepage
{

    constructor(page)
    {
        this.page                       = page;
        this.Product_List               = "//div[@id='tbodyid']//div/h4";
        this.Add_Cart_Button            = "//a[normalize-space()='Add to cart']";
        this.Cart                       = "#cartur";
    }

    // Add To Cart Method

    async Add_Product_To_Cart(productName)
    {
        const productList = await this.page.$$(this.Product_List)
        
        for ( const product of productList)
        {
                if(productName == await product.textContent())
                {
                    await product.click();
                    break;
                }

        }

        // Prompt Handeling 

        await this.page.on("dialog", async dialog => 
        {
            if(dialog.message().includes("Product added."))
                {
                    await dialog.accept();
                }    
        })

        // Clicking On Add To Cart Button

        await this.page.locator(this.Add_Cart_Button).click()

    }

    // Goto Cart Method

    async Goto_Cart()
    {
        await this.page.locator(this.Cart).click()
    }


}