import {
    IProductModuleService,
    ISalesChannelModuleService,
    IRemoteLink
} from "@medusajs/framework/types"
import { Modules, ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function linkProductsToSalesChannel({ container }) {
    const productModuleService: IProductModuleService = container.resolve(Modules.PRODUCT)
    const salesChannelService: ISalesChannelModuleService = container.resolve(Modules.SALES_CHANNEL)
    const remoteLink: any = container.resolve(ContainerRegistrationKeys.REMOTE_LINK)

    console.log("Fetching products and default sales channel...")
    const products = await productModuleService.listProducts({}, { take: 1000 })
    const [salesChannels] = await salesChannelService.listAndCountSalesChannels()

    if (salesChannels.length > 0) {
        const scId = salesChannels[0].id
        console.log(`Linking ${products.length} products to Sales Channel: ${scId}`)

        const links = products.map(product => ({
            [Modules.PRODUCT]: { product_id: product.id },
            [Modules.SALES_CHANNEL]: { sales_channel_id: scId }
        }))

        await remoteLink.create(links)
        console.log("Linking complete.")
    } else {
        console.error("No sales channels found.")
    }
}
