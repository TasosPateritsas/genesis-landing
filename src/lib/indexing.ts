import { headers } from "next/headers";
import { SITE_URL } from "@/config/site";

const canonicalHost = new URL(SITE_URL).host.toLowerCase();

export async function isProductionIndexable() {
  const host = (await headers()).get("host")?.toLowerCase();
  return process.env.NODE_ENV === "production" && host === canonicalHost;
}
