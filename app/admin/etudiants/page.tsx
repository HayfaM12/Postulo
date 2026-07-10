import { TopNav } from "@/components/ui/top-nav"
import { ProfileHeader } from "@/components/ui/profile-header"
import { TabsNav } from "@/components/ui/tabs-nav"
import { AiInsights } from "@/components/ui/ai-insights"
import { StudentScore } from "@/components/ui/student-score"
import { DocumentsChecklist } from "@/components/ui/documents-checklist"
import { ApplicationsTable } from "@/components/ui/applications-table"
import { FinanceOverview } from "@/components/ui/finance-overview"
import { RecentConversation } from "@/components/ui/recent-conversation"
import { TasksBoard } from "@/components/ui/tasks-board"
import { ActivityTimeline } from "@/components/ui/activity-timeline"
import { AdmissionPipeline } from "@/components/ui/admission-pipeline"
import { PortalShell } from "@/components/portal/Shell"
import { ADMIN_NAV } from "@/components/portal/configs"

export default function EtudiantsPage() {
  return (
    <PortalShell config={ADMIN_NAV} title="Étudiants" sub="CRM · Étudiants inscrits">
      <div className="min-h-screen bg-background">
        <TopNav />

        <main className="mx-auto max-w-[1400px] space-y-5 px-4 py-6 md:px-6">
          <ProfileHeader />
          <TabsNav />

          {/* Row 1 */}
          <div className="grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 flex min-h-[360px] flex-col">
              {/* Ajout de flex flex-col et [&>*]:flex-1 pour forcer le composant à remplir la hauteur */}
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <AiInsights />
              </div>
            </div>
            <div className="lg:col-span-5 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <AdmissionPipeline />
              </div>
            </div>
            {/* Changement de min-h-[420px] en min-h-[360px] pour égaliser */}
            <div className="lg:col-span-4 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <StudentScore />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <DocumentsChecklist />
              </div>
            </div>
            <div className="lg:col-span-5 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <ApplicationsTable />
              </div>
            </div>
            <div className="lg:col-span-4 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <FinanceOverview />
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <RecentConversation />
              </div>
            </div>
            <div className="lg:col-span-5 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <TasksBoard />
              </div>
            </div>
            <div className="lg:col-span-4 flex min-h-[360px] flex-col">
              <div className="w-full flex-1 flex flex-col [&>*]:flex-1">
                <ActivityTimeline />
              </div>
            </div>
          </div>
        </main>
      </div>
    </PortalShell>
  )
}