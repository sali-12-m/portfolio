import ContactInfoForm from "@/components/admin/ContactInfoForm";
import { getContactInfo } from "@/lib/contact-info";

export default async function AdminContactsPage() {
  const contacts = await getContactInfo();

  return (
    <section>
      <h1 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Contact Details
      </h1>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Edit your public email, phone, WhatsApp, GitHub, LinkedIn, and availability shown across your portfolio.
      </p>
      <ContactInfoForm initialContacts={contacts} />
    </section>
  );
}
