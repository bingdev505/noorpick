import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

const FeaturedCollections = () => {
    const collections = [
        {
            title: "Islamic Curations",
            handle: "islamic-clothing",
            description: "Timeless modesty, modern refinement.",
            image: "https://images.unsplash.com/photo-1584551300531-97b77943f9a7?q=80&w=1600&auto=format&fit=crop",
        },
        {
            title: "Premium Perfumery",
            handle: "perfumes",
            description: "Capture the essence of luxury.",
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1600&auto=format&fit=crop",
        },
    ]

    return (
        <div className="py-24 bg-white">
            <div className="content-container flex flex-col items-center">
                <div className="text-center mb-16 space-y-4">
                    <span className="text-amber-600 text-xs tracking-[0.3em] uppercase font-semibold">
                        Exclusively Selected
                    </span>
                    <Heading level="h2" className="text-4xl font-serif">
                        Explore Our World
                    </Heading>
                </div>

                <div className="grid grid-cols-1 small:grid-cols-2 gap-8 w-full max-w-[1200px]">
                    {collections.map((collection) => (
                        <LocalizedClientLink
                            key={collection.handle}
                            href={`/categories/${collection.handle}`}
                            className="group relative h-[400px] w-full overflow-hidden bg-ui-bg-subtle aspect-[4/5] small:aspect-[16/9]"
                        >
                            <Image
                                src={collection.image}
                                alt={collection.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                            <div className="absolute inset-0 flex flex-col justify-end p-8 small:p-12">
                                <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <Heading level="h3" className="text-white text-3xl font-serif">
                                        {collection.title}
                                    </Heading>
                                    <Text className="text-white/80 font-light truncate">
                                        {collection.description}
                                    </Text>
                                    <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                        <span className="text-white text-sm uppercase tracking-widest border-b border-white pb-1">
                                            Shop Now
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </LocalizedClientLink>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FeaturedCollections
