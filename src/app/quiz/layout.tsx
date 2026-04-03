import { AppShell } from "@/components/sections/app-shell";

export default function QuizLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
