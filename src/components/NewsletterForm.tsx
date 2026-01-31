'use client';

import { useState, FormEvent } from 'react';
import { NewsletterService } from '@/services/NewsletterService';
import { cn } from '@/lib/utils';

interface NewsletterFormProps {
  source?: string;
  className?: string;
  variant?: 'default' | 'compact' | 'inline';
  title?: string;
  description?: string;
  buttonText?: string;
  successMessage?: string;
}

/**
 * NewsletterForm - Formulário de inscrição na newsletter
 * Integrado com o backend via NewsletterService
 */
export function NewsletterForm({
  source = 'newsletter_form',
  className,
  variant = 'default',
  title = 'Newsletter',
  description = 'Receba as melhores dicas diretamente no seu email.',
  buttonText = 'Inscrever-se',
  successMessage = 'Inscrição realizada com sucesso!',
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Honeypot check - se preenchido, é bot
    if (honeypot) return;

    if (!NewsletterService.validateEmail(email)) {
      setError('Por favor, insira um email válido.');
      return;
    }

    setLoading(true);
    setError('');

    const response = await NewsletterService.subscribe({
      email,
      source,
    });

    if (response.success) {
      setSubmitted(true);
      setEmail('');
    } else {
      setError(response.message);
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className={cn('text-center p-4', className)}>
        <div className="text-green-600 font-medium">{successMessage}</div>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm text-gray-500 hover:text-gray-700"
        >
          Inscrever outro email
        </button>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className={cn('flex gap-2', className)}>
        {/* Honeypot */}
        <input
          type="text"
          name="website_url"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px]"
          aria-hidden="true"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Seu email"
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          data-bvx-track="NEWSLETTER_INPUT"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
          data-bvx-track="NEWSLETTER_SUBMIT"
        >
          {loading ? '...' : buttonText}
        </button>
      </form>
    );
  }

  return (
    <div className={cn('p-6 bg-gray-50 rounded-xl', className)}>
      {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
      {description && <p className="text-gray-600 mb-4">{description}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot */}
        <input
          type="text"
          name="website_url"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px]"
          aria-hidden="true"
        />

        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="Seu melhor email"
            className={cn(
              'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary',
              error && 'border-red-500'
            )}
            data-bvx-track="NEWSLETTER_INPUT"
            required
          />
          {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 font-medium"
          data-bvx-track="NEWSLETTER_SUBMIT"
        >
          {loading ? 'Enviando...' : buttonText}
        </button>
      </form>
    </div>
  );
}
