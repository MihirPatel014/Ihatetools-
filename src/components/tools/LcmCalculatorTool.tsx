'use client';

import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowRight,
  Divide,
  Hash,
  Share2,
} from 'lucide-react';

interface PrimeFactorization {
  number: number;
  factors: Record<number, number>; // prime -> exponent
  display: string;
}

// Math helper: Greatest Common Divisor using Euclid's Algorithm
function calculateGcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x;
}

// Math helper: Prime Factorization of an integer
function getPrimeFactorization(n: number): PrimeFactorization {
  const num = Math.abs(n);
  const factors: Record<number, number> = {};
  let d = 2;
  let current = num;

  while (d * d <= current) {
    while (current % d === 0) {
      factors[d] = (factors[d] || 0) + 1;
      current = Math.floor(current / d);
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (current > 1) {
    factors[current] = (factors[current] || 0) + 1;
  }

  const parts = Object.entries(factors).map(([p, exp]) =>
    exp > 1 ? `${p}^${exp}` : `${p}`
  );

  return {
    number: num,
    factors,
    display: parts.length > 0 ? parts.join(' × ') : '1',
  };
}

export function LcmCalculatorTool() {
  const [rawInput, setRawInput] = useState<string>('12, 18, 30');
  const [selectedMethodTab, setSelectedMethodTab] = useState<'all' | 'prime' | 'ladder' | 'multiples' | 'gcd'>('all');
  const [copied, setCopied] = useState<boolean>(false);

  // Parse and validate input numbers
  const { numbers, error } = useMemo(() => {
    const cleaned = rawInput.trim();
    if (!cleaned) {
      return { numbers: [], error: 'Please enter at least two numbers.' };
    }

    const tokens = cleaned
      .split(/[,\s+]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    if (tokens.length < 2) {
      return { numbers: [], error: 'Please enter at least 2 positive integers.' };
    }

    const parsed: number[] = [];
    for (const token of tokens) {
      const val = Number(token);
      if (!Number.isInteger(val) || val <= 0) {
        return { numbers: [], error: `"${token}" is not a valid positive whole number.` };
      }
      if (val > 10000000) {
        return { numbers: [], error: `Number ${val} exceeds maximum allowed value (10,000,000).` };
      }
      parsed.push(val);
    }

    return { numbers: parsed, error: null };
  }, [rawInput]);

  // Comprehensive calculation results across all 4 methodologies
  const calculation = useMemo(() => {
    if (numbers.length < 2 || error) return null;

    // 1. Prime Factorization calculation
    const factorizations = numbers.map(getPrimeFactorization);
    const maxPrimePowers: Record<number, number> = {};

    factorizations.forEach((f) => {
      Object.entries(f.factors).forEach(([primeStr, exp]) => {
        const p = Number(primeStr);
        maxPrimePowers[p] = Math.max(maxPrimePowers[p] || 0, exp);
      });
    });

    let primeLcm = 1;
    const primeFormulaParts: string[] = [];
    Object.entries(maxPrimePowers).forEach(([primeStr, exp]) => {
      const p = Number(primeStr);
      primeLcm *= Math.pow(p, exp);
      primeFormulaParts.push(exp > 1 ? `${p}^${exp}` : `${p}`);
    });

    // 2. GCD Formula for pairwise calculation
    let currentLcm = numbers[0];
    const gcdSteps: { a: number; b: number; gcd: number; nextLcm: number }[] = [];

    for (let i = 1; i < numbers.length; i++) {
      const a = currentLcm;
      const b = numbers[i];
      const g = calculateGcd(a, b);
      const next = (a * b) / g;
      gcdSteps.push({ a, b, gcd: g, nextLcm: next });
      currentLcm = next;
    }

    // 3. Multiples series (first 10 multiples of each)
    const multiplesSeries = numbers.map((n) => {
      const list: number[] = [];
      const limit = Math.min(10, Math.ceil(currentLcm / n) + 2);
      for (let m = 1; m <= limit; m++) {
        list.push(n * m);
      }
      return { number: n, list };
    });

    return {
      lcm: currentLcm,
      factorizations,
      maxPrimePowers,
      primeFormula: primeFormulaParts.join(' × '),
      gcdSteps,
      multiplesSeries,
    };
  }, [numbers, error]);

  const handleCopy = () => {
    if (!calculation) return;
    const text = `LCM(${numbers.join(', ')}) = ${calculation.lcm}
Calculation Method (Prime Factorization):
${calculation.factorizations.map((f) => `${f.number} = ${f.display}`).join('\n')}
LCM Formula: ${calculation.primeFormula} = ${calculation.lcm}
Computed with ihatetools Free Online Tools`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const setPreset = (preset: string) => {
    setRawInput(preset);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* ─────────────────────────────────────────────────────────────
          Calculator Main Interactive Card
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Calculator size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Least Common Multiple Calculator
              </h2>
              <p className="text-xs text-slate-500">
                Supports 2 to 10 comma-separated whole integers
              </p>
            </div>
          </div>

          {/* Quick Clear / Reset */}
          <button
            type="button"
            onClick={() => setRawInput('12, 18')}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>

        {/* Input Field */}
        <div className="space-y-2">
          <label htmlFor="lcm-numbers-input" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Enter Numbers (separated by commas or spaces):
          </label>
          <div className="relative">
            <input
              id="lcm-numbers-input"
              type="text"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="e.g. 12, 18, 30"
              className={`w-full px-4 py-3.5 sm:text-lg font-mono rounded-2xl border transition-all outline-hidden ${
                error
                  ? 'border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-50 bg-rose-50/20'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 bg-white'
              }`}
            />
          </div>

          {error && (
            <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1.5">
              <span>✕</span> {error}
            </p>
          )}

          {/* Quick Example Presets */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
            <span className="text-slate-400 font-medium mr-1 text-[11px]">Quick Samples:</span>
            {['12, 18', '8, 12, 20', '24, 36', '15, 25, 35', '7, 13'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setPreset(preset)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-mono text-xs transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            Calculation Result Display
        ───────────────────────────────────────────────────────────── */}
        {calculation && (
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 sm:p-7 shadow-md space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Least Common Multiple Result
                </span>
                <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold tracking-tight text-white mt-1">
                  LCM = {calculation.lcm.toLocaleString()}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-semibold backdrop-blur-xs transition-all cursor-pointer shadow-xs active:scale-95"
              >
                {copied ? <Check size={14} className="text-emerald-300" /> : <Copy size={14} />}
                {copied ? 'Copied Solution!' : 'Copy Solution'}
              </button>
            </div>

            <div className="pt-3 border-t border-white/20 text-xs text-blue-100 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span><strong>Input values:</strong> {numbers.join(', ')}</span>
              <span>•</span>
              <span><strong>Prime factors:</strong> {calculation.primeFormula}</span>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            Step-by-Step Methodology Tabs
        ───────────────────────────────────────────────────────────── */}
        {calculation && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Layers size={14} className="text-blue-600" />
                Step-by-Step Proof Methods:
              </span>
              <div className="flex gap-1 overflow-x-auto">
                {[
                  { id: 'all', label: 'All Methods' },
                  { id: 'prime', label: 'Prime Factors' },
                  { id: 'gcd', label: 'GCD Formula' },
                  { id: 'multiples', label: 'Listing Multiples' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedMethodTab(tab.id as any)}
                    className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      selectedMethodTab === tab.id
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Method 1: Prime Factorization */}
            {(selectedMethodTab === 'all' || selectedMethodTab === 'prime') && (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center text-xs">1</span>
                    Prime Factorization Method
                  </h3>
                  <span className="text-[11px] text-slate-500 font-mono">Standard Academic Method</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
                  {calculation.factorizations.map((f) => (
                    <div key={f.number} className="bg-white p-3 rounded-xl border border-slate-200/80 text-xs font-mono">
                      <span className="text-slate-500 block text-[10px] uppercase">Number</span>
                      <span className="font-bold text-slate-900 text-sm">{f.number}</span> = {f.display}
                    </div>
                  ))}
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-xs space-y-1.5 text-slate-700">
                  <p className="font-medium text-slate-900">Highest powers for each prime factor:</p>
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {Object.entries(calculation.maxPrimePowers).map(([prime, exp]) => (
                      <span key={prime} className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 font-mono font-semibold text-xs border border-blue-200/60">
                        {prime}^{exp} = {Math.pow(Number(prime), exp)}
                      </span>
                    ))}
                  </div>
                  <p className="pt-2 text-slate-600 border-t border-slate-100">
                    Multiply highest powers: <span className="font-mono font-bold text-slate-900">{calculation.primeFormula} = {calculation.lcm}</span>
                  </p>
                </div>
              </div>
            )}

            {/* Method 2: GCD Formula */}
            {(selectedMethodTab === 'all' || selectedMethodTab === 'gcd') && (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center text-xs">2</span>
                    Greatest Common Divisor (GCD) Formula Method
                  </h3>
                  <span className="text-[11px] text-slate-500 font-mono">LCM(a,b) = (a × b) / GCD(a,b)</span>
                </div>

                <div className="space-y-2">
                  {calculation.gcdSteps.map((step, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200/80 text-xs font-mono space-y-1">
                      <div className="flex justify-between text-slate-500 text-[11px]">
                        <span>Step {idx + 1}: Pair ({step.a}, {step.b})</span>
                        <span>GCD = {step.gcd}</span>
                      </div>
                      <div className="text-slate-900 font-medium">
                        ({step.a} × {step.b}) / {step.gcd} = {step.a * step.b} / {step.gcd} = <strong className="text-blue-600">{step.nextLcm}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Method 3: Listing Multiples */}
            {(selectedMethodTab === 'all' || selectedMethodTab === 'multiples') && (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center text-xs">3</span>
                    Listing Multiples Method
                  </h3>
                  <span className="text-[11px] text-slate-500 font-mono">First Common Match</span>
                </div>

                <div className="space-y-2">
                  {calculation.multiplesSeries.map((series) => (
                    <div key={series.number} className="bg-white p-3 rounded-xl border border-slate-200/80 text-xs space-y-1">
                      <span className="font-semibold text-slate-900">Multiples of {series.number}:</span>
                      <div className="flex flex-wrap gap-1 font-mono text-[11px] pt-1">
                        {series.list.map((m) => (
                          <span
                            key={m}
                            className={`px-1.5 py-0.5 rounded-sm ${
                              m === calculation.lcm
                                ? 'bg-emerald-600 text-white font-bold ring-2 ring-emerald-400'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {m}
                          </span>
                        ))}
                        <span className="text-slate-400">...</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-500 italic">
                  The first number appearing in all lists simultaneously is <strong className="text-emerald-700">{calculation.lcm}</strong>.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

