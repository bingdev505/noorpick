import {
    createStep,
    StepResponse,
    createWorkflow
} from "@medusajs/framework/workflows-sdk"
import { IProductModuleService } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"

const addIslamicProductsStep = createStep(
    "add-islamic-products-step",
    async (_, { container }) => {
        const productModuleService: IProductModuleService = container.resolve(Modules.PRODUCT)

        // 1. Create Categories
        const categories = await productModuleService.createProductCategories([
            { name: "Islamic Clothing", handle: "islamic-clothing" },
            { name: "Perfumes", handle: "perfumes" },
        ])

        const clothingCat = categories.find(c => c.handle === "islamic-clothing")
        const perfumeCat = categories.find(c => c.handle === "perfumes")

        // 2. Create Products
        await productModuleService.createProducts([
            {
                title: "Elegant Men's Thobe",
                handle: "elegant-mens-thobe",
                description: "A premium quality, breathable cotton thobe with minimal embroidery.",
                categories: [{ id: clothingCat!.id }],
                status: "published" as any,
                options: [{ title: "Size", values: ["S", "M", "L", "XL"] }],
                variants: [
                    { title: "Standard M", sku: "THOBE-M", options: { Size: "M" }, inventory_quantity: 10 }
                ]
            },
            {
                title: "Silk Embroidered Abaya",
                handle: "silk-abaya",
                description: "Luxurious black silk abaya with intricate hand-stitched silver embroidery.",
                categories: [{ id: clothingCat!.id }],
                status: "published" as any,
                options: [{ title: "Size", values: ["S", "M", "L"] }],
                variants: [
                    { title: "Standard S", sku: "ABAYA-S", options: { Size: "S" }, inventory_quantity: 5 }
                ]
            },
            {
                title: "Oud Royale Parfum",
                handle: "oud-royale",
                description: "Intense and long-lasting authentic Agarwood (Oud) scent with notes of saffron and rose.",
                categories: [{ id: perfumeCat!.id }],
                status: "published" as any,
                variants: [
                    { title: "50ml", sku: "OUD-50", inventory_quantity: 20 }
                ]
            }
        ])

        return new StepResponse(true)
    }
)

export const addIslamicProductsWorkflow = createWorkflow(
    "add-islamic-products",
    () => {
        addIslamicProductsStep()
    }
)
