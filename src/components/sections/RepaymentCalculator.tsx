import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingDown, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const durations = [
  { months: 3, label: "3 months" },
  { months: 6, label: "6 months" },
  { months: 9, label: "9 months" },
  { months: 12, label: "12 months" },
];

export const RepaymentCalculator = () => {
  const [amount, setAmount] = useState(500000);
  const [durationIndex, setDurationIndex] = useState(1);

  const selectedDuration = durations[durationIndex];
  const interestRate = 0.05; // 5% flat rate for simplicity

  const calculations = useMemo(() => {
    const totalInterest = amount * interestRate * (selectedDuration.months / 12);
    const totalAmount = amount + totalInterest;
    const monthlyPayment = totalAmount / selectedDuration.months;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
    };
  }, [amount, selectedDuration.months]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section className="section-padding bg-hero-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container-tight mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-primary-foreground text-sm font-semibold mb-6">
              <Calculator className="w-4 h-4" />
              Repayment Calculator
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              See how manageable your payments can be
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Use our calculator to find a repayment plan that fits your budget.
              No hidden fees, no surprises — just transparent, family-friendly
              financing.
            </p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-primary-foreground font-medium">
                  Low interest rates
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-primary-foreground font-medium">
                  Flexible terms
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right - Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-xl">
              {/* Amount Input */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-foreground mb-3">
                  School Fees Amount
                </label>
                <div className="text-3xl font-bold text-primary mb-4">
                  {formatCurrency(amount)}
                </div>
                <Slider
                  value={[amount]}
                  onValueChange={(value) => setAmount(value[0])}
                  min={100000}
                  max={2000000}
                  step={50000}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>₦100,000</span>
                  <span>₦2,000,000</span>
                </div>
              </div>

              {/* Duration Selection */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Repayment Duration
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {durations.map((duration, index) => (
                    <button
                      key={duration.months}
                      onClick={() => setDurationIndex(index)}
                      className={`py-3 px-2 rounded-xl text-sm font-semibold transition-all ${
                        durationIndex === index
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {duration.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div className="bg-teal-light rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-foreground">
                    Your Monthly Payment
                  </span>
                </div>
                <div className="text-4xl font-bold text-primary mb-1">
                  {formatCurrency(calculations.monthlyPayment)}
                </div>
                <p className="text-sm text-muted-foreground">
                  per month for {selectedDuration.months} months
                </p>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Principal Amount</span>
                  <span className="font-semibold">{formatCurrency(amount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Service Fee</span>
                  <span className="font-semibold">
                    {formatCurrency(calculations.totalInterest)}
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between">
                  <span className="font-semibold">Total Repayment</span>
                  <span className="font-bold text-primary">
                    {formatCurrency(calculations.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Reassurance */}
              <div className="bg-warm-orange-light rounded-xl p-4 mb-6">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">This is manageable.</span> Your
                  monthly payment is designed to fit comfortably within your
                  budget.
                </p>
              </div>

              <Button variant="accent" size="lg" className="w-full">
                Apply Now
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
