export interface Stat {
  value: string;
  suffix?: string;
  label: string;
  color: "blue" | "pink";
}

export interface Programme {
  tag: string;
  title: string;
  description: string;
  chips: string[];
  imageUrl: string;
}

export interface ParrainageOption {
  emoji: string;
  title: string;
  price: number;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface TimelineEvent {
  year: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
}

export interface ImpactAmount {
  amount: string;
  description: string;
}