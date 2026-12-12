'use client';

import React, { useState, useEffect } from 'react';
import {
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Instagram,
  Linkedin,
  Globe,
  Mail,
  Layers,
} from 'lucide-react';
import { SiteContent } from '@/lib/types';
import { INITIAL_SITE_CONTENT } from '@/lib/seedData';

export default function AdminFooterSettingsPage() {
  const [content, setContent] = useState<SiteContent>(INITIAL_SITE_CONTENT);
  const [customSocials, setCustomSocials] = useState<{ name: string; url: string }[]>([]);
  const [newPlatformName, setNewPlatformName] = useState('');
  const [newPlatformUrl, setNewPlatformUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/content')
      .then((r) => r.json())
      .then((data) => {
        if (data?.content) {
          setContent(data.content);
          if (Array.isArray(data.content.custom_socials)) {
            setCustomSocials(data.content.custom_socials);
          } else if (typeof data.content.custom_socials === 'string') {
            try {
              setCustomSocials(JSON.parse(data.content.custom_socials));
            } catch {
              setCustomSocials([]);
            }
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch footer settings error:', err);
        setLoading(false);
      });
  }, []);

  const handleChange = (key: keyof SiteContent, value: string) => {
    setContent((prev) => ({
      ...prev,
      [key]: value,
    }));
    setSavedSuccess(false);
  };

  const handleAddCustomSocial = () => {
    if (!newPlatformName.trim() || !newPlatformUrl.trim()) return;
    const updated = [...customSocials, { name: newPlatformName.trim(), url: newPlatformUrl.trim() }];
    setCustomSocials(updated);
    setNewPlatformName('');
    setNewPlatformUrl('');
    setSavedSuccess(false);
  };

  const handleRemoveCustomSocial = (index: number) => {
    const updated = customSocials.filter((_, i) => i !== index);
    setCustomSocials(updated);
    setSavedSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSavedSuccess(false);

    try {
      const payload = {
        ...content,
        custom_socials: JSON.stringify(customSocials),
      };

      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update footer settings');
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err: any) {
      setError(err.message || 'Error saving footer settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs font-mono text-gray-400">
        Loading Footer Settings...
      </div>
    );
  }

  // Only Instagram and LinkedIn channels
  const socialChannels = [
    { key: 'contact_instagram' as const, label: 'Instagram URL', icon: Instagram, placeholder: 'https://www.instagram.com/infinity.smart.india?hvrq=aDZ0Z2c0a3Nyb2E2' },
    { key: 'contact_linkedin' as const, label: 'LinkedIn URL', icon: Linkedin, placeholder: 'https://www.linkedin.com/company/infinity-smart-india-digital-solutions/' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-accent text-[11px] font-mono uppercase tracking-widest font-semibold mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>GLOBAL FOOTER CONFIGURATION</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Footer Settings
          </h1>
          <p className="text-xs font-mono text-gray-500 mt-1 uppercase tracking-wider">
            Manage contact channels, conditional social icons, and legal footer copy dynamically
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono rounded-lg animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Footer Published Live!</span>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Information Banner */}
      <div className="p-4 bg-blue-50/70 border border-blue-200/60 rounded-2xl flex items-start gap-3 text-xs text-blue-900 leading-relaxed font-sans">
        <Layers className="w-4 h-4 text-accent shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">Conditional Icon Display Active:</strong> Social media icons are rendered on the live website ONLY when their corresponding URL is provided. Empty fields will not leave blank spaces or placeholders. Changes update in real-time.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-32">
        {/* A. Contact Information */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-5">
          <div className="border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-accent" />
            <div>
              <h2 className="text-lg font-bold text-gray-900">A. Contact Information</h2>
              <p className="text-xs font-mono text-gray-400 uppercase">
                Direct phone & email channels shown in the footer
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-600 font-semibold mb-1.5">
                Business Email Address*
              </label>
              <input
                type="email"
                required
                value={content.contact_email}
                onChange={(e) => handleChange('contact_email', e.target.value)}
                placeholder="hello@isidigital.studio"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-sans focus:bg-white focus:outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-600 font-semibold mb-1.5">
                Primary Mobile Number*
              </label>
              <input
                type="text"
                required
                value={content.contact_phone}
                onChange={(e) => handleChange('contact_phone', e.target.value)}
                placeholder="9773900520"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-sans focus:bg-white focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>

        {/* B & C. Social Media Links (Conditional) */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-6">
          <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-accent" />
              <div>
                <h2 className="text-lg font-bold text-gray-900">B & C. Social Media Profiles</h2>
                <p className="text-xs font-mono text-gray-400 uppercase">
                  Icons appear dynamically based on filled URLs. Empty fields remain hidden.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {socialChannels.map((channel) => {
              const Icon = channel.icon;
              const val = (content[channel.key] as string) || '';
              const isActive = Boolean(val.trim());

              return (
                <div key={channel.key} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-600 font-semibold flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-accent" />
                      <span>{channel.label}</span>
                    </label>
                    {isActive ? (
                      <span className="text-[10px] font-mono uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                        Active
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono uppercase text-gray-400">
                        Hidden
                      </span>
                    )}
                  </div>
                  <input
                    type="url"
                    value={val}
                    onChange={(e) => handleChange(channel.key, e.target.value)}
                    placeholder={channel.placeholder}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm font-sans focus:outline-none focus:border-accent border transition-colors ${
                      isActive ? 'bg-white border-blue-200' : 'bg-gray-50 border-gray-200'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* D. Footer Text */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-5">
          <div className="border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-accent" />
            <div>
              <h2 className="text-lg font-bold text-gray-900">D. Footer Text & Copyright</h2>
              <p className="text-xs font-mono text-gray-400 uppercase">
                Tagline, copyright legal notice, and optional contact note
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-600 font-semibold mb-1.5">
                Business Description or Short Footer Tagline
              </label>
              <input
                type="text"
                value={content.footer_tagline}
                onChange={(e) => handleChange('footer_tagline', e.target.value)}
                placeholder="Web Development Portfolio & Client Acquisition"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-sans focus:bg-white focus:outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-600 font-semibold mb-1.5">
                Copyright Text
              </label>
              <input
                type="text"
                value={content.footer_copyright || ''}
                onChange={(e) => handleChange('footer_copyright', e.target.value)}
                placeholder="ISI Studio. All rights reserved."
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-sans focus:bg-white focus:outline-none focus:border-accent"
              />
              <span className="text-[11px] text-gray-400 font-mono mt-1 block">
                The current year is automatically prepended (e.g. &ldquo;© 2026 ISI Studio. All rights reserved.&rdquo;).
              </span>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-600 font-semibold mb-1.5">
                Optional Footer Contact Note
              </label>
              <input
                type="text"
                value={content.footer_contact_text || ''}
                onChange={(e) => handleChange('footer_contact_text', e.target.value)}
                placeholder="Available for bespoke projects & technical consultations worldwide."
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-sans focus:bg-white focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>

        {/* Floating Save & Publish Bar */}
        <div className="sticky bottom-6 p-4 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl shadow-xl flex items-center justify-between">
          <span className="text-xs font-mono text-gray-500">
            Unsaved changes will not be visible on the live site.
          </span>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-7 py-3 bg-accent hover:bg-accent-hover text-white text-xs font-mono font-bold uppercase rounded-xl transition-all shadow-sm hover:shadow disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Settings...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Footer Settings</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}