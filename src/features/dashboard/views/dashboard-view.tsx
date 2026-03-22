import { PageHeader } from "@/components/page-header"
import { DashboardHeader } from "../components/dashboard-header"
import { HeroPattern } from "../components/hero-pattern"
import { QuickActionsPanel } from "../components/quick-actions-panel"
import { TextInputPanel } from "../components/text-input-panel"

export const DashboardView = () => {
  return (
    <div className="relative">
      <PageHeader
        className="lg:hidden"
        title="Dashboard"
      />
      <HeroPattern />
      <div className="relative space-y-8 p-4 lg:p-16">
        <DashboardHeader />
        <TextInputPanel />
        <QuickActionsPanel />
      </div>
    </div>
  )
}
