import type { Metadata } from 'next';
import LegalPage, { Section, CONTACT_URL } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use | Cloudinary Folder Copier',
  description: 'The terms for using Cloudinary Folder Copier.',
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <Section title="Using this tool">
        <p>
          Cloudinary Folder Copier is a free tool that copies a folder and its contents from one Cloudinary account to
          another. By using it, you agree to these terms.
        </p>
      </Section>

      <Section title="Your responsibilities">
        <ul className="list-disc pl-5 space-y-1">
          <li>You must be authorized to use the credentials of both accounts you enter.</li>
          <li>You must have the right to copy the assets you transfer.</li>
          <li>You must not use the tool for unlawful purposes or to abuse Cloudinary&apos;s service.</li>
          <li>You remain bound by Cloudinary&apos;s own terms of service.</li>
        </ul>
      </Section>

      <Section title="Files may be overwritten">
        <p>
          If the target account already has an asset with the same public ID as one being copied, it will be{' '}
          <strong className="text-black">replaced</strong>. Back up anything important in the target account before
          you start a transfer.
        </p>
      </Section>

      <Section title="Usage and costs">
        <p>
          Transfers use the storage, bandwidth and API limits of your own Cloudinary accounts. Any charges from
          Cloudinary are your responsibility.
        </p>
      </Section>

      <Section title="No warranty">
        <p>
          The tool is provided &quot;as is&quot;, without warranty of any kind. Transfers may be incomplete, for example
          when a file fails to upload or the request times out. Always check the result in your target account.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          To the fullest extent allowed by law, we are not liable for any loss of data, files or money, or for any other
          damage resulting from your use of the tool.
        </p>
      </Section>

      <Section title="Trademarks">
        <p>
          Cloudinary is a trademark of Cloudinary Ltd. This tool is independent and is not affiliated with, endorsed by
          or sponsored by Cloudinary.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          These terms may change over time; the date at the top of this page shows the latest version. Questions can be
          raised on the{' '}
          <a href={CONTACT_URL} className="text-black underline underline-offset-4">project&apos;s GitHub page</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
