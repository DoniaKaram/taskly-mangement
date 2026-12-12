type EditPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function EditPage({
  params,
}: EditPageProps) {
  const { projectId } = await params;

  return (
    <div className="p-6">
      <h1>Project Edit</h1>
      <p>Current Project ID: {projectId}</p>
    </div>
  );
}
  