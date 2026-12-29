import { LegalPage } from "./LegalPage";

export default function TermsAndConditions() {
  return (
    <LegalPage
      eyebrow="Terms and Conditions"
      title="Clear terms for working together."
      intro="The rules for using this website and the general terms that apply to ElyvoraTech projects and services."
      updated="20 December 2026"
      sections={[
        {
          heading: "About these terms",
          paragraphs: [
            "These Terms and Conditions apply when you visit or use this website, send us a message or quote request, apply for a role, or engage ElyvoraTech for services. By using this website, you agree to these terms. If you do not agree, please do not use the website.",
            "For client projects, a written proposal, quotation or agreement for that project will also apply. If there is a conflict between that project document and these general terms, the project document will take priority for that project.",
          ],
        },
        {
          heading: "Our services",
          paragraphs: [
            "ElyvoraTech provides software related services which may include website development, mobile application development, custom software, user interface and user experience design, AI features and automation, cloud setup and support, and security focused improvements. The exact scope, deliverables, timeline and price for any project are confirmed in writing before work begins.",
            "Information on this website is general information about our services. It is not a binding offer, and a project only starts when both sides agree the scope and terms in writing.",
          ],
        },
        {
          heading: "Using this website",
          bullets: [
            "Use the website only for lawful purposes and in a way that does not harm the website or other users.",
            "Do not try to gain unauthorised access to our admin systems, servers, accounts or data.",
            "Do not upload or send harmful code, spam, or content that is unlawful, misleading or infringes the rights of others.",
            "Do not copy, scrape or reuse website content, design or branding for commercial purposes without our written permission.",
            "Make sure the information you submit through our forms is accurate and that you have the right to share it.",
          ],
        },
        {
          heading: "Quotes, payment and project work",
          bullets: [
            "Quotations are based on the requirements shared with us. If requirements change, the price and timeline may change, and we will discuss this with you before doing extra work.",
            "Payment terms, including any advance payment, milestone payments and final payment, are stated in the project proposal or invoice. Work may pause if an agreed payment is overdue.",
            "Clients are responsible for providing content, feedback, approvals, account access and other materials needed for the project in good time. Delays in providing these may affect the timeline.",
            "We will make reasonable efforts to meet agreed timelines. Timelines are estimates unless a project document clearly states a fixed deadline.",
            "After delivery, clients should review the work promptly and tell us about any issues within the review period stated in the project document, so we can address them.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The ElyvoraTech name, logo, website design and website content belong to ElyvoraTech or our licensors and may not be used without written permission.",
            "For client projects, ownership and licence rights for the final deliverables are as stated in the project document. As a general rule, once full payment for a project is received, the client receives the rights agreed for the final deliverables created specifically for that project. Our pre existing tools, libraries, frameworks, general know how and reusable components remain ours, and open source components remain under their own licences.",
            "Clients confirm that content, images, logos and materials they provide to us can lawfully be used in their project.",
          ],
        },
        {
          heading: "Third party services",
          paragraphs: [
            "Projects may use third party services such as hosting, domain registration, payment gateways, maps, email services, app stores or AI providers. Those services have their own terms, pricing and privacy policies, and clients are responsible for their accounts and fees unless the project document states otherwise. We are not responsible for outages, price changes or policy changes by third party providers, but we will help clients understand reasonable options where we can.",
          ],
        },
        {
          heading: "Warranties and liability",
          paragraphs: [
            "We provide our services with reasonable skill and care. This website is provided for general information, and we do not promise that it will always be available, error free or suitable for every purpose.",
            "To the extent allowed by law, ElyvoraTech is not liable for indirect or consequential loss, loss of profit, loss of data or loss of business opportunity arising from use of this website. Nothing in these terms limits liability where the law does not allow such a limit, including liability for fraud or for death or personal injury caused by negligence.",
            "Clients are responsible for keeping their own backups of important data and for the lawful use of the products we build for them.",
          ],
        },
        {
          heading: "Confidentiality",
          paragraphs: [
            "Both sides should treat non public project information shared during discussions and project work as confidential and use it only for the project. This does not apply to information that is already public, was already known, or must be disclosed by law.",
          ],
        },
        {
          heading: "Job applications",
          paragraphs: [
            "Submitting a job application through this website does not create an employment relationship and does not guarantee an interview or a role. Please only submit information that is true and your own. We handle application information as described in our Privacy Policy.",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "We may update these Terms and Conditions as our services or legal duties change. The updated version will be published on this page with a new date at the top. Continued use of the website after an update means you accept the updated terms. Project terms already agreed in writing for an ongoing project are not changed by a website update unless both sides agree in writing.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of Pakistan. If a dispute arises, both sides should first try to resolve it through good faith discussion. If that does not resolve it, the courts of Pakistan will have jurisdiction, subject to any different arrangement clearly stated in a signed project document.",
          ],
        },
      ]}
    />
  );
}
