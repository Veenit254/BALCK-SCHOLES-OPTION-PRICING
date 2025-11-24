"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import { calculateOptionPrices, type BlackScholesInputs } from "@/lib/black-scholes";
import { Info } from "lucide-react";

export default function Home() {
  // Default values as specified
  const [inputs, setInputs] = useState<BlackScholesInputs>({
    underlyingPrice: 100,
    strikePrice: 100,
    timeToExpiration: 1,
    riskFreeRate: 5,
    dividendYield: 2,
    volatility: 20,
  });

  // Validation states
  const [errors, setErrors] = useState<Partial<Record<keyof BlackScholesInputs, boolean>>>({});

  // Calculate option prices in real-time
  const { callPrice, putPrice } = useMemo(() => {
    return calculateOptionPrices(inputs);
  }, [inputs]);

  // Validate inputs
  const validateInput = (name: keyof BlackScholesInputs, value: number): boolean => {
    let isValid = true;

    switch (name) {
      case "underlyingPrice":
      case "strikePrice":
        isValid = value > 0;
        break;
      case "timeToExpiration":
        isValid = value > 0;
        break;
      case "volatility":
        isValid = value > 0;
        break;
      case "riskFreeRate":
      case "dividendYield":
        // These can be negative (though unusual)
        isValid = !isNaN(value);
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: !isValid,
    }));

    return isValid;
  };

  const handleInputChange = (name: keyof BlackScholesInputs, value: string) => {
    const numValue = parseFloat(value) || 0;
    
    if (validateInput(name, numValue)) {
      setInputs((prev) => ({
        ...prev,
        [name]: numValue,
      }));
    } else {
      // Still update the input even if invalid (for UX)
      setInputs((prev) => ({
        ...prev,
        [name]: numValue,
      }));
    }
  };

  // Format currency with 4 decimal places
  const formatPrice = (price: number): string => {
    return `$${price.toFixed(4)}`;
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <ThemeToggle />
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Black-Scholes Options Pricing Calculator</h1>
          <p className="text-muted-foreground text-lg">
            Calculate European call and put option prices using the Black-Scholes-Merton formula
          </p>
        </div>

        {/* Main Calculator Card */}
        <Card>
          <CardHeader>
            <CardTitle>Option Parameters</CardTitle>
            <CardDescription>
              Enter the option parameters below. Calculations update in real-time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Underlying Price */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="underlyingPrice">Underlying Price (S)</Label>
                  <Tooltip content="Current market price of the underlying asset. Must be greater than 0.">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </Tooltip>
                </div>
                <Input
                  id="underlyingPrice"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={inputs.underlyingPrice}
                  onChange={(e) => handleInputChange("underlyingPrice", e.target.value)}
                  className={errors.underlyingPrice ? "border-destructive" : ""}
                />
              </div>

              {/* Strike Price */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="strikePrice">Strike Price (K)</Label>
                  <Tooltip content="The price at which the option can be exercised. Must be greater than 0.">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </Tooltip>
                </div>
                <Input
                  id="strikePrice"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={inputs.strikePrice}
                  onChange={(e) => handleInputChange("strikePrice", e.target.value)}
                  className={errors.strikePrice ? "border-destructive" : ""}
                />
              </div>

              {/* Time to Expiration */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="timeToExpiration">Time to Expiration (years)</Label>
                  <Tooltip content="Time until option expiration in years. For example, 0.25 for 3 months, 0.5 for 6 months, 1 for 1 year. Must be greater than 0.">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </Tooltip>
                </div>
                <Input
                  id="timeToExpiration"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={inputs.timeToExpiration}
                  onChange={(e) => handleInputChange("timeToExpiration", e.target.value)}
                  className={errors.timeToExpiration ? "border-destructive" : ""}
                />
              </div>

              {/* Risk-Free Rate */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="riskFreeRate">Risk-Free Rate (%)</Label>
                  <Tooltip content="Annual risk-free interest rate as a percentage. For example, enter 5 for 5%. Converted to decimal internally.">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </Tooltip>
                </div>
                <Input
                  id="riskFreeRate"
                  type="number"
                  step="0.01"
                  value={inputs.riskFreeRate}
                  onChange={(e) => handleInputChange("riskFreeRate", e.target.value)}
                  className={errors.riskFreeRate ? "border-destructive" : ""}
                />
              </div>

              {/* Dividend Yield */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="dividendYield">Dividend Yield (%)</Label>
                  <Tooltip content="Annual continuous dividend yield as a percentage. For example, enter 2 for 2%. Converted to decimal internally.">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </Tooltip>
                </div>
                <Input
                  id="dividendYield"
                  type="number"
                  step="0.01"
                  value={inputs.dividendYield}
                  onChange={(e) => handleInputChange("dividendYield", e.target.value)}
                  className={errors.dividendYield ? "border-destructive" : ""}
                />
              </div>

              {/* Volatility */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="volatility">Volatility (%)</Label>
                  <Tooltip content="Annualized volatility as a percentage. For example, enter 20 for 20%. Must be greater than 0. Converted to decimal internally.">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </Tooltip>
                </div>
                <Input
                  id="volatility"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={inputs.volatility}
                  onChange={(e) => handleInputChange("volatility", e.target.value)}
                  className={errors.volatility ? "border-destructive" : ""}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-primary/50">
            <CardHeader>
              <CardTitle className="text-primary">Call Option Price</CardTitle>
              <CardDescription>European call option theoretical price</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary">
                {formatPrice(callPrice)}
              </div>
            </CardContent>
          </Card>

          <Card className="border-secondary/50">
            <CardHeader>
              <CardTitle className="text-secondary-foreground">Put Option Price</CardTitle>
              <CardDescription>European put option theoretical price</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-secondary-foreground">
                {formatPrice(putPrice)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formulas Card */}
        <Card>
          <CardHeader>
            <CardTitle>Black-Scholes-Merton Formulas</CardTitle>
            <CardDescription>
              The mathematical formulas used to calculate option prices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 text-sm font-mono">
              <div className="space-y-2">
                <p className="font-semibold text-base mb-2">Intermediate Calculations:</p>
                <div className="bg-muted p-4 rounded-md space-y-2">
                  <p>
                    <span className="text-muted-foreground">d₁ =</span> [ln(S/K) + (r - q + σ²/2)t] / (σ√t)
                  </p>
                  <p>
                    <span className="text-muted-foreground">d₂ =</span> d₁ - σ√t
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-base mb-2">Option Prices:</p>
                <div className="bg-muted p-4 rounded-md space-y-2">
                  <p>
                    <span className="text-muted-foreground">Call =</span> S e^(-qt) N(d₁) - K e^(-rt) N(d₂)
                  </p>
                  <p>
                    <span className="text-muted-foreground">Put =</span> K e^(-rt) N(-d₂) - S e^(-qt) N(-d₁)
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t">
                <p className="font-semibold text-base mb-2">Where:</p>
                <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                  <li>S = Current stock price</li>
                  <li>K = Strike price</li>
                  <li>t = Time to expiration (years)</li>
                  <li>r = Risk-free interest rate (annualized, as decimal)</li>
                  <li>q = Dividend yield (annualized, as decimal)</li>
                  <li>σ = Volatility (annualized, as decimal)</li>
                  <li>N(x) = Cumulative standard normal distribution function</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

