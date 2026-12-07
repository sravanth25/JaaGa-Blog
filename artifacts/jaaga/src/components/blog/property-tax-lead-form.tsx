'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const CORPORATIONS = ['GHMC', 'Cyberabad (CMC)', 'Malkajgiri (MMC)', 'Other municipality', 'Not sure'];

type Status = 'idle' | 'sending' | 'done' | 'error';

/**
 * "Let JaaGa find your property tax" request form. Submissions go to
 * /api/leads/property-tax, which forwards them to JaaGa's private Google Sheet.
 */
export function PropertyTaxLeadForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get('name') || ''),
      mobile: String(form.get('mobile') || ''),
      email: String(form.get('email') || ''),
      corporation: String(form.get('corporation') || ''),
      houseNumber: String(form.get('houseNumber') || ''),
      ownerName: String(form.get('ownerName') || ''),
      ptin: String(form.get('ptin') || ''),
      locality: String(form.get('locality') || ''),
      website: String(form.get('website') || ''),
      consent: form.get('consent') === 'on',
      page: typeof window !== 'undefined' ? window.location.href : '',
    };

    if (!payload.houseNumber && !payload.ownerName && !payload.ptin) {
      setStatus('error');
      setError('Please enter a house/door number, owner name or PTIN.');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/leads/property-tax', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('done');
      } else {
        setStatus('error');
        setError(data.error || 'Something went wrong. Please try again or call +91 88851 66880.');
      }
    } catch {
      setStatus('error');
      setError('Network error. Please try again or call +91 88851 66880.');
    }
  }

  return (
    <section
      id="find-my-property-tax"
      aria-labelledby="ptax-form-heading"
      className="mt-12 scroll-mt-24 rounded-xl border-2 border-primary/30 bg-primary/5 p-5 sm:p-6"
    >
      <h2 id="ptax-form-heading" className="font-headline text-2xl font-bold">
        Let JaaGa find your property tax
      </h2>
      <p className="mt-2 text-muted-foreground">
        Share your house number, door number or owner name. Our team will trace your property tax record and contact you with the details and receipt.
      </p>

      {status === 'done' ? (
        <div role="status" className="mt-5 rounded-lg border border-green-600/30 bg-green-50 p-4 text-green-900 dark:bg-green-950 dark:text-green-100">
          <p className="font-semibold">Thank you. We have received your request.</p>
          <p className="mt-1 text-sm">The JaaGa team will contact you on the mobile number you gave. For urgent help, call +91 88851 66880.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-name">Your name *</Label>
            <Input id="ptax-name" name="name" required maxLength={100} autoComplete="name" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-mobile">Mobile number *</Label>
            <Input id="ptax-mobile" name="mobile" type="tel" inputMode="tel" required maxLength={14} autoComplete="tel" placeholder="10-digit mobile" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-email">Email (optional)</Label>
            <Input id="ptax-email" name="email" type="email" maxLength={120} autoComplete="email" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-corp">Corporation *</Label>
            <select
              id="ptax-corp"
              name="corporation"
              required
              defaultValue=""
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="" disabled>Choose one</option>
              {CORPORATIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-house">House / door number</Label>
            <Input id="ptax-house" name="houseNumber" maxLength={80} placeholder="As on your documents" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-owner">Owner name on the tax record</Label>
            <Input id="ptax-owner" name="ownerName" maxLength={120} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-ptin">PTIN (if you know it)</Label>
            <Input id="ptax-ptin" name="ptin" maxLength={20} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ptax-locality">Locality / area</Label>
            <Input id="ptax-locality" name="locality" maxLength={120} placeholder="e.g. Kukatpally" />
          </div>

          {/* Honeypot for bots: hidden from people and screen readers. */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="ptax-website">Website</label>
            <input id="ptax-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <label className="sm:col-span-2 flex items-start gap-2 text-sm text-muted-foreground">
            <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#153568]" />
            <span>I agree that JaaGa may contact me by phone, WhatsApp or email about this property tax request.</span>
          </label>

          {status === 'error' && (
            <p role="alert" className="sm:col-span-2 text-sm font-medium text-red-700 dark:text-red-400">{error}</p>
          )}

          <div className="sm:col-span-2">
            <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto bg-[#153568] hover:bg-[#0f284f] text-white">
              {status === 'sending' ? 'Sending…' : 'Request help finding my property tax'}
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">* Required. Enter at least one of house/door number, owner name or PTIN.</p>
          </div>
        </form>
      )}
    </section>
  );
}
