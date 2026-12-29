import { LegalPage } from "./LegalPage";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Your privacy matters to us."
      intro="How ElyvoraTech collects, uses and protects the information you share through this website."
      updated="20 December 2026"
      sections={[
        {
          heading: "Information we collect",
          paragraphs: [
            "We only collect information that you choose to share with us, together with basic technical information needed to run and protect this website.",
          ],
          bullets: [
            "Contact form: your name, email address, phone number if you provide it, company name if you provide it, the service you are interested in, your custom budget amount if you enter one, and your message.",
            "Quote requests: your name, contact details, project type, project description, timeline and budget information that you submit so we can prepare an estimate.",
            "Job applications: your name, contact details, the role you apply for, your cover message, portfolio or profile links you provide, and your resume file if you upload one.",
            "Technical information: standard server records such as pages visited, browser type, device type and the time of a visit. This helps us keep the website secure and working correctly.",
          ],
        },
        {
          heading: "How we use your information",
          bullets: [
            "To reply to your message and discuss your project or question.",
            "To prepare quotations, proposals and project plans that you ask for.",
            "To review job applications and contact suitable candidates.",
            "To operate, maintain and improve this website and our services.",
            "To protect the website, our team and our clients from misuse, fraud and security threats.",
            "To meet legal or accounting duties where they apply.",
          ],
          paragraphs: [
            "We do not sell your personal information. We do not use the details you send through our forms for unrelated marketing without your permission.",
          ],
        },
        {
          heading: "Cookies and analytics",
          paragraphs: [
            "This website may use small cookies or similar storage that are needed for basic functions, such as keeping the site working correctly and remembering simple preferences. We may also use privacy friendly analytics in the future to understand which pages are useful, in general terms, so we can improve the website. If we add analytics or marketing tools that collect more information, we will update this policy and, where required, ask for your consent first.",
            "You can block or delete cookies in your browser settings. Some parts of the website may not work as expected if essential cookies are blocked.",
          ],
        },
        {
          heading: "How we share information",
          paragraphs: [
            "We share information only where it is needed to run our work. This can include trusted service providers who help us host the website, store form submissions, send email or manage project work. These providers may process information only for the service they provide to us.",
            "We may also share information if the law requires it, or to protect our rights, our clients or the public. Project information that a client shares with us in confidence is treated as confidential and is not shared with other clients.",
          ],
        },
        {
          heading: "Data security",
          paragraphs: [
            "We take reasonable technical and organisational steps to protect the information we hold, including access controls for our admin systems, careful password practices and keeping software up to date. No website or online service can promise complete security, so please avoid sending passwords, payment card details or other highly sensitive information through our contact forms.",
          ],
        },
        {
          heading: "How long we keep information",
          paragraphs: [
            "We keep form submissions and project records only for as long as they are needed for the purpose they were collected, for follow up communication, and for legal or accounting records. Job application information is kept for the recruitment process and a reasonable period afterwards in case a suitable role opens. You can ask us to delete your information sooner, subject to any legal duty to keep it.",
          ],
        },
        {
          heading: "Your choices and rights",
          bullets: [
            "Ask what personal information we hold about you.",
            "Ask us to correct information that is wrong or incomplete.",
            "Ask us to delete your information where we no longer need it.",
            "Object to a use of your information, or ask us to limit how we use it.",
            "Withdraw consent where we rely on your consent, for example for optional marketing.",
          ],
          paragraphs: [
            "To make a request, please use the contact form on this website and tell us clearly what you would like us to do. We may need to confirm your identity before we act on a request.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "This website is made for businesses, organisations and adult professionals. It is not directed at children, and we do not knowingly collect personal information from children through our forms.",
          ],
        },
        {
          heading: "Links to other websites",
          paragraphs: [
            "Our website may link to other websites, such as portfolio links shared by team members or client projects. We are not responsible for the privacy practices of those websites. Please read their privacy policies before sharing information with them.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this Privacy Policy as our services, tools or legal duties change. The updated version will be published on this page with a new date at the top. Please check this page from time to time if you would like to stay informed.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "This Privacy Policy is governed by the laws of Pakistan. If you have a concern about how we handle your information, please contact us first through the contact form so we can try to resolve it with you directly.",
          ],
        },
      ]}
    />
  );
}
