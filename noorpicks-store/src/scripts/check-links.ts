import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function checkPrices({ container }) {
    const remoteQuery: any = container.resolve(ContainerRegistrationKeys.REMOTE_QUERY)
    const productId = "prod_01KMCWY53M0J81ZZJ6PZ7GGG42" // Silk Embroidered Abaya

    console.log("Querying visibility for all categories...")
    const query = {
        entity: "product_category",
        fields: ["id", "name", "handle", "is_active", "is_internal"],
    }

    const result = await remoteQuery(query)
    console.log("Result:", JSON.stringify(result, null, 2))
}
