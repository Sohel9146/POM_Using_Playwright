import {test, expect} from '@playwright/test' 


exports.Cartpage = 
class Cartpage
{

    constructor(page)
    {
        this.page                   =   page;
        this.Number_of_products     =   "//tbody[@id='tbodyid']/tr/td[2]";
    }

    // Checking Product In Cart

    async Check_Product_in_Cart(productName)
    {
        const productsInCart = await this.page.$$(this.Number_of_products)

        for (const product of productsInCart)
        {
                console.log(await product.textContent())

                if(productName == await product.textContent())
                {
                    return true;
                    break;

                }
        }
    }


}