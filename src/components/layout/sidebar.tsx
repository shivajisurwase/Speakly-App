"use client"

import { useState } from "react"
import type { Route } from "next"
import { AppLink } from "@/components/common/AppLink"
import { usePathname } from "next/navigation"
import { useTranslation } from "react-i18next"
import { ChevronRight, Circle, Menu, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import { CONFIG_MENUS } from "@/config/config-menus"
import type { ConfigMenuNode } from "@/types/menu"
import { AppLogo } from "@/components/branding/AppLogo"
import { getMenuIcon } from "@/config/menu-icons"

type MenuItem = {
  path: Route | ""
  name: string
  menuID: string
  icon: LucideIcon
  submenu?: MenuItem[]
}

const collectSubmenuIDs = (item: MenuItem): string[] => {
  if (!item.submenu?.length) return []
  return item.submenu.flatMap((sub) => [sub.menuID, ...collectSubmenuIDs(sub)])
}

const buildSiblingGroups = (items: MenuItem[]): Map<string, string[]> => {
  const groups = new Map<string, string[]>()

  const walk = (level: MenuItem[]) => {
    const branchItems = level.filter((i) => i.submenu?.length)
    branchItems.forEach((item) => {
      const siblingIDsWithDescendants = branchItems
        .filter((sibling) => sibling.menuID !== item.menuID)
        .flatMap((sibling) => [sibling.menuID, ...collectSubmenuIDs(sibling)])
      groups.set(item.menuID, siblingIDsWithDescendants)
      walk(item.submenu!)
    })
  }

  walk(items)
  return groups
}

const transformMenuTree = (nodes: ConfigMenuNode[]): MenuItem[] => {
  return nodes.map((node) => {
    const item: MenuItem = {
      path: node.data.configMenuURL,
      name: node.data.configMenuName,
      menuID: node.data.configMenuKey,
      icon: getMenuIcon(node.data.configMenuURL, node.data.configMenuName, node.children.length > 0),
    }

    if (node.children && node.children.length > 0) {
      item.submenu = transformMenuTree(node.children)
    }

    return item
  })
}

const MENU_ITEMS = transformMenuTree(CONFIG_MENUS)
const SIBLING_GROUPS = buildSiblingGroups(MENU_ITEMS)

/** The menus to open so that the current page's entry is visible. */
const findActiveChain = (items: MenuItem[], pathname: string, trail: string[] = []): string[] | null => {
  for (const item of items) {
    if (item.submenu?.length) {
      const found = findActiveChain(item.submenu, pathname, [...trail, item.menuID])
      if (found) return found
    } else if (item.path === pathname || (item.path !== "/" && pathname.startsWith(`${item.path}/`))) {
      return trail
    }
  }
  return null
}

const activeSubmenus = (pathname: string) => new Set(findActiveChain(MENU_ITEMS, pathname))

const SUBMENU_STAGGER = 30

type MenuNodeProps = {
  item: MenuItem
  depth: number
  isCollapsed: boolean
  openSubmenus: Set<string>
  toggleSubmenu: (menuID: string) => void
  isActive: (path: string, exact?: boolean) => boolean
  isBranchActive: (item: MenuItem) => boolean
}

function MenuNode({
  item,
  depth,
  isCollapsed,
  openSubmenus,
  toggleSubmenu,
  isActive,
  isBranchActive,
}: MenuNodeProps) {
  const hasSubmenu = !!item.submenu?.length
  const active = hasSubmenu ? isBranchActive(item) : isActive(item.path)
  const open = openSubmenus.has(item.menuID)
  const Icon = item.icon

  if (isCollapsed) {
    if (depth > 0) return null

    return (
      <AppLink
        aria-current={active ? "page" : undefined}
        href={hasSubmenu ? "#" : (item.path as Route)}
        onClick={(e) => {
          if (hasSubmenu) e.preventDefault()
        }}
        title={item.name}
        className={cn(
          "flex items-center justify-center h-10 w-10 mx-auto rounded-sm text-sm transition-colors duration-150 has-[[data-pending]]:bg-primary/15 has-[[data-pending]]:text-primary",
          active
            ? "bg-primary/15 text-primary"
            : "text-foreground/65 hover:bg-primary/15 hover:text-foreground"
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
      </AppLink>
    )
  }

  if (!hasSubmenu) {
    return (
      <AppLink
        aria-current={active ? "page" : undefined}
        href={item.path as Route}
        className={cn(
          "flex items-center gap-2.5 h-10 rounded-r-sm px-3 text-sm transition-colors duration-150 has-[[data-pending]]:bg-primary/15 has-[[data-pending]]:text-primary",
          depth === 0 && "border-l-[3px]",
          depth === 0 &&
            (active
              ? "border-l-primary bg-primary/10 text-primary font-semibold"
              : "border-l-transparent text-foreground/65 hover:bg-primary/15 hover:text-foreground"),
          depth > 0 &&
            (active
              ? "text-primary font-semibold"
              : "text-foreground/65 hover:bg-primary/15 hover:text-foreground")
        )}
      >
        {depth === 0 ? (
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
        ) : (
          <Circle className="h-1.5 w-1.5 shrink-0 fill-current opacity-60" />
        )}
        <span className="flex-1 truncate">{item.name}</span>
      </AppLink>
    )
  }

  return (
    <Collapsible open={open} onOpenChange={() => toggleSubmenu(item.menuID)}>
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-2.5 h-9 px-3 rounded-none text-sm font-medium transition-colors duration-150",
            depth === 0 && "border-l-[3px] bg-primary/10",
            depth === 0 &&
              (active
                ? "border-l-primary text-primary hover:bg-primary/15 font-semibold"
                : "border-l-transparent text-foreground/65 hover:bg-primary/15 hover:text-foreground"),
            depth > 0 &&
              (active
                ? "text-primary hover:bg-primary/15 font-semibold"
                : "text-foreground/65 hover:bg-primary/15 hover:text-foreground")
          )}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
          <span className="flex-1 text-left truncate">{item.name}</span>
          <ChevronRight
            className={cn(
              "h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-300 ease-out",
              open && "rotate-90"
            )}
          />
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="overflow-hidden data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up motion-reduce:animate-none">
        <div className="mt-1 space-y-1.5 pl-3">
          {item.submenu?.map((sub, i) => (
            <div
              key={sub.menuID}
              className="animate-in fade-in slide-in-from-left-2 fill-mode-backwards duration-300 ease-out motion-reduce:animate-none"
              style={{ animationDelay: `${i * SUBMENU_STAGGER}ms` }}
            >
              <MenuNode
                item={sub}
                depth={depth + 1}
                isCollapsed={isCollapsed}
                openSubmenus={openSubmenus}
                toggleSubmenu={toggleSubmenu}
                isActive={isActive}
                isBranchActive={isBranchActive}
              />
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function Sidebar() {
  "use memo"
  const { t } = useTranslation("Layout")
  const { t: tCommon } = useTranslation("Common")
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const [openSubmenus, setOpenSubmenus] = useState(() => activeSubmenus(pathname))
  const [lastPathname, setLastPathname] = useState(pathname)
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setOpenSubmenus(activeSubmenus(pathname))
  }

  const toggleSubmenu = (menuID: string) => {
    setOpenSubmenus((prev) => {
      const next = new Set(prev)
      const isOpen = next.has(menuID)

      const siblings = SIBLING_GROUPS.get(menuID) ?? []
      siblings.forEach((siblingID) => next.delete(siblingID))

      if (isOpen) {
        next.delete(menuID)
      } else {
        next.add(menuID)
      }
      return next
    })
  }

  const isActive = (path: string, exact = false) =>
    pathname === path || (!exact && pathname.startsWith(`${path}/`))

  const isBranchActive = (item: MenuItem): boolean => {
    if (!item.submenu) return isActive(item.path, true)
    return item.submenu.some((sub) => isBranchActive(sub))
  }

  return (
    <aside
      className={cn(
        "bg-background flex flex-col h-full border-r border-border transition-all duration-300 ease-in-out",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="h-14 px-3 border-b flex items-center justify-between shadow-md relative z-10">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <AppLogo className="size-8 text-label" />
            <h2 className="text-base font-bold tracking-tight text-ink">{tCommon("appName")}</h2>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          className="hover:bg-accent"
          aria-label={t(isCollapsed ? "expandSidebar" : "collapseSidebar")}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 px-3 py-3 space-y-1.5 overflow-y-auto thin-scrollbar">
        {MENU_ITEMS.map((item) => (
          <MenuNode
            key={item.menuID}
            item={item}
            depth={0}
            isCollapsed={isCollapsed}
            openSubmenus={openSubmenus}
            toggleSubmenu={toggleSubmenu}
            isActive={isActive}
            isBranchActive={isBranchActive}
          />
        ))}
      </div>

      {!isCollapsed && (
        <div className="border-t border-border text-ink-secondary flex flex-col items-center py-1 opacity-40">
          <span className="text-[10px]">
            {t("version", { version: process.env.NEXT_PUBLIC_APP_VERSION })}
          </span>

          <p className="text-[10px] text-ink-secondary mt-1">
            {t("copyright")}
          </p>
        </div>
      )}
    </aside>
  )
}
