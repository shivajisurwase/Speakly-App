"use client"

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import { useTranslation } from "react-i18next"
import { CornerDownLeft, Loader2, Search, SearchX } from "lucide-react"
import { _flattenArrayByKey } from "@/lib/plugins"
import { cn } from "@/lib/utils"
import { CONFIG_MENUS } from "@/config/config-menus"
import type { ConfigMenuNode } from "@/types/menu"

const MENU_LEAVES = _flattenArrayByKey(CONFIG_MENUS, "children")
const SEARCH_DELAY_MS = 300

const noSubscription = () => () => {}
/** Ctrl on the server and in the first render, so both match; corrected right after. */
const useIsMac = () =>
  useSyncExternalStore(noSubscription, () => /Mac|iPhone|iPad/.test(navigator.platform), () => false)

function findMenus(searchTerm: string): ConfigMenuNode[] {
  if (!searchTerm) return []
  const term = searchTerm.toLowerCase()
  return MENU_LEAVES.filter(
    ({ data }) =>
      !!data.configMenuURL &&
      (data.configMenuName.toLowerCase().includes(term) || (data.configMenuGroupName ?? "").toLowerCase().includes(term))
  )
}

function Highlight({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[2px] bg-primary/15 font-semibold text-primary">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}

export function MenuSearch() {
  "use memo"
  const { t } = useTranslation("Layout")
  const router = useRouter()
  const isMac = useIsMac()

  const [query, setQuery] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()

  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const search = (value: string) => {
    setQuery(value)
    setLoading(!!value)
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => {
      setSearchTerm(value.trim())
      setActiveIndex(0)
      setOpen(!!value)
      setLoading(false)
    }, SEARCH_DELAY_MS)
  }

  const results = findMenus(searchTerm)

  useEffect(() => () => clearTimeout(searchTimer.current), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const reset = () => {
    clearTimeout(searchTimer.current)
    setQuery("")
    setSearchTerm("")
    setOpen(false)
    setLoading(false)
  }

  const select = (item: ConfigMenuNode | undefined) => {
    if (!item?.data.configMenuURL) return
    router.push(item.data.configMenuURL)
    reset()
    inputRef.current?.blur()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      reset()
      inputRef.current?.blur()
      return
    }
    if (!open || results.length === 0) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % results.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + results.length) % results.length)
    } else if (e.key === "Enter") {
      e.preventDefault()
      select(results[activeIndex])
    }
  }

  const showPanel = open && !!searchTerm
  const activeId = showPanel && results[activeIndex] ? `${listId}-${activeIndex}` : undefined

  return (
    <div className="relative w-full max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        ref={inputRef}
        type="text"
        value={query}
        placeholder={t("searchPlaceholder")}
        autoComplete="off"
        spellCheck={false}
        role="combobox"
        aria-label={t("searchLabel")}
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        onChange={(e) => search(e.target.value)}
        onFocus={() => searchTerm && setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
        className="h-9 w-full rounded-sm border border-border bg-muted/40 pl-9 pr-16 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground hover:bg-muted/60 focus:border-primary/40 focus:bg-background focus:ring-2 focus:ring-primary/15 dark:!bg-muted/40 dark:focus:!bg-background"
      />
      <span className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" aria-hidden />
        ) : (
          <kbd className="hidden rounded-xs border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted-foreground sm:inline-block">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
        )}
      </span>

      {showPanel && (
        <div className="animate__animated animate__fadeIn animate__faster absolute left-0 right-0 top-full z-dropdown mt-2 overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-lg">
          {results.length > 0 ? (
            <>
              <p className="border-b border-border/60 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {t("searchCount", { total: results.length })}
              </p>
              <ul id={listId} role="listbox" aria-label={t("searchResults")} className="thin-scrollbar max-h-80 overflow-y-auto p-1.5">
                {results.map((item, i) => {
                  const { configMenuKey, configMenuName, configMenuGroupName } = item.data
                  const active = i === activeIndex
                  return (
                    <li
                      key={configMenuKey}
                      id={`${listId}-${i}`}
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(i)}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        select(item)
                      }}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2 text-sm transition-colors",
                        active ? "bg-primary/10 text-foreground" : "text-foreground/85"
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          <Highlight text={configMenuName} query={searchTerm} />
                        </span>
                        {configMenuGroupName && configMenuGroupName !== configMenuName && (
                          <span className="block truncate text-xs text-muted-foreground">{configMenuGroupName}</span>
                        )}
                      </span>
                      {active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />}
                    </li>
                  )
                })}
              </ul>
            </>
          ) : (
            <div className="flex flex-col items-center gap-1.5 px-4 py-8 text-center">
              <SearchX className="h-6 w-6 text-muted-foreground" aria-hidden />
              <p className="text-sm font-medium text-foreground">{t("searchEmptyTitle")}</p>
              <p className="text-xs text-muted-foreground">{t("searchEmptyDescription", { term: searchTerm })}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
