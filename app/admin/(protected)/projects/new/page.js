import ProjectForm from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        New project
      </h1>
      <ProjectForm />
    </section>
  );
}