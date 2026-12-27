import ContactSection from "@/components/home/ContactSection";
import { getContactInfo } from "@/lib/contact-info";

export const revalidate = 60;

export const metadata = {
  title: "Contact",
  description: "Get in touch about engineering roles, freelance web work, or collaborations.",
};

export default async function ContactPage() {
  const contacts = await getContactInfo();
  return <ContactSection mode="page" contacts={contacts} />;
}
