type MembersPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function MembersPage({
  params,
}: MembersPageProps) {
  const { projectId } = await params;

  return (
    <div className="p-6">
      <h1>Project Members</h1>
      <p>Current Project ID: {projectId}</p>
    </div>
  );
}