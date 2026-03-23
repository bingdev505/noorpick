import { Metadata } from "next"
import { notFound } from "next/navigation"
import { listProducts } from "@lib/data/products"
import { getRegion, listRegions } from "@lib/data/regions"
import ProductTemplate from "@modules/products/templates"
import { HttpTypes } from "@medusajs/types"

type Props = {
  params: Promise<{ handle: string }>
  searchParams: Promise<{ v_id?: string }>
}

export async function generateStaticParams() {
  try {
    const { response: { products } } = await listProducts({
      queryParams: { limit: 100, fields: "handle" },
    }).catch(() => ({ response: { products: [] } }))

    if (!products) {
      return []
    }

    return products.map((product) => ({
      handle: product.handle,
    }))
  } catch (error) {
    return []
  }
}

function getImagesForVariant(
  product: HttpTypes.StoreProduct,
  selectedVariantId?: string
) {
  if (!selectedVariantId || !product.variants) {
    return product.images
  }

  const variant = product.variants!.find((v) => v.id === selectedVariantId)
  if (!variant || !variant.images?.length) {
    return product.images
  }

  const imageIdsMap = new Map(variant.images?.map((i) => [i.id, true]) || [])
  return product.images!.filter((i) => imageIdsMap.has(i.id))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const { handle } = params
  const region = await getRegion("ae")

  if (!region) {
    notFound()
  }

  const product = await listProducts({
    countryCode: "ae",
    queryParams: { handle },
  }).then(({ response }) => response.products[0]).catch(() => null)

  if (!product) {
    notFound()
  }

  return {
    title: `${product.title} | Noorpicks`,
    description: `${product.title}`,
    openGraph: {
      title: `${product.title} | Noorpicks`,
      description: `${product.title}`,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  }
}

export default async function ProductPage(props: Props) {
  const params = await props.params
  const region = await getRegion("ae")
  const searchParams = await props.searchParams

  const selectedVariantId = searchParams.v_id

  if (!region) {
    notFound()
  }

  const pricedProduct = await listProducts({
    countryCode: "ae",
    queryParams: { handle: params.handle },
  }).then(({ response }) => response.products[0]).catch(() => null)

  if (!pricedProduct) {
    notFound()
  }

  const images = getImagesForVariant(pricedProduct, selectedVariantId)

  return (
    <ProductTemplate
      product={pricedProduct}
      region={region}
      countryCode="ae"
      images={images || []}
    />
  )
}
