import {
  AppWindow,
  Bell,
  BookOpen,
  Bookmark,
  ChartColumn,
  CircleHelp,
  Coins,
  Component,
  Folder,
  GraduationCap,
  Languages,
  LayoutDashboard,
  LayoutGrid,
  Mail,
  MessageSquareText,
  Mic,
  PenLine,
  MessageCircleQuestion,
  Palette,
  PanelsTopLeft,
  Plug,
  Settings,
  ShieldCheck,
  User,
  type LucideIcon,
} from "lucide-react"

const MENU_ICONS: { match: string[]; icon: LucideIcon }[] = [
  { match: ["dashboard"], icon: LayoutDashboard },
  { match: ["dictionary"], icon: BookOpen },
  { match: ["categor"], icon: LayoutGrid },
  { match: ["sentence"], icon: MessageSquareText },
  { match: ["grammar"], icon: PenLine },
  { match: ["interview"], icon: Mic },
  { match: ["saved"], icon: Bookmark },
  { match: ["progress"], icon: ChartColumn },
  { match: ["learn"], icon: GraduationCap },
  { match: ["quiz"], icon: CircleHelp },
  { match: ["profile"], icon: User },
  { match: ["faq"], icon: MessageCircleQuestion },
  { match: ["apiconfig", "api config", "api setting"], icon: Plug },
  { match: ["currenc"], icon: Coins },
  { match: ["theme"], icon: Palette },
  { match: ["notification"], icon: Bell },
  { match: ["email", "mail"], icon: Mail },
  { match: ["translat"], icon: Languages },
  { match: ["menu", "widget"], icon: PanelsTopLeft },
  { match: ["component"], icon: Component },
  { match: ["setting"], icon: Settings },
  { match: ["application"], icon: AppWindow },
  { match: ["administration", "admin"], icon: ShieldCheck },
]

export function getMenuIcon(path: string | null | undefined, name: string, hasChildren = false): LucideIcon {
  const haystack = `${path ?? ""} ${name}`.toLowerCase()
  const found = MENU_ICONS.find(({ match }) => match.some((word) => haystack.includes(word)))
  return found?.icon ?? (hasChildren ? Folder : LayoutGrid)
}
