type EpicsPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function EpicsPage({
  params,
}: EpicsPageProps) {
  const { projectId } = await params;

  return (
    <div className="p-6">
      <h1>Project Epics</h1>
      <p>Current Project ID: {projectId}</p>
    </div>
  );
}