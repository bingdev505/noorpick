import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="flex flex-col py-6">
      <div className="bg-ui-bg-subtle py-12 mb-8 border-b border-ui-border-base">
        <div className="content-container">
          <h1 className="text-4xl font-serif text-ui-fg-base" data-testid="store-page-title">
            The Collection
          </h1>
          <p className="mt-2 text-ui-fg-subtle font-light max-w-lg">
            A curated selection of the finest Islamic clothing and premium perfumes.
          </p>
        </div>
      </div>
      <div
        className="flex flex-col small:flex-row small:items-start content-container"
        data-testid="category-container"
      >
        <RefinementList sortBy={sort} />
        <div className="w-full">
          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
