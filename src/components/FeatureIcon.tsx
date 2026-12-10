import { Gem, Gift, Heart, Star } from "lucide-react";
import type { FeatureIconKey } from "@/data/site";

const ICON_MAP: Record<FeatureIconKey, typeof Gift> = {
  gift: Gift,
  gem: Gem,
  heart: Heart,
  star: Star,
};

interface FeatureIconProps {
  icon: FeatureIconKey;
  className?: string;
  strokeWidth?: number;
}

export function FeatureIcon({
  icon,
  className = "h-7 w-7",
  strokeWidth = 1.4,
}: FeatureIconProps) {
  const Icon = ICON_MAP[icon];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
