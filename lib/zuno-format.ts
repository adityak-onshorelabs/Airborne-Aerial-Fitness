/**
 * Pure types for the Zuno booking data. No fetching, no snapshot import — safe
 * to pull into client components without bundling the data layer.
 *
 * Only class types are modelled: the site never shows prices, packages or
 * class timings (they live in the app / WhatsApp).
 */

export type ClassType = {
  id: string;
  name: string;
  ageGroup: string;
  strengthLevel: number;
  descriptionPoints: string[];
  isActive: boolean;
};
