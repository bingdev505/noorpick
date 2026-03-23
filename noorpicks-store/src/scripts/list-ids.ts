import {
    ISalesChannelModuleService,
    IApiKeyModuleService
} from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"

export default async function listIds({ container }) {
    const salesChannelService: ISalesChannelModuleService = container.resolve(Modules.SALES_CHANNEL)
    const apiKeyService: IApiKeyModuleService = container.resolve(Modules.API_KEY)

    const [salesChannels] = await salesChannelService.listAndCountSalesChannels()
    const [publishableKeys] = await apiKeyService.listAndCountApiKeys({
        type: "publishable"
    })

    console.log("Sales Channels:", JSON.stringify(salesChannels, null, 2))
    console.log("Publishable Keys:", JSON.stringify(publishableKeys, null, 2))
}
