import { addRegionsWorkflow } from "../workflows/add-extra-regions"

export default async function seedExtraRegions({ container }) {
    console.log("Seeding UAE and India regions...")
    const { result } = await addRegionsWorkflow(container).run()
    console.log("Seeding complete:", result)
}
