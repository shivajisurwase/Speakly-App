import {
  Bath, BookOpen, Braces, Briefcase, Bus, Calendar, ClipboardList, Clock, Cloud, CloudSun, Code, Coffee, Database, FileText, Flag,
  GitBranch, Handshake, Hash, Heart, HeartPulse, House, Laptop, Layers, Lightbulb, Mail, MessageCircle, Mic, Paintbrush, Plane, Plug,
  Repeat, Scale, Server, ShoppingBag, Smile, Sofa, Sparkles, Star, Sun, Target, TrendingUp, UserRound, Users, Utensils, UtensilsCrossed,
  Wallet, type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  'daily-life': Sun, 'common-words': MessageCircle, 'morning-routine': Coffee, 'food-and-drinks': Utensils, shopping: ShoppingBag, travel: Plane,
  transportation: Bus, 'time-and-dates': Calendar, weather: CloudSun, 'health-and-fitness': HeartPulse,
  'family-home': House, 'family-relationships': Users, 'household-items': Sofa, kitchen: UtensilsCrossed, cleaning: Bath, 'home-activities': House,
  'family-conversations': MessageCircle,
  'friends-social': Smile, 'talking-with-friends': Smile, 'making-plans': Calendar, invitations: Mail, greetings: Handshake,
  'feelings-and-emotions': Heart, 'social-media': Hash,
  office: Briefcase, 'office-communication': MessageCircle, meetings: Users, emails: Mail, 'project-discussions': ClipboardList,
  'team-communication': Handshake, management: Layers, leadership: Flag, deadlines: Clock, 'client-communication': UserRound,
  technical: Code, javascript: Braces, react: Code, nextjs: Layers, 'html-css': Paintbrush, frontend: Laptop, backend: Server, api: Plug,
  database: Database, 'software-development': Cloud, 'git-and-deployment': GitBranch,
  interview: Mic, 'hr-interview': UserRound, 'technical-interview': Laptop, 'self-introduction': Mic, experience: Briefcase,
  'project-explanation': FileText, 'strengths-and-weaknesses': Target, salary: Wallet, 'job-change': TrendingUp,
  advanced: Star, 'professional-vocabulary': Briefcase, 'business-english': TrendingUp, 'advanced-verbs': Sparkles, 'phrasal-verbs': Repeat,
  idioms: Lightbulb, synonyms: Layers, antonyms: Scale, 'confused-words': Repeat,
};

export function CategoryIcon({ id }: { id: string }) {
  const Icon = ICONS[id] ?? BookOpen;
  return <Icon aria-hidden />;
}
