import {
    createStep,
    StepResponse,
    createWorkflow
} from "@medusajs/framework/workflows-sdk"
import { IRegionModuleService } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"

const addRegionsStep = createStep(
    "add-regions-step",
    async (_, { container }) => {
        const regionModuleService: IRegionModuleService = container.resolve(Modules.REGION)

        // Add UAE Region
        await regionModuleService.createRegions([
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

        return new StepResponse(true)
    }
)

export const addRegionsWorkflow = createWorkflow(
    "add-regions-workflow",
    () => {
        addRegionsStep()
    }
)
