import { Modules, ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function linkKeyPermutations({ container }) {
    const remoteLink: any = container.resolve(ContainerRegistrationKeys.REMOTE_LINK)
    const pkId = "apk_01KMCVD2PTNRV13T7Q20ZDSWBE"
    const scId = "sc_01KMCVD2EZCB63837T9V3F53VB"

    const permutations = [
        { [Modules.API_KEY]: { api_key_id: pkId }, [Modules.SALES_CHANNEL]: { sales_channel_id: scId } },
        { "publishable_api_key": { publishable_api_key_id: pkId }, [Modules.SALES_CHANNEL]: { sales_channel_id: scId } },
        { "api_key": { publishable_api_key_id: pkId }, [Modules.SALES_CHANNEL]: { sales_channel_id: scId } }
    ]

    for (const perm of permutations) {
        try {
            console.log("Trying permutation:", JSON.stringify(perm))
            await remoteLink.create(perm)
            console.log("SUCCESS!")
            return
        } catch (e) {
            console.log("Failed:", e.message)
        }
    }
}
