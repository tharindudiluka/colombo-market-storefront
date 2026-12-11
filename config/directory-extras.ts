/**
 * Collections that get a normal card on /collections although they are not top-level departments of main-menu-v2.
 * Only handles live here: title, product count and photos always come from the live Shopify collection, and a
 * collection that is missing or has no products is simply not shown.
 */
import { promoCollectionHandles } from "@/config/collections";

export const extraDirectoryHandles = ["incense-stick-agarbatti", promoCollectionHandles.ayurveda] as const;
