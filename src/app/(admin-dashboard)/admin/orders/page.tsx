export const dynamic = "force-dynamic";

import { Metadata } from "next";
import { OrdersPageView } from "pages-sections/vendor-dashboard/orders/page-view";
import { getShopDataServer } from "@/utils/shopDataCache";
import { generatePageMetadata } from "@/utils/metadata";
import api from "utils/__api__/dashboard";

export async function generateMetadata(): Promise<Metadata> {
  const shopData = await getShopDataServer();
  return generatePageMetadata("سفارشات", shopData);
}

export default async function Orders() {
  const orders = await api.orders();
  return <OrdersPageView orders={orders} />;
}
