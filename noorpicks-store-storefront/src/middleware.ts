import { HttpTypes } from "@medusajs/types"
import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.MEDUSA_BACKEND_URL
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

const regionMapCache = {
  regionMap: new Map<string, HttpTypes.StoreRegion>(),
  regionMapUpdated: Date.now(),
}

async function getRegionMap(cacheId: string) {
  const { regionMap, regionMapUpdated } = regionMapCache

  if (!BACKEND_URL) {
    return null
  }

  try {
    if (
      !regionMap.keys().next().value ||
      regionMapUpdated < Date.now() - 3600 * 1000
    ) {
      const response = await fetch(`${BACKEND_URL}/store/regions`, {
        headers: {
          "x-publishable-api-key": PUBLISHABLE_API_KEY!,
        },
        next: {
          revalidate: 3600, // Cache for 1 hour
          tags: [`regions-${cacheId}`],
        },
      })

      if (!response.ok) {
        return null
      }

      const { regions } = await response.json()

      if (!regions?.length) {
        return null
      }

      regions.forEach((region: HttpTypes.StoreRegion) => {
        region.countries?.forEach((c) => {
          regionMapCache.regionMap.set(c.iso_2 ?? "", region)
        })
      })

      regionMapCache.regionMapUpdated = Date.now()
    }
  } catch (e) {
    console.error("Middleware region fetch failed:", e)
    return null
  }

  return regionMapCache.regionMap
}

export async function middleware(request: NextRequest) {
  const cacheIdCookie = request.cookies.get("_medusa_cache_id")
  const cacheId = cacheIdCookie?.value || crypto.randomUUID()

  // 1. Handle static assets early
  if (request.nextUrl.pathname.includes(".")) {
    return NextResponse.next()
  }

  const regionMap = await getRegionMap(cacheId)

  // 2. Handle Legacy Redirects (if we have the region map)
  if (regionMap) {
    const segments = request.nextUrl.pathname.split("/")
    const firstSegment = segments[1]?.toLowerCase()

    if (firstSegment && regionMap.has(firstSegment)) {
      const newPathname = request.nextUrl.pathname.replace(`/${firstSegment}`, "") || "/"
      const redirectUrl = new URL(
        `${newPathname}${request.nextUrl.search}`,
        request.nextUrl.origin
      )
      return NextResponse.redirect(redirectUrl, 301)
    }
  }

  // 3. Normal request processing
  const response = NextResponse.next()

  if (!cacheIdCookie) {
    response.cookies.set("_medusa_cache_id", cacheId, {
      maxAge: 60 * 60 * 24 * 7,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    })
  }

  return response
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images|assets|png|svg|jpg|jpeg|gif|webp).*)",
  ],
}
