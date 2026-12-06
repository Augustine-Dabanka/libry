import type { Metadata } from "next";
import EditorialIndex from "@/components/EditorialIndex";
export const metadata: Metadata = { title: "News & Journal — LYBRY", description: "Product updates, creator features and announcements from LYBRY." };
export default function NewsPage() { return <EditorialIndex kind="news" />; }
