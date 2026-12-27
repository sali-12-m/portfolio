import Link from "next/link";
import AdminCvUpload from "@/components/admin/AdminCvUpload";
import { connectDB } from "@/lib/mongodb";
import { Cv } from "@/models/Cv";
import { Message } from "@/models/Message";
import { Project } from "@/models/Project";
import { Stat } from "@/models/Stat";

export default async function AdminOverviewPage() {
  await connectDB();

  const [projectCount, totalMessages, unreadMessages, cvStat, customCv] = await Promise.all([
    Project.countDocuments(),
    Message.countDocuments(),
    Message.countDocuments({ read: false }),
    Stat.findOne({ key: "cv_downloads" }).lean(),
    Cv.findOne({ key: "primary_cv" }).select("filename size updatedAt").lean(),
  ]);

  const initialCv = customCv
    ? {
        filename: customCv.filename,
        size: customCv.size,
        updatedAt: customCv.updatedAt ? new Date(customCv.updatedAt).toISOString() : null,
      }
    : null;

  const cards = [
    { label: "Projects", value: projectCount, href: "/admin/projects" },
    { label: "Unread messages", value: unreadMessages, href: "/admin/messages" },
    { label: "Total messages", value: totalMessages, href: "/admin/messages" },
    { label: "CV downloads", value: cvStat?.count ?? 0, href: "/api/cv" },
  ];

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
        Dashboard
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Manage portfolio projects, review incoming contact messages, upload your CV, and track downloads.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-brand dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#A5B4FC]"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <AdminCvUpload initialCv={initialCv} />
    </section>
  );
}
