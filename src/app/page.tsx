import { DashboardContainer } from "@/components/DashboardContainer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold mb-8 text-black dark:text-white">
          Metrics Dashboard
        </h1>
        <DashboardContainer />
      </main>
    </div>
  );
}
