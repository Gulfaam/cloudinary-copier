import type { Metadata } from 'next';
import LegalPage, { Section, CONTACT_URL } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | Cloudinary Folder Copier',
  description: 'How Cloudinary Folder Copier handles your Cloudinary credentials and data.',
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <Section title="Summary">
        <p>
          Cloudinary Folder Copier uses your Cloudinary credentials only to perform the transfer you request. We do not
          store them, sell them, or share them with anyone.
        </p>
      </Section>

      <Section title="What you give us">
        <p>To copy a folder, you enter:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>The cloud name, API key and API secret of a source and a target Cloudinary account.</li>
          <li>The path of the folder you want to copy.</li>
        </ul>
      </Section>

      <Section title="How it is used">
        <p>
          These details are sent over HTTPS to our server, which uses them to list the assets in the source folder and
          upload them to the target account through Cloudinary&apos;s API. They are held in memory only for the duration
          of that request and are never written to a database or file.
        </p>
        <p>
          Your assets travel directly between Cloudinary accounts: the target account downloads each file from its
          Cloudinary URL. We do not keep copies of your files.
        </p>
      </Section>

      <Section title="Logs">
        <p>
          If a transfer fails, the server may log the error message and the public ID of the affected file to help
          diagnose problems. Credentials are not logged. Our hosting provider may also keep standard request logs, such
          as IP addresses and timestamps, under its own privacy policy.
        </p>
      </Section>

      <Section title="Cookies and tracking">
        <p>This site does not use cookies, analytics or any third-party tracking.</p>
      </Section>

      <Section title="Third parties">
        <p>
          Transfers are carried out through Cloudinary&apos;s API, so Cloudinary&apos;s own privacy policy applies to
          the data in your accounts.
        </p>
      </Section>

      <Section title="Keeping your account safe">
        <p>
          We recommend creating a dedicated API key for the transfer in your Cloudinary console and deleting it once
          you are done.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          If this policy changes, the date at the top of this page will be updated. Questions can be raised on the{' '}
          <a href={CONTACT_URL} className="text-black underline underline-offset-4">project&apos;s GitHub page</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
