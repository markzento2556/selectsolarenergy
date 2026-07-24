'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { Calculator, Zap, Clock, TrendingUp, Banknote, Sun, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CALCULATOR_CONFIG } from '@/lib/data';

// ─── Types ───────────────────────────────────────────────────────────────────

type PropertyType = 'residential' | 'commercial' | 'industrial';

interface CalculatorInputs {
  monthlyBill: string;
  monthlyUnits: string;
  propertyType: PropertyType;
}

interface CalculatorResults {
  monthlySavings: number;
  systemSize: number;
  paybackPeriod: number;
  annualSavings: number;
  savings25Year: number;
  totalSystemCost: number;
}

// ─── Animated Counter Component ──────────────────────────────────────────────

function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => {
    if (decimals > 0) {
      return latest.toFixed(decimals);
    }
    return Math.round(latest).toLocaleString('en-PK');
  });

  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.2,
      ease: 'easeOut',
    });
    const unsubscribe = rounded.on('change', (v) => {
      setDisplayValue(v);
    });
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [motionValue, rounded, value]);

  return (
    <span>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

// ─── Result Card Item ────────────────────────────────────────────────────────

function ResultItem({
  icon: Icon,
  label,
  value,
  prefix,
  suffix,
  decimals = 0,
  accent = false,
  delay = 0,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  accent?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className={`flex items-start gap-3 rounded-xl p-4 transition-colors ${
        accent
          ? 'bg-emerald-50 border border-emerald-200'
          : 'bg-slate-50/80 border border-slate-100'
      }`}
    >
      <div
        className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg ${
          accent
            ? 'bg-emerald-100 text-emerald-600'
            : 'bg-amber-50 text-amber-600'
        }`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p
          className={`text-lg font-bold font-heading ${
            accent ? 'text-emerald-600' : 'text-slate-800'
          }`}
        >
          <AnimatedCounter
            value={value}
            prefix={prefix ?? ''}
            suffix={suffix ?? ''}
            decimals={decimals}
          />
        </p>
      </div>
    </motion.div>
  );
}

// ─── Main Calculator Section ─────────────────────────────────────────────────

export default function CalculatorSection() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    monthlyBill: '',
    monthlyUnits: '',
    propertyType: 'residential',
  });

  const [results, setResults] = useState<CalculatorResults | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CalculatorInputs, string>>>({});
  const [showResults, setShowResults] = useState(false);

  const {
    averageRatePerUnit,
    solarCostPerKW,
    averageSunHours,
    systemLossFactor,
  } = CALCULATOR_CONFIG;

  const validate = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof CalculatorInputs, string>> = {};

    const bill = parseFloat(inputs.monthlyBill);
    if (!inputs.monthlyBill || isNaN(bill) || bill <= 0) {
      newErrors.monthlyBill = 'Please enter a valid monthly bill amount';
    } else if (bill < 1000) {
      newErrors.monthlyBill = 'Bill amount seems too low (minimum Rs. 1,000)';
    }

    if (inputs.monthlyUnits) {
      const units = parseFloat(inputs.monthlyUnits);
      if (isNaN(units) || units <= 0) {
        newErrors.monthlyUnits = 'Please enter valid units or leave empty';
      } else if (units < 50) {
        newErrors.monthlyUnits = 'Units seem too low (minimum 50 kWh)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [inputs]);

  const calculateSavings = useCallback(() => {
    if (!validate()) return;

    setIsCalculating(true);
    setShowResults(false);

    // Brief delay for UX feel
    setTimeout(() => {
      const billAmount = parseFloat(inputs.monthlyBill);

      // Calculate monthly units: use user input or derive from bill
      const monthlyUnits = inputs.monthlyUnits
        ? parseFloat(inputs.monthlyUnits)
        : billAmount / averageRatePerUnit;

      // Required system size (kW)
      const dailyConsumption = monthlyUnits / 30;
      const systemSize = dailyConsumption / (averageSunHours * systemLossFactor);

      // Monthly solar generation (kWh)
      const monthlySolarGeneration =
        systemSize * averageSunHours * 30 * systemLossFactor;

      // Monthly savings (PKR)
      const monthlySavings = monthlySolarGeneration * averageRatePerUnit;

      // Total system cost
      const totalSystemCost = systemSize * solarCostPerKW;

      // Payback period (years)
      const annualSavings = monthlySavings * 12;
      const paybackPeriod = totalSystemCost / annualSavings;

      // 25-year savings
      const savings25Year = annualSavings * 25;

      setResults({
        monthlySavings: Math.round(monthlySavings),
        systemSize: Math.round(systemSize * 100) / 100,
        paybackPeriod: Math.round(paybackPeriod * 10) / 10,
        annualSavings: Math.round(annualSavings),
        savings25Year: Math.round(savings25Year),
        totalSystemCost: Math.round(totalSystemCost),
      });

      setIsCalculating(false);
      setShowResults(true);
    }, 800);
  }, [inputs, validate, averageRatePerUnit, averageSunHours, systemLossFactor, solarCostPerKW]);

  const handleInputChange = (field: keyof CalculatorInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field on change
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section
      id="calculator"
      className="relative py-20 md:py-28 bg-[#F8FAFC] overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-50/50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
            <Calculator className="w-3.5 h-3.5" />
            Savings Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">
            Calculate Your{' '}
            <span className="solar-gradient-text">Solar Savings</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See how much you can save with solar energy. Enter your details below
            for an instant estimate.
          </p>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* ─── Left: Inputs ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
                Your Electricity Details
              </h3>
              <p className="text-sm text-slate-500 mb-6">
                Fill in your current electricity information to calculate
                potential savings.
              </p>

              <div className="space-y-5">
                {/* Monthly Electricity Bill */}
                <div className="space-y-2">
                  <Label
                    htmlFor="monthlyBill"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Monthly Electricity Bill (PKR)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 pointer-events-none">
                      Rs.
                    </span>
                    <Input
                      id="monthlyBill"
                      type="number"
                      inputMode="numeric"
                      placeholder="e.g. 15000"
                      value={inputs.monthlyBill}
                      onChange={(e) =>
                        handleInputChange('monthlyBill', e.target.value)
                      }
                      className={`pl-10 h-11 text-base ${
                        errors.monthlyBill
                          ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200/50'
                          : 'border-slate-200 focus-visible:border-amber-400 focus-visible:ring-amber-200/50'
                      }`}
                      aria-invalid={!!errors.monthlyBill}
                      aria-describedby={
                        errors.monthlyBill ? 'bill-error' : undefined
                      }
                      min={1000}
                    />
                  </div>
                  {errors.monthlyBill && (
                    <p
                      id="bill-error"
                      className="flex items-center gap-1.5 text-xs text-red-500 mt-1"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      {errors.monthlyBill}
                    </p>
                  )}
                </div>

                {/* Estimated Monthly Units */}
                <div className="space-y-2">
                  <Label
                    htmlFor="monthlyUnits"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Estimated Monthly Units (kWh)
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      (optional)
                    </span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="monthlyUnits"
                      type="number"
                      inputMode="numeric"
                      placeholder="e.g. 500"
                      value={inputs.monthlyUnits}
                      onChange={(e) =>
                        handleInputChange('monthlyUnits', e.target.value)
                      }
                      className={`pr-14 h-11 text-base ${
                        errors.monthlyUnits
                          ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200/50'
                          : 'border-slate-200 focus-visible:border-amber-400 focus-visible:ring-amber-200/50'
                      }`}
                      aria-invalid={!!errors.monthlyUnits}
                      aria-describedby={
                        errors.monthlyUnits ? 'units-error' : undefined
                      }
                      min={50}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 pointer-events-none">
                      kWh
                    </span>
                  </div>
                  {errors.monthlyUnits ? (
                    <p
                      id="units-error"
                      className="flex items-center gap-1.5 text-xs text-red-500 mt-1"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      {errors.monthlyUnits}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 mt-1">
                      Leave empty to auto-calculate from your bill amount
                    </p>
                  )}
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <Label
                    htmlFor="propertyType"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Property Type
                  </Label>
                  <Select
                    value={inputs.propertyType}
                    onValueChange={(val: string) =>
                      handleInputChange('propertyType', val as PropertyType)
                    }
                  >
                    <SelectTrigger
                      id="propertyType"
                      className="w-full h-11 text-base border-slate-200 focus-visible:border-amber-400 focus-visible:ring-amber-200/50"
                    >
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">
                        <span className="flex items-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
                          Residential
                        </span>
                      </SelectItem>
                      <SelectItem value="commercial">
                        <span className="flex items-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-blue-400" />
                          Commercial
                        </span>
                      </SelectItem>
                      <SelectItem value="industrial">
                        <span className="flex items-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-slate-600" />
                          Industrial
                        </span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Calculate Button */}
                <Button
                  onClick={calculateSavings}
                  disabled={isCalculating}
                  className="w-full h-12 text-base font-semibold bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 rounded-xl mt-2"
                  size="lg"
                >
                  {isCalculating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Calculate Savings
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* ─── Right: Results ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative">
              {/* Glassmorphism Card */}
              <div className="glass rounded-2xl shadow-xl p-6 md:p-8 border border-white/40">
                {!showResults ? (
                  /* ── Empty State ── */
                  <div className="flex flex-col items-center justify-center py-12 md:py-16 text-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center mb-5 shadow-inner">
                      <Sun className="w-10 h-10 text-amber-500" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-slate-800 mb-2">
                      Your Savings Estimate
                    </h3>
                    <p className="text-sm text-slate-500 max-w-xs">
                      Fill in your electricity details and hit Calculate
                      Savings to see your personalized solar savings
                      breakdown.
                    </p>
                  </div>
                ) : (
                  /* ── Results ── */
                  <AnimatePresence mode="wait">
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-emerald-600" />
                        </div>
                        <h3 className="text-xl font-bold font-heading text-slate-900">
                          Your Savings Breakdown
                        </h3>
                      </div>

                      {/* Monthly Savings — Hero Stat */}
                      {results && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1, duration: 0.5 }}
                          className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-5 mb-5 text-white shadow-lg shadow-emerald-500/20"
                        >
                          <p className="text-emerald-100 text-xs font-semibold uppercase tracking-wider mb-1">
                            Potential Monthly Savings
                          </p>
                          <p className="text-3xl md:text-4xl font-bold font-heading">
                            <AnimatedCounter
                              value={results.monthlySavings}
                              prefix="Rs. "
                            />
                          </p>
                          <p className="text-emerald-200 text-xs mt-1">
                            Based on your electricity consumption
                          </p>
                        </motion.div>
                      )}

                      {/* Detailed Results Grid */}
                      {results && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                          <ResultItem
                            icon={Zap}
                            label="System Size"
                            value={results.systemSize}
                            suffix=" kW"
                            decimals={2}
                            delay={0.2}
                          />
                          <ResultItem
                            icon={Clock}
                            label="Payback Period"
                            value={results.paybackPeriod}
                            suffix=" years"
                            decimals={1}
                            delay={0.3}
                          />
                          <ResultItem
                            icon={Banknote}
                            label="Annual Savings"
                            value={results.annualSavings}
                            prefix="Rs. "
                            delay={0.4}
                          />
                          <ResultItem
                            icon={TrendingUp}
                            label="25-Year Savings"
                            value={results.savings25Year}
                            prefix="Rs. "
                            accent
                            delay={0.5}
                          />
                        </div>
                      )}

                      {/* System Cost Summary */}
                      {results && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.6, duration: 0.4 }}
                          className="bg-slate-800/5 border border-slate-200 rounded-xl p-4 mb-5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-600">
                              Estimated System Cost
                            </span>
                            <span className="text-base font-bold font-heading text-slate-800">
                              Rs. {results.totalSystemCost.toLocaleString('en-PK')}
                            </span>
                          </div>
                        </motion.div>
                      )}

                      {/* Disclaimer */}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.4 }}
                        className="text-xs text-slate-400 leading-relaxed"
                      >
                        *Estimates are approximate and based on average
                        conditions. Contact us for a precise assessment.
                      </motion.p>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              {/* Decorative glow behind card */}
              <div
                className="absolute -inset-4 bg-gradient-to-br from-amber-200/20 to-emerald-200/20 rounded-3xl blur-xl -z-10"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
