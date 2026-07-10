import { TopNav } from "@/components/ui/top-nav"
import { ProfileHeader } from "@/components/ui/profile-header"
import { TabsNav } from "@/components/ui/tabs-nav"
import { AiInsights } from "@/components/ui/ai-insights"
import { AdmissionPipeline } from "@/components/ui/admission-pipeline"
import { StudentScore } from "@/components/ui/student-score"
import { DocumentsChecklist } from "@/components/ui/documents-checklist"
import { ApplicationsTable } from "@/components/ui/applications-table"
import { FinanceOverview } from "@/components/ui/finance-overview"
import { RecentConversation } from "@/components/ui/recent-conversation"
import { TasksBoard } from "@/components/ui/tasks-board"
import { ActivityTimeline } from "@/components/ui/activity-timeline"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-[1400px] space-y-5 px-4 py-6 md:px-6">
        <ProfileHeader />
        <TabsNav />

        {/* Row 1 */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <AiInsights />
          </div>
          <div className="lg:col-span-5">
            <AdmissionPipeline />
          </div>
          <div className="lg:col-span-4">
            <StudentScore />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DocumentsChecklist />
          </div>
          <div className="lg:col-span-6">
            <ApplicationsTable />
          </div>
          <div className="lg:col-span-3">
            <FinanceOverview />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <RecentConversation />
          </div>
          <div className="lg:col-span-6">
            <TasksBoard />
          </div>
          <div className="lg:col-span-3">
            <ActivityTimeline />
          </div>
        </div>
      </main>
    </div>
  )
}
