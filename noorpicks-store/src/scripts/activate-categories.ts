import { IProductModuleService } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"

export default async function activateCategories({ container }) {
    const productService: any = container.resolve(Modules.PRODUCT)

    console.log("Activating categories...")
    const categories = await productService.listProductCategories({
        handle: ["islamic-clothing", "perfumes"]
    })

    for (const cat of categories) {
        console.log(`Activating Category: ${cat.name} (${cat.id})`)
        await productService.updateProductCategories(cat.id, {
            is_active: true
        })
    }
    console.log("Activation complete.")
}
