import {
    IApiKeyModuleService,
    ISalesChannelModuleService,
    IRemoteLink
} from "@medusajs/framework/types"
import { Modules, ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function linkKeyToChannel({ container }) {
    const apiKeyService: IApiKeyModuleService = container.resolve(Modules.API_KEY)
    const salesChannelService: ISalesChannelModuleService = container.resolve(Modules.SALES_CHANNEL)
    const remoteLink: any = container.resolve(ContainerRegistrationKeys.REMOTE_LINK)

    console.log("Fetching publishable keys and default sales channel...")
    const [apiKeys] = await apiKeyService.listAndCountApiKeys({ type: "publishable" })
    const [salesChannels] = await salesChannelService.listAndCountSalesChannels()

    if (apiKeys.length > 0 && salesChannels.length > 0) {
        const pkId = apiKeys[0].id
        const scId = salesChannels[0].id
        console.log(`Linking Publishable Key: ${pkId} to Sales Channel: ${scId}`)

        await remoteLink.create({
            [Modules.API_KEY]: { publishable_api_key_id: pkId },
            [Modules.SALES_CHANNEL]: { sales_channel_id: scId }
        })
        console.log("Linking complete.")
    } else {
        console.error("Missing API Key or Sales Channel.")
    }
}
