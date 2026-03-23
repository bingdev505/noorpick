import { Modules, ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function addRegionalPrices({ container }) {
    const productService: any = container.resolve(Modules.PRODUCT)
    const pricingService: any = container.resolve(Modules.PRICING)
    const remoteQuery: any = container.resolve(ContainerRegistrationKeys.REMOTE_QUERY)
    const remoteLink: any = container.resolve(ContainerRegistrationKeys.REMOTE_LINK)

    console.log("Fetching all variants and their price sets...")
    const query = {
        entity: "product_variant",
        fields: ["id", "title", "price_set.id"],
    }
    const variants: any[] = await remoteQuery(query)
    console.log(`Found ${variants.length} variants.`)

    for (const variant of variants) {
        let priceSetId = variant.price_set?.id

        if (!priceSetId) {
            console.log(`Creating PriceSet for Variant: ${variant.id}`)
            const priceSet = await pricingService.createPriceSets({
                prices: [
                    { amount: 250, currency_code: "aed" },
                    { amount: 5000, currency_code: "inr" }
                ]
            })
            priceSetId = priceSet.id

            // Link the new price set to the variant
            await remoteLink.create({
                [Modules.PRODUCT]: { variant_id: variant.id },
                [Modules.PRICING]: { price_set_id: priceSetId }
            })
            console.log(`Linked PriceSet: ${priceSetId} to Variant: ${variant.id}`)
        } else {
            console.log(`Adding regional prices to existing PriceSet: ${priceSetId} for Variant: ${variant.id}`)
            try {
                await pricingService.addPriceSetPrices(priceSetId, [
                    { amount: 250, currency_code: "aed" },
                    { amount: 5000, currency_code: "inr" }
                ])
            } catch (e) {
                console.log(`Note: AED/INR prices might already exist for ${priceSetId}`)
            }
        }
    }
    console.log("Regional price seeding complete.")
}
