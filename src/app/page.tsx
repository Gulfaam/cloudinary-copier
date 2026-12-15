'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Cloud, FolderTree } from 'lucide-react';
import { Footer } from './components/LegalPage';

type TransferState = 'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR';

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  dark = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  dark?: boolean;
}) {
  return (
    <label className="block">
      <span className={`block text-xs font-medium uppercase tracking-wider mb-2 ${dark ? 'text-white/50' : 'text-black/50'}`}>
        {label}
      </span>
      <input
        required
        type={type}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl outline-none transition-all ${
          dark
            ? 'bg-white/10 text-white placeholder:text-white/30 focus:bg-white/20'
            : 'bg-neutral-100 text-black placeholder:text-black/30 focus:bg-neutral-200'
        }`}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </label>
  );
}

function AccountCard({
  step,
  title,
  dark,
  children,
}: {
  step: string;
  title: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`rounded-3xl p-6 md:p-8 space-y-5 shadow-xl ${
        dark ? 'bg-black text-white shadow-black/20' : 'bg-white text-black shadow-black/5'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
            dark ? 'bg-white text-black' : 'bg-black text-white'
          }`}
        >
          {step}
        </span>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const [sourceCloudName, setSourceCloudName] = useState('');
  const [sourceApiKey, setSourceApiKey] = useState('');
  const [sourceApiSecret, setSourceApiSecret] = useState('');

  const [targetCloudName, setTargetCloudName] = useState('');
  const [targetApiKey, setTargetApiKey] = useState('');
  const [targetApiSecret, setTargetApiSecret] = useState('');

  const [folderPath, setFolderPath] = useState('');
  const [transferState, setTransferState] = useState<TransferState>('IDLE');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedAssets, setCopiedAssets] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTransferState('LOADING');
    setStatusMessage('Listing and copying assets...');
    setCopiedAssets(0);

    try {
      const response = await fetch('/api/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceCloudName,
          sourceApiKey,
          sourceApiSecret,
          targetCloudName,
          targetApiKey,
          targetApiSecret,
          folderPath,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to transfer folder');
      }

      setTransferState('SUCCESS');
      setStatusMessage('Transfer completed');
      setCopiedAssets(data.transferredCount || 0);
    } catch (err) {
      setTransferState('ERROR');
      setStatusMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    }
  };

  const loading = transferState === 'LOADING';

  return (
    <main className="min-h-screen bg-neutral-100 text-black px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <motion.header
          className="text-center mb-12"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-white shadow-lg shadow-black/5">
              <Cloud className="w-7 h-7" />
            </div>
            <ArrowRight className="w-5 h-5 text-black/30" />
            <div className="p-3 rounded-2xl bg-black text-white shadow-lg shadow-black/20">
              <Cloud className="w-7 h-7" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">Cloudinary Folder Copier</h1>
          <p className="text-black/50 text-lg max-w-md mx-auto">
            Move a folder and everything in it from one account to another.
          </p>
        </motion.header>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AccountCard step="1" title="Source account">
              <Field label="Cloud name" placeholder="demo-source" value={sourceCloudName} onChange={setSourceCloudName} />
              <Field label="API key" placeholder="Your API key" value={sourceApiKey} onChange={setSourceApiKey} />
              <Field label="API secret" type="password" placeholder="••••••••••••" value={sourceApiSecret} onChange={setSourceApiSecret} />
            </AccountCard>

            <AccountCard step="2" title="Target account" dark>
              <Field dark label="Cloud name" placeholder="demo-target" value={targetCloudName} onChange={setTargetCloudName} />
              <Field dark label="API key" placeholder="Your API key" value={targetApiKey} onChange={setTargetApiKey} />
              <Field dark label="API secret" type="password" placeholder="••••••••••••" value={targetApiSecret} onChange={setTargetApiSecret} />
            </AccountCard>
          </div>

          <section className="rounded-3xl bg-white p-6 md:p-8 shadow-xl shadow-black/5">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-semibold">3</span>
              <h2 className="text-lg font-semibold">Folder to copy</h2>
              <FolderTree className="w-5 h-5 text-black/30 ml-auto" />
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                required
                placeholder="assets/images/campaign-2026"
                className="flex-1 px-5 py-4 rounded-2xl bg-neutral-100 text-black text-lg placeholder:text-black/30 outline-none focus:bg-neutral-200 transition-all"
                value={folderPath}
                onChange={e => setFolderPath(e.target.value)}
              />
              <button
                disabled={loading}
                className="px-8 py-4 rounded-2xl bg-black text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-black/20 hover:bg-neutral-800 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Transferring
                  </>
                ) : (
                  <>
                    Start transfer
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </section>

          <AnimatePresence mode="wait">
            {transferState !== 'IDLE' && (
              <motion.div
                key={transferState}
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`mx-auto w-fit max-w-full px-6 py-3 rounded-full flex items-center gap-3 text-sm font-medium shadow-lg ${
                  transferState === 'LOADING'
                    ? 'bg-white text-black/70 shadow-black/5'
                    : 'bg-black text-white shadow-black/20'
                }`}
              >
                {transferState === 'LOADING' && <Loader2 className="w-5 h-5 animate-spin shrink-0" />}
                {transferState === 'SUCCESS' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                {transferState === 'ERROR' && <AlertCircle className="w-5 h-5 shrink-0" />}
                <span>
                  {statusMessage}
                  {transferState === 'SUCCESS' && ` · ${copiedAssets} assets copied`}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        <Footer />
      </div>
    </main>
  );
}
