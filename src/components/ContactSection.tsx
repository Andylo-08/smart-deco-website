import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, INQUIRY_SUBJECTS, buildWhatsAppLink } from '../data/smartDeco';
import { LocationMap } from './LocationMap';

interface FormValues {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  subject: INQUIRY_SUBJECTS[0],
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Veuillez indiquer votre nom complet.';
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      nextErrors.phone = 'Veuillez indiquer un numéro de téléphone valide.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Veuillez préciser l’objet de votre demande.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Veuillez écrire un court message (10 caractères minimum).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const formattedMessage = [
      'Bonjour SMART DECO,',
      '',
      `Nom : ${values.name.trim()}`,
      `Téléphone : ${values.phone.trim()}`,
      `Objet : ${values.subject.trim()}`,
      '',
      `Message : ${values.message.trim()}`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppLink(formattedMessage);
    setSubmittedUrl(whatsappUrl);
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 lg:py-32 bg-parchment">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-rule bg-ivory">
          {/* Official contact details panel */}
          <div className="lg:col-span-5 bg-forest text-ivory p-8 sm:p-10 md:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-light mb-3">
                Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.12] text-ivory">
                Échanger autour de votre projet.
              </h2>
              <p className="mt-5 text-sm md:text-base leading-relaxed text-ivory/80">
                Pour toute question relative aux créations de SMART DECO ou à un projet de
                décoration intérieure, utilisez directement le numéro officiel ci-dessous.
              </p>

              <dl className="mt-10 space-y-6 pt-8 border-t border-ivory/15">
                <div>
                  <dt className="text-xs tracking-[0.16em] uppercase text-gold-light flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                    <span>Téléphone officiel</span>
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      className="font-serif text-2xl sm:text-3xl text-ivory hover:text-gold-light transition-colors tabular-nums"
                    >
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs tracking-[0.16em] uppercase text-gold-light flex items-center gap-2">
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                    <span>WhatsApp direct</span>
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={BRAND_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-ivory/90 underline underline-offset-4 hover:text-gold-light transition-colors"
                    >
                      <span>Ouvrir une conversation WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs tracking-[0.16em] uppercase text-gold-light flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                    <span>Adresse</span>
                  </dt>
                  <dd className="mt-1.5 text-sm text-ivory/90 leading-relaxed">
                    <span className="block font-medium">{BRAND_CONFIG.addressDistrict}</span>
                    <span className="block text-ivory/80">{BRAND_CONFIG.addressStreet}</span>
                    <span className="block text-ivory/75">{BRAND_CONFIG.location}</span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Direct CTA buttons */}
            <div className="mt-10 pt-8 border-t border-ivory/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-ivory/35 text-sm font-medium text-ivory hover:bg-ivory/10 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Phone className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                <span>Appeler</span>
              </a>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-gold text-forest-deep text-sm font-medium hover:bg-gold-light transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-gold"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Contact form panel */}
          <div className="lg:col-span-7 p-8 sm:p-10 md:p-12">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-forest">
              Préparer votre demande
            </h3>
            <p className="mt-2 text-sm text-stone-muted leading-relaxed">
              Ce site fonctionne sans serveur d’envoi d’e-mails : après validation, votre demande
              est préparée en un clic vers la discussion WhatsApp officielle de SMART DECO.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-ink/80 mb-2"
                  >
                    Nom
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Votre nom complet"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-3 bg-ivory border text-sm text-ink placeholder:text-stone-muted/70 transition-colors focus:outline-none focus:border-forest ${
                      errors.name ? 'border-red-700' : 'border-rule'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-800">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-ink/80 mb-2"
                  >
                    Téléphone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="Votre numéro de téléphone"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className={`w-full px-4 py-3 bg-ivory border text-sm text-ink placeholder:text-stone-muted/70 transition-colors focus:outline-none focus:border-forest tabular-nums ${
                      errors.phone ? 'border-red-700' : 'border-rule'
                    }`}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" className="mt-1.5 text-xs text-red-800">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium tracking-[0.14em] uppercase text-ink/80 mb-2"
                >
                  Objet de la demande
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={values.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full px-4 py-3 bg-ivory border text-sm text-ink transition-colors focus:outline-none focus:border-forest ${
                    errors.subject ? 'border-red-700' : 'border-rule'
                  }`}
                >
                  {INQUIRY_SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-800">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-[0.14em] uppercase text-ink/80 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Décrivez brièvement votre besoin ou l’espace que vous souhaitez aménager..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-3 bg-ivory border text-sm text-ink placeholder:text-stone-muted/70 transition-colors focus:outline-none focus:border-forest resize-y ${
                    errors.message ? 'border-red-700' : 'border-rule'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-800">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-forest text-ivory text-sm font-medium tracking-wide hover:bg-forest-soft transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>Envoyer ma demande</span>
                </button>
                <span className="text-xs text-stone-muted">
                  Redirection sécurisée vers WhatsApp ({BRAND_CONFIG.phoneDisplay})
                </span>
              </div>
            </form>

            {/* Transparent WhatsApp handoff confirmation */}
            {submittedUrl && (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 p-6 bg-parchment border border-forest/25"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-forest shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-forest">
                      Votre message est prêt à être transmis sur WhatsApp.
                    </p>
                    <p className="text-xs leading-relaxed text-stone-muted">
                      Aucun serveur de messagerie n’étant connecté sur cette vitrine, aucun e-mail
                      n’a été envoyé automatiquement. Cliquez ci-dessous pour ouvrir la conversation
                      préremplie avec SMART DECO ({BRAND_CONFIG.phoneDisplay}) et envoyer votre
                      demande.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-ivory text-xs font-medium hover:bg-forest-soft transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                        <span>Ouvrir WhatsApp avec mon message</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setValues(INITIAL_VALUES);
                          setSubmittedUrl(null);
                        }}
                        className="text-xs font-medium text-stone-muted underline underline-offset-4 hover:text-forest cursor-pointer"
                      >
                        Réinitialiser le formulaire
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Google Maps panel */}
        <LocationMap />
      </div>
    </section>
  );
}
