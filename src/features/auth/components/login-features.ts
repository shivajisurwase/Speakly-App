import { Building2, ShieldCheck, SlidersHorizontal } from "lucide-react";

/** Their texts are `feature.<key>.label` and `feature.<key>.copy` in the Login namespace. */
export const LOGIN_FEATURES = [
  { key: "clients", icon: Building2 },
  { key: "configuration", icon: SlidersHorizontal },
  { key: "access", icon: ShieldCheck },
] as const;
