/**
 * Black-Scholes-Merton Options Pricing Calculator
 * 
 * Implements the Black-Scholes-Merton formula for European call and put options
 * with continuous dividend yield support.
 * 
 * Formulas:
 * d1 = [ln(S/K) + (r - q + σ²/2)t] / (σ√t)
 * d2 = d1 - σ√t
 * Call = S e^(-qt) N(d1) - K e^(-rt) N(d2)
 * Put = K e^(-rt) N(-d2) - S e^(-qt) N(-d1)
 * 
 * Where:
 * S = Current stock price
 * K = Strike price
 * t = Time to expiration (in years)
 * r = Risk-free interest rate (annualized, as decimal)
 * q = Dividend yield (annualized, as decimal)
 * σ = Volatility (annualized, as decimal)
 * N(x) = Cumulative standard normal distribution function
 */

/**
 * Calculates the cumulative standard normal distribution function N(x)
 * using the Abramowitz and Stegun approximation (1964)
 * 
 * This is a highly accurate approximation with maximum error < 1.5 × 10^-7
 * 
 * @param x - The value to evaluate
 * @returns The cumulative probability from -∞ to x
 */
export function cumulativeNormalDistribution(x: number): number {
  // Constants for the approximation
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  // Save the sign of x
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x) / Math.sqrt(2.0);

  // A&S formula 7.1.26
  const t = 1.0 / (1.0 + p * x);
  const y =
    1.0 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
      t *
      Math.exp(-x * x);

  return 0.5 * (1.0 + sign * y);
}

/**
 * Calculates d1 parameter for Black-Scholes formula
 */
function calculateD1(
  S: number,
  K: number,
  t: number,
  r: number,
  q: number,
  sigma: number
): number {
  if (t <= 0 || sigma <= 0) {
    return 0;
  }

  const numerator =
    Math.log(S / K) + (r - q + (sigma * sigma) / 2) * t;
  const denominator = sigma * Math.sqrt(t);

  return numerator / denominator;
}

/**
 * Calculates d2 parameter for Black-Scholes formula
 */
function calculateD2(d1: number, sigma: number, t: number): number {
  if (t <= 0 || sigma <= 0) {
    return 0;
  }

  return d1 - sigma * Math.sqrt(t);
}

/**
 * Calculates the price of a European call option using Black-Scholes-Merton formula
 * 
 * @param S - Current stock price (must be > 0)
 * @param K - Strike price (must be > 0)
 * @param t - Time to expiration in years (must be > 0)
 * @param r - Risk-free rate as decimal (e.g., 0.05 for 5%)
 * @param q - Dividend yield as decimal (e.g., 0.02 for 2%)
 * @param sigma - Volatility as decimal (e.g., 0.20 for 20%, must be > 0)
 * @returns Call option price
 */
export function calculateCallPrice(
  S: number,
  K: number,
  t: number,
  r: number,
  q: number,
  sigma: number
): number {
  // Input validation
  if (S <= 0 || K <= 0 || t <= 0 || sigma <= 0) {
    return 0;
  }

  const d1 = calculateD1(S, K, t, r, q, sigma);
  const d2 = calculateD2(d1, sigma, t);

  const N_d1 = cumulativeNormalDistribution(d1);
  const N_d2 = cumulativeNormalDistribution(d2);

  const callPrice =
    S * Math.exp(-q * t) * N_d1 - K * Math.exp(-r * t) * N_d2;

  return Math.max(0, callPrice); // Option price cannot be negative
}

/**
 * Calculates the price of a European put option using Black-Scholes-Merton formula
 * 
 * @param S - Current stock price (must be > 0)
 * @param K - Strike price (must be > 0)
 * @param t - Time to expiration in years (must be > 0)
 * @param r - Risk-free rate as decimal (e.g., 0.05 for 5%)
 * @param q - Dividend yield as decimal (e.g., 0.02 for 2%)
 * @param sigma - Volatility as decimal (e.g., 0.20 for 20%, must be > 0)
 * @returns Put option price
 */
export function calculatePutPrice(
  S: number,
  K: number,
  t: number,
  r: number,
  q: number,
  sigma: number
): number {
  // Input validation
  if (S <= 0 || K <= 0 || t <= 0 || sigma <= 0) {
    return 0;
  }

  const d1 = calculateD1(S, K, t, r, q, sigma);
  const d2 = calculateD2(d1, sigma, t);

  const N_neg_d1 = cumulativeNormalDistribution(-d1);
  const N_neg_d2 = cumulativeNormalDistribution(-d2);

  const putPrice =
    K * Math.exp(-r * t) * N_neg_d2 - S * Math.exp(-q * t) * N_neg_d1;

  return Math.max(0, putPrice); // Option price cannot be negative
}

/**
 * Input parameters for Black-Scholes calculation
 */
export interface BlackScholesInputs {
  underlyingPrice: number;
  strikePrice: number;
  timeToExpiration: number;
  riskFreeRate: number; // as percentage (e.g., 5 for 5%)
  dividendYield: number; // as percentage (e.g., 2 for 2%)
  volatility: number; // as percentage (e.g., 20 for 20%)
}

/**
 * Calculates both call and put option prices
 * 
 * @param inputs - Input parameters (rates and volatility as percentages)
 * @returns Object containing call and put prices
 */
export function calculateOptionPrices(inputs: BlackScholesInputs): {
  callPrice: number;
  putPrice: number;
} {
  const { underlyingPrice, strikePrice, timeToExpiration, riskFreeRate, dividendYield, volatility } = inputs;

  // Convert percentages to decimals
  const r = riskFreeRate / 100;
  const q = dividendYield / 100;
  const sigma = volatility / 100;

  const callPrice = calculateCallPrice(
    underlyingPrice,
    strikePrice,
    timeToExpiration,
    r,
    q,
    sigma
  );

  const putPrice = calculatePutPrice(
    underlyingPrice,
    strikePrice,
    timeToExpiration,
    r,
    q,
    sigma
  );

  return { callPrice, putPrice };
}


