import { addIslamicProductsWorkflow } from "../workflows/add-islamic-products"

export default async function seedIslamicProducts({ container }) {
    console.log("Seeding Islamic Clothing and Perfume products...")
    const { result } = await addIslamicProductsWorkflow(container).run()
    console.log("Seeding complete:", result)
}
