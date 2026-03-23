import { IProductModuleService } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"

export default async function checkProductStatus({ container }) {
    const productModuleService: IProductModuleService = container.resolve(Modules.PRODUCT)

    console.log("Listing all products and their statuses...")
    const products = await productModuleService.listProducts({}, {
        take: 100,
        select: ["id", "title", "status"]
    })
    console.log("Products:", JSON.stringify(products, null, 2))

    console.log("Listing all categories...")
    const categories = await productModuleService.listCategory({ parentsOnly: true })
    console.log("Categories:", JSON.stringify(categories, null, 2))
}
