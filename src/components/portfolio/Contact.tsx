import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { spotlight } from "./spotlight";

type Errors = Partial<Record<keyof ContactInput, string>>;

const empty: ContactInput = { name: "", email: "", message: "", trap: "" };

const SERVICE_ID = "service_9d3wnl6";
const TEMPLATE_ID = "template_qpcvz2i";
const PUBLIC_KEY = "j7rfVEOUwitk_shnu";

export function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const set = (key: keyof ContactInput, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = contactSchema.safeParse(values);

    if (!result.success) {
      const next: Errors = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        next[key] ??= issue.message;
      }

      setErrors(next);
      return;
    }

    if (result.data.trap) return;

    setIsSending(true);
    setSent(false);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: result.data.name,
          email: result.data.email,
          message: result.data.message,
          title: "Portfolio Contact Message",
        },
        { publicKey: PUBLIC_KEY }
      );

      setValues(empty);
      setSent(true);
      toast.success("Message sent. Thank you!");
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.error("Your message couldn't be sent. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: Github, label: "GitHub", value: "Mahendra-35", href: profile.github },
    ...(profile.linkedin
      ? [{ icon: Linkedin, label: "LinkedIn", value: profile.shortName, href: profile.linkedin }]
      : []),
  ];

  const field = (key: "name" | "email" | "message") => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": Boolean(errors[key]),
    ...(errors[key] ? { "aria-describedby": `contact-${key}-error` } : {}),
  });

  const error = (key: "name" | "email" | "message") =>
    errors[key] ? (
      <p id={`contact-${key}-error`} role="alert" className="mt-2 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section shell">
      <SectionHeading
        index="08"
        label="Contact"
        title="Let's work together"
        accent="together"
        intro="Hiring for an entry-level role, or have a question about a project? Send me a message."
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ul className="space-y-3">
          {details.map(({ icon: Icon, label, value, href }) => (
            <li key={label} data-reveal>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="glass-card group flex items-center gap-4 p-4"
                onPointerMove={spotlight}
              >
                <span className="icon-tile">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">{label}</span>
                  <span className="block break-words font-medium">{value}</span>
                </span>
              </a>
            </li>
          ))}

          <li data-reveal className="flex items-center gap-3 px-4 pt-3 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4" /> {profile.location}
          </li>
        </ul>

        <div data-reveal>
          <form noValidate onSubmit={submit} className="glass-card space-y-5 p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  {...field("name")}
                  onChange={(e) => set("name", e.target.value)}
                  autoComplete="name"
                  maxLength={100}
                  className="mt-2 h-12 rounded-xl bg-background/40"
                />
                {error("name")}
              </div>

              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  {...field("email")}
                  onChange={(e) => set("email", e.target.value)}
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  className="mt-2 h-12 rounded-xl bg-background/40"
                />
                {error("email")}
              </div>
            </div>

            <div>
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                {...field("message")}
                onChange={(e) => set("message", e.target.value)}
                rows={6}
                maxLength={2000}
                className="mt-2 rounded-xl bg-background/40"
              />
              {error("message")}
            </div>

            <input
              type="checkbox"
              name="confirm_contact"
              aria-label="Leave this box unticked"
              checked={values.trap !== ""}
              onChange={(e) => set("trap", e.target.checked ? "on" : "")}
              tabIndex={-1}
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0"
            />

            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" size="pill" variant="glow" disabled={isSending}>
                {isSending ? (
                  <>
                    Sending… <Loader2 aria-hidden="true" className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send message <Send aria-hidden="true" />
                  </>
                )}
              </Button>

              <p role="status" className="flex items-center gap-2 text-sm text-primary">
                {sent ? (
                  <>
                    <CheckCircle2 aria-hidden="true" className="size-4" />
                    Message sent. Thank you!
                  </>
                ) : null}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}