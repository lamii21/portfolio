import type { Metadata } from "next";
import { AdminMessages } from "./AdminMessages";

export const metadata: Metadata = {
  title: "Messages — admin",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminMessages />;
}
