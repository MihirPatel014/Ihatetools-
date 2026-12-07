'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Server, ChevronRight, Copy, Check, Download } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult, trackDownload } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

export function NginxConfigGeneratorTool() {
  const [domain, setDomain] = useState<string>('example.com');
  const [includeWww, setIncludeWww] = useState<boolean>(true);
  const [mode, setMode] = useState<'proxy' | 'static'>('proxy');
  const [proxyPass, setProxyPass] = useState<string>('http://127.0.0.1:3000');
  const [rootPath, setRootPath] = useState<string>('/var/www/example.com/dist');
  const [forceHttps, setForceHttps] = useState<boolean>(true);
  const [enableGzip, setEnableGzip] = useState<boolean>(true);
  const [securityHeaders, setSecurityHeaders] = useState<boolean>(true);
  const [spaFallback, setSpaFallback] = useState<boolean>(true);
  const [maxBodyMb, setMaxBodyMb] = useState<number>(20);
  const [copied, setCopied] = useState(false);

  const configText = useMemo(() => {
    const cleanDomain = domain.trim() || 'example.com';
    const serverNames = includeWww ? `${cleanDomain} www.${cleanDomain}` : cleanDomain;
    const lines: string[] = [];

    if (forceHttps) {
      lines.push(
        'server {',
        '    listen 80;',
        '    listen [::]:80;',
        `    server_name ${serverNames};`,
        '    return 301 https://$host$request_uri;',
        '}',
        ''
      );
    }

    lines.push('server {');
    if (forceHttps) {
      lines.push(
        '    listen 443 ssl http2;',
        '    listen [::]:443 ssl http2;',
        `    server_name ${serverNames};`,
        '',
        `    ssl_certificate /etc/letsencrypt/live/${cleanDomain}/fullchain.pem;`,
        `    ssl_certificate_key /etc/letsencrypt/live/${cleanDomain}/privkey.pem;`
      );
    } else {
      lines.push(
        '    listen 80;',
        '    listen [::]:80;',
        `    server_name ${serverNames};`
      );
    }

    lines.push('', `    client_max_body_size ${Math.max(1, maxBodyMb)}M;`);

    if (enableGzip) {
      lines.push(
        '',
        '    gzip on;',
        '    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;'
      );
    }

    if (securityHeaders) {
      lines.push(
        '',
        '    add_header X-Frame-Options "SAMEORIGIN" always;',
        '    add_header X-Content-Type-Options "nosniff" always;',
        '    add_header Referrer-Policy "strict-origin-when-cross-origin" always;'
      );
    }

    lines.push('');
    if (mode === 'proxy') {
      lines.push(
        '    location / {',
        `        proxy_pass ${proxyPass.trim() || 'http://127.0.0.1:3000'};`,
        '        proxy_http_version 1.1;',
        '        proxy_set_header Upgrade $http_upgrade;',
        '        proxy_set_header Connection "upgrade";',
        '        proxy_set_header Host $host;',
        '        proxy_set_header X-Real-IP $remote_addr;',
        '        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;',
        '        proxy_set_header X-Forwarded-Proto $scheme;',
        '    }'
      );
    } else {
      lines.push(
        `    root ${rootPath.trim() || '/var/www/html'};`,
        '    index index.html;',
        '',
        '    location / {',
        spaFallback ? '        try_files $uri $uri/ /index.html;' : '        try_files $uri $uri/ =404;',
        '    }'
      );
    }

    lines.push('}');
    return lines.join('\n');
  }, [domain, includeWww, mode, proxyPass, rootPath, forceHttps, enableGzip, securityHeaders, spaFallback, maxBodyMb]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(configText);
      setCopied(true);
      trackToolUse('nginx_config_generator', 'developer-tools');
      trackCopyResult('nginx_config_generator');
      toast.success('Nginx config copied');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([configText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(domain.trim() || 'site').replace(/[^a-z0-9.-]/gi, '_')}.conf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    trackToolUse('nginx_config_generator', 'developer-tools');
    trackDownload('nginx_config_generator');
  };

  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/tools?category=developer-tools" className="hover:text-gray-900">Developer Tools</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Nginx Config Generator</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
            <Server className="w-3.5 h-3.5" />
            <span>DevOps &amp; Server Config</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Nginx Server Block Config Generator
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Generate production-ready Nginx server blocks for Node.js/Next.js reverse proxies or static SPAs with SSL
            redirect, Gzip, and security headers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Server Options</h2>

            <div>
              <label htmlFor="nginx-domain" className="block text-sm font-medium text-gray-700 mb-1">Domain Name</label>
              <input
                id="nginx-domain"
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm text-gray-900"
              />
            </div>

            <div>
              <label htmlFor="nginx-mode" className="block text-sm font-medium text-gray-700 mb-1">Server Mode</label>
              <select
                id="nginx-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as 'proxy' | 'static')}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm bg-white text-gray-900"
              >
                <option value="proxy">Reverse Proxy (Node.js / Next.js / Docker)</option>
                <option value="static">Static Site / SPA</option>
              </select>
            </div>

            {mode === 'proxy' ? (
              <div>
                <label htmlFor="nginx-proxy" className="block text-sm font-medium text-gray-700 mb-1">Upstream Proxy URL</label>
                <input
                  id="nginx-proxy"
                  type="text"
                  value={proxyPass}
                  onChange={(e) => setProxyPass(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 font-mono text-sm text-gray-900"
                />
              </div>
            ) : (
              <div>
                <label htmlFor="nginx-root" className="block text-sm font-medium text-gray-700 mb-1">Document Root</label>
                <input
                  id="nginx-root"
                  type="text"
                  value={rootPath}
                  onChange={(e) => setRootPath(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 font-mono text-sm text-gray-900"
                />
              </div>
            )}

            <div>
              <label htmlFor="nginx-body" className="block text-sm font-medium text-gray-700 mb-1">
                Max Upload Size (MB)
              </label>
              <input
                id="nginx-body"
                type="number"
                min={1}
                value={maxBodyMb}
                onChange={(e) => setMaxBodyMb(Number(e.target.value) || 1)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm text-gray-900"
              />
            </div>

            <div className="space-y-2.5 pt-1 text-sm text-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={includeWww} onChange={(e) => setIncludeWww(e.target.checked)} className="rounded" />
                <span>Include www.{domain || 'example.com'}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={forceHttps} onChange={(e) => setForceHttps(e.target.checked)} className="rounded" />
                <span>Force HTTPS (HTTP → HTTPS 301 + SSL)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={enableGzip} onChange={(e) => setEnableGzip(e.target.checked)} className="rounded" />
                <span>Enable Gzip compression</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={securityHeaders} onChange={(e) => setSecurityHeaders(e.target.checked)} className="rounded" />
                <span>Add security headers</span>
              </label>
              {mode === 'static' && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={spaFallback} onChange={(e) => setSpaFallback(e.target.checked)} className="rounded" />
                  <span>SPA history fallback (try_files → /index.html)</span>
                </label>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-lg font-semibold text-gray-900">Generated nginx.conf</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download .conf
                </button>
              </div>
            </div>

            <pre className="flex-1 p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
              <code>{configText}</code>
            </pre>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Deploy Your Nginx Server Block"
          steps={[
            { title: 'Configure Domain & Mode', description: 'Enter your domain and choose Reverse Proxy or Static Site.' },
            { title: 'Toggle SSL & Performance', description: 'Enable HTTPS redirect, Gzip compression, and security headers.' },
            { title: 'Test & Reload Nginx', description: 'Save to /etc/nginx/sites-available/, run sudo nginx -t, and reload Nginx.' },
          ]}
          tipsTitle="Nginx Production Checklist"
          tips={[
            'Always run sudo nginx -t before reloading to catch syntax issues.',
            'Include Upgrade and Connection headers when proxying WebSockets or Next.js dev/live routes.',
            'Use Certbot (--nginx) to provision Let’s Encrypt SSL certificates automatically.',
            'Increase client_max_body_size if your app accepts large file uploads.',
          ]}
          faqs={[
            {
              question: 'Where do I place this config file on Ubuntu/Debian?',
              answer: 'Save it in /etc/nginx/sites-available/yourdomain.conf, symlink it to /etc/nginx/sites-enabled/, run sudo nginx -t, and then sudo systemctl reload nginx.',
            },
            {
              question: 'Does this support WebSockets?',
              answer: 'Yes, the Reverse Proxy block includes proxy_http_version 1.1 along with Upgrade and Connection headers.',
            },
          ]}
          relatedTools={[
            { name: 'Cron Generator', href: '/tools/cron-expression-generator', description: 'Build 5-field cron schedules.' },
            { name: 'JWT Debugger', href: '/tools/jwt-debugger', description: 'Decode and inspect JWT tokens.' },
            { name: 'JSON Formatter', href: '/tools/json-formatter', description: 'Format and validate JSON payloads.' },
            { name: 'SQL Formatter', href: '/tools/sql-formatter', description: 'Beautify SQL queries.' },
          ]}
        />
      </div>
    </div>
  );
}
