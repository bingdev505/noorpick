import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function listAllLinks({ container }) {
    const remoteLink: any = container.resolve(ContainerRegistrationKeys.REMOTE_LINK)

    // The internal links are stored in the link service
    // We can try to inspect the loaded modules
    const linkModules = remoteLink.modules_ // This might be internal but let's try
    console.log("Registered Links:", Object.keys(linkModules || {}))

    // Or try to see the database links table names
    const [links] = await container.resolve("remoteLink").modules_.api_key.sales_channel.list()
    console.log("Sample link:", links[0])
}
