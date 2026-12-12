import { Header } from "@/components/store/Header";
export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main></>;
}
