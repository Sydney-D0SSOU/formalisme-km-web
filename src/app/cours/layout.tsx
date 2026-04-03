import { AppShell } from "@/components/sections/app-shell";

export default function CoursLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
