import {
    createStep,
    StepResponse,
    createWorkflow
} from "@medusajs/framework/workflows-sdk"
import {
    IRegionModuleService,
    ISalesChannelModuleService,
    IApiKeyModuleService
} from "@medusajs/framework/types"
import { Modules, ContainerRegistrationKeys } from "@medusajs/framework/utils"

const addRegionsStep = createStep(
    "add-regions-step",
    async (_, { container }) => {
        const regionModuleService: IRegionModuleService = container.resolve(Modules.REGION)
        const salesChannelService: ISalesChannelModuleService = container.resolve(Modules.SALES_CHANNEL)
        const apiKeyService: IApiKeyModuleService = container.resolve(Modules.API_KEY)
        const remoteLink = container.resolve(ContainerRegistrationKeys.REMOTE_LINK)

        // Add UAE and India Regions
        const regions = await regionModuleService.createRegions([
            {
                name: "UAE",
                currency_code: "aed",
                countries: ["ae"],
            },
            {
                name: "India",
                currency_code: "inr",
                countries: ["in"],
            }
        ])

        // Get default sales channel and publishable key
        const [salesChannels] = await salesChannelService.listAndCountSalesChannels()
        const [apiKeys] = await apiKeyService.listAndCountApiKeys({ type: "publishable" })

        if (salesChannels.length > 0 && apiKeys.length > 0) {
            const scId = salesChannels[0].id
            const pkId = apiKeys[0].id

            const links: any[] = []
            for (const region of regions) {
                // Link to Sales Channel
                links.push({
                    [Modules.REGION]: { region_id: region.id },
                    [Modules.SALES_CHANNEL]: { sales_channel_id: scId }
                })
                // Link to API Key
                links.push({
                    [Modules.REGION]: { region_id: region.id },
                    [Modules.API_KEY]: { api_key_id: pkId }
                })
            }
            await (remoteLink as any).create(links)
        }

        return new StepResponse(true)
    }
)

export const addRegionsWorkflow = createWorkflow(
    "add-regions-workflow",
    () => {
        addRegionsStep()
    }
)
