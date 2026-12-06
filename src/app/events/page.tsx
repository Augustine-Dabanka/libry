import type { Metadata } from "next";
import EditorialIndex from "@/components/EditorialIndex";
export const metadata: Metadata = { title: "Events & Activities — LYBRY", description: "Discover LYBRY book launches, reading circles, workshops and community gatherings." };
export default function EventsPage() { return <EditorialIndex kind="events" />; }
