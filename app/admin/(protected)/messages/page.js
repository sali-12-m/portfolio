import MessageList from "@/components/admin/MessageList";
import { connectDB } from "@/lib/mongodb";
import { Message } from "@/models/Message";

export default async function AdminMessagesPage() {
  await connectDB();
  const docs = await Message.find({}).sort({ createdAt: -1 }).lean();

  const messages = docs.map((doc) => ({
    id: String(doc._id),
    name: doc.name,
    email: doc.email,
    subject: doc.subject || "Portfolio inquiry",
    message: doc.message,
    read: Boolean(doc.read),
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  }));

  return (
    <section>
      <h1 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Messages
      </h1>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Contact submissions saved from your public form.
      </p>
      <MessageList initialMessages={messages} />
    </section>
  );
}