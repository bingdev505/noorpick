import { notFound } from "next/navigation"
import { Suspense } from "react"

import InteractiveLink from "@modules/common/components/interactive-link"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

export default function CategoryTemplate({
  category,
  sortBy,
  page,
  countryCode,
}: {
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  if (!category || !countryCode) notFound()

  const parents: HttpTypes.StoreProductCategory[] = []

  const getParents = (category: HttpTypes.StoreProductCategory) => {
    if (category.parent_category) {
      parents.push(category.parent_category)
      getParents(category.parent_category)
    }
  }

  getParents(category)

  return (
    <div className="flex flex-col py-6" data-testid="category-container">
      <div className="bg-ui-bg-subtle py-12 mb-8 border-b border-ui-border-base">
        <div className="content-container">
          <LocalizedClientLink
            href="/store"
            className="text-ui-fg-subtle text-xs uppercase tracking-widest hover:text-ui-fg-base mb-4 block"
          >
            ← Back to Store
          </LocalizedClientLink>
          <div className="flex flex-col gap-y-2">
            <h1 className="text-4xl font-serif text-ui-fg-base">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-ui-fg-subtle font-light max-w-lg">
                {category.description}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col small:flex-row small:items-start content-container gap-x-8">
        <RefinementList sortBy={sort} />
        <div className="w-full">
          {category.category_children && category.category_children.length > 0 && (
            <div className="mb-8 text-base-large">
              <ul className="grid grid-cols-1 gap-2">
                {category.category_children?.map((c) => (
                  <li key={c.id}>
                    <InteractiveLink href={`/categories/${c.handle}`}>
                      {c.name}
                    </InteractiveLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Suspense
            fallback={
              <SkeletonProductGrid
                numberOfProducts={8}
              />
            }
          >
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              categoryId={category.id}
              countryCode={countryCode}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
