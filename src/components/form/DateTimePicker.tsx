"use client"

/* eslint-disable */
import * as React from "react"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CalendarIcon,
  ClockIcon,
  X,
} from "lucide-react"
import { DayButton, DayPicker, getDefaultClassNames } from "react-day-picker"
import { format, parse, isValid } from "date-fns"
import { Button, buttonVariants } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "dropdown",
  buttonVariant = "ghost",
  formatters,
  components,
  fromYear,
  toYear,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
    fromYear?: number
    toYear?: number
}) {
  const defaultClassNames = getDefaultClassNames()

  const currentYear = new Date().getFullYear()
  const defaultFromYear = fromYear ?? currentYear - 50
  const defaultToYear = toYear ?? currentYear + 50

  const { fromYear: _, toYear: __, ...restProps } = props as any

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "bg-background group/calendar p-2 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      fromYear={defaultFromYear}
      toYear={defaultToYear}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-2 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-2", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1 z-20 pointer-events-none",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "h-[--cell-size] w-[--cell-size] select-none p-0 aria-disabled:opacity-disabled hover:bg-accent transition-colors rounded-sm pointer-events-auto relative z-30",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "h-[--cell-size] w-[--cell-size] select-none p-0 aria-disabled:opacity-disabled hover:bg-accent transition-colors rounded-sm pointer-events-auto relative z-30",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-[--cell-size] w-full items-center justify-center px-[--cell-size] relative",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-[--cell-size] w-full items-center justify-center gap-2 text-sm font-medium shadow-3 relative",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "has-focus:border-primary border-input shadow-md hover:border-primary/50 transition-colors rounded-sm relative z-10",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "bg-popover absolute inset-0 opacity-0 cursor-pointer pointer-events-auto z-10",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "select-none font-medium",
          captionLayout === "label"
            ? "text-sm"
            : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-sm pl-2 pr-1 text-sm [&>svg]:size-3.5",
          defaultClassNames.caption_label
        ),
        table: "w-full border-collapse",
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "text-muted-foreground flex-1 select-none rounded-sm text-xs font-semibold uppercase tracking-wider",
          defaultClassNames.weekday
        ),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-[--cell-size] select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-muted-foreground select-none text-[0.8rem]",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-sm [&:last-child[data-selected=true]_button]:rounded-r-sm",
          defaultClassNames.day
        ),
        range_start: cn(
          "bg-accent rounded-l-sm",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("bg-accent rounded-r-sm", defaultClassNames.range_end),
        today: cn(
          "rounded-sm bg-primary/5 text-primary font-semibold ring-2 ring-primary/30 data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground data-[selected=true]:ring-primary",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground/40 aria-selected:text-muted-foreground hover:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon
                className={cn("size-4", className)}
                {...props}
              />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-[--cell-size] items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...restProps}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:font-semibold data-[selected-single=true]:shadow-sm data-[range-middle=true]:bg-primary/10 data-[range-middle=true]:text-primary data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:font-semibold data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:font-semibold group-data-[focused=true]/day:border-primary group-data-[focused=true]/day:ring-primary/20 flex aspect-square h-auto w-full min-w-[--cell-size] flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-sm data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-sm group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-2 hover:bg-accent hover:text-accent-foreground transition-colors [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export type PickerMode = "date" | "time" | "datetime" | "month" | "range"

export const FORMATS = {
  "MM/dd/yyyy": "MM/dd/yyyy",
  "dd/MM/yyyy": "dd/MM/yyyy",
  "yyyy-MM-dd": "yyyy-MM-dd",
  "MMM dd, yyyy": "MMM dd, yyyy",
  "MMMM dd, yyyy": "MMMM dd, yyyy",
  "dd MMM yyyy": "dd MMM yyyy",
  "dd MMMM yyyy": "dd MMMM yyyy",

  "HH:mm": "HH:mm",
  "HH:mm:ss": "HH:mm:ss",
  "hh:mm aa": "hh:mm aa",
  "hh:mm:ss aa": "hh:mm:ss aa",

  "MM/dd/yyyy HH:mm": "MM/dd/yyyy HH:mm",
  "dd/MM/yyyy HH:mm": "dd/MM/yyyy HH:mm",

  "MM/yyyy": "MM/yyyy",
  "MMM yyyy": "MMM yyyy",
  "MMMM yyyy": "MMMM yyyy",
  "yyyy-MM": "yyyy-MM",
} as const

interface BasePickerProps {
  disabled?: boolean
  placeholder?: string
  className?: string
  format?: keyof typeof FORMATS
  fromDate?: Date
  toDate?: Date
  fromYear?: number
  toYear?: number

  showClear?: boolean

  autoSetToMonthEnd?: boolean

  onAutoSetTo?: (date?: Date) => void
}

interface DatePickerProps extends BasePickerProps {
  mode: "date"
  value?: Date
  onChange?: (date: Date | undefined) => void
}

interface TimePickerProps extends BasePickerProps {
  mode: "time"
  value?: Date
  onChange?: (date: Date | undefined) => void
}

interface DateTimePickerProps extends BasePickerProps {
  mode: "datetime"
  value?: Date
  onChange?: (date: Date | undefined) => void
}

interface MonthPickerProps extends BasePickerProps {
  mode: "month"
  value?: Date
  onChange?: (date: Date | undefined) => void
}

interface RangePickerProps extends BasePickerProps {
  mode: "range"
  value?: { from?: Date; to?: Date }
  onChange?: (range: { from?: Date; to?: Date } | undefined) => void
}

export type UniversalDateTimePickerProps =
  | DatePickerProps
  | TimePickerProps
  | DateTimePickerProps
  | MonthPickerProps
  | RangePickerProps

const DEFAULT_FORMATS: Record<PickerMode, keyof typeof FORMATS> = {
  date: 'dd/MM/yyyy',
  time: 'HH:mm',
  datetime: 'dd/MM/yyyy HH:mm',
  month: 'MMM yyyy',
  range: 'MM/dd/yyyy',
};

const DEFAULT_PLACEHOLDERS: Record<PickerMode, string> = {
  date: "Select date",
  time: "Select time",
  datetime: "Select date and time",
  month: "Select month",
  range: "Select date range"
}

interface TimePickerInternalProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  format: keyof typeof FORMATS
  className?: string
}

function TimePickerInternal({ value, onChange, format: timeFormat, className }: TimePickerInternalProps) {
  const hasSeconds = timeFormat.includes(":ss")

  const [hours, setHours] = React.useState(value?.getHours() ?? 0)
  const [minutes, setMinutes] = React.useState(value?.getMinutes() ?? 0)
  const [seconds, setSeconds] = React.useState(value?.getSeconds() ?? 0)

  React.useEffect(() => {
    if (value) {
      setHours(value.getHours())
      setMinutes(value.getMinutes())
      setSeconds(value.getSeconds())
    }
  }, [value])

  const buildDate = (h: number, m: number, s: number): Date => {
    const newDate = value ? new Date(value) : new Date()
    newDate.setHours(h, m, s, 0)
    return newDate
  }

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <div className="flex flex-col items-center space-y-1">
        <Label className="text-xs">Hours</Label>
        <Select
          value={hours.toString()}
          onValueChange={(v) => {
            const h = parseInt(v)
            setHours(h)
            onChange?.(buildDate(h, minutes, seconds))
          }}
        >
          <SelectTrigger className="w-16">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="z-dropdown max-h-40 overflow-y-auto">
            {Array.from({ length: 24 }, (_, i) => (
              <SelectItem key={i} value={i.toString()}>
                {i.toString().padStart(2, "0")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col items-center space-y-1">
        <Label className="text-xs">Minutes</Label>
        <Select
          value={minutes.toString()}
          onValueChange={(v) => {
            const m = parseInt(v)
            setMinutes(m)
            onChange?.(buildDate(hours, m, seconds))
          }}
        >
          <SelectTrigger className="w-16">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="z-dropdown max-h-40 overflow-y-auto">
            {Array.from({ length: 60 }, (_, i) => (
              <SelectItem key={i} value={i.toString()}>
                {i.toString().padStart(2, "0")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasSeconds && (
        <div className="flex flex-col items-center space-y-1">
          <Label className="text-xs">Seconds</Label>
          <Select
            value={seconds.toString()}
            onValueChange={(v) => {
              const s = parseInt(v)
              setSeconds(s)
              onChange?.(buildDate(hours, minutes, s))
            }}
          >
            <SelectTrigger className="w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="z-dropdown max-h-40 overflow-y-auto">
              {Array.from({ length: 60 }, (_, i) => (
                <SelectItem key={i} value={i.toString()}>
                  {i.toString().padStart(2, "0")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  )
}

interface MonthPickerInternalProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  fromYear?: number
  toYear?: number
  onClose?: () => void
}

function MonthPickerInternal({
  value,
  onChange,
  fromYear = new Date().getFullYear() - 10,
  toYear = new Date().getFullYear() + 10,
  onClose
}: MonthPickerInternalProps) {
  const [selectedYear, setSelectedYear] = React.useState(value?.getFullYear() ?? new Date().getFullYear())
  const [selectedMonth, setSelectedMonth] = React.useState(value?.getMonth() ?? new Date().getMonth())

  const handleMonthSelect = (month: number) => {
    setSelectedMonth(month)
    const newDate = new Date(selectedYear, month, 1)
    onChange?.(newDate)
    onClose?.()
  }

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSelectedYear(selectedYear - 1)}
          disabled={selectedYear <= fromYear}
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </Button>
        <div className="font-semibold">{selectedYear}</div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSelectedYear(selectedYear + 1)}
          disabled={selectedYear >= toYear}
        >
          <ChevronRightIcon className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {months.map((month, index) => (
          <Button
            key={month}
            variant={selectedMonth === index ? "default" : "outline"}
            size="sm"
            onClick={() => handleMonthSelect(index)}
            className="h-9"
          >
            {month}
          </Button>
        ))}
      </div>
    </div>
  )
}

export function UniversalDateTimePicker(props: UniversalDateTimePickerProps) {
  const { mode, disabled = false, className, format: userFormat, placeholder, fromDate, toDate, fromYear, toYear, showClear = true, autoSetToMonthEnd = false, onAutoSetTo } = props
  const [isOpen, setIsOpen] = React.useState(false)
  const [inputValue, setInputValue] = React.useState('')
  const formatStr = userFormat || DEFAULT_FORMATS[mode]
  const placeholderText = placeholder || DEFAULT_PLACEHOLDERS[mode]

  const singleValue = mode !== 'range' ? (props as DatePickerProps).value : undefined

  React.useEffect(() => {
    if (mode === 'date') {
      setInputValue(singleValue ? format(singleValue, FORMATS[formatStr]) : '')
    }
  }, [singleValue, mode, formatStr])

  const handleDateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value
    setInputValue(raw)
    if (!raw) {
      ;(props as DatePickerProps).onChange?.(undefined)
      return
    }
    try {
      const parsed = parse(raw, FORMATS[formatStr], new Date())
      if (isValid(parsed) && parsed.getFullYear() > 1900) {
        ;(props as DatePickerProps).onChange?.(parsed)
      }
    } catch {}
  }

  const renderTriggerIcon = () => {
    switch (mode) {
      case "time":
        return <ClockIcon className="mr-2 h-4 w-4" />
      default:
        return <CalendarIcon className="mr-2 h-4 w-4" />
    }
  }

  const getDisplayValue = () => {
    switch (mode) {
      case "date":
      case "datetime":
      case "month":
        const singleValue = (props as DatePickerProps | DateTimePickerProps | MonthPickerProps).value
        return singleValue ? format(singleValue, FORMATS[formatStr]) : ""

      case "time":
        const timeValue = (props as TimePickerProps).value
        if (!timeValue) return ""
        return format(timeValue, "HH:mm")

      case "range":
        const rangeValue = (props as RangePickerProps).value
        if (!rangeValue?.from) return ""
        if (!rangeValue.to) return format(rangeValue.from, FORMATS[formatStr])
        return `${format(rangeValue.from, FORMATS[formatStr])} - ${format(rangeValue.to, FORMATS[formatStr])}`

      default:
        return ""
    }
  }

  const handleClear = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    e?.preventDefault()
    switch (mode) {
      case "range":
        ; (props as RangePickerProps).onChange?.(undefined)
        break
      default:
        ; (props as DatePickerProps | TimePickerProps | DateTimePickerProps | MonthPickerProps).onChange?.(undefined)
        break
    }
    setIsOpen(false)
  }

  const renderPopoverContent = () => {
    switch (mode) {
      case "date":
        const dateProps = props as DatePickerProps
        return (
          <Calendar
            mode="single"
            selected={dateProps.value}
            defaultMonth={dateProps.value || new Date()}
            onSelect={(date) => {
              dateProps.onChange?.(date)

              if (autoSetToMonthEnd && date && typeof onAutoSetTo === "function") {
                const end = new Date(date.getFullYear(), date.getMonth() + 1, 0)
                end.setHours(23, 59, 59, 999)
                onAutoSetTo(end)
              }

              setIsOpen(false)
            }}
            fromYear={fromYear}
            toYear={toYear}
            fromDate={fromDate}
            toDate={toDate}
            initialFocus
          />
        )

      case "datetime":
        const dtProps = props as DateTimePickerProps
        return (
          <div>
            <Calendar
              mode="single"
              selected={dtProps.value}
              defaultMonth={dtProps.value || new Date()}
              onSelect={(date) => {
                if (!date) return
                const merged = new Date(date)
                if (dtProps.value) {
                  merged.setHours(dtProps.value.getHours(), dtProps.value.getMinutes(), dtProps.value.getSeconds(), 0)
                } else {
                  merged.setHours(0, 0, 0, 0)
                }
                dtProps.onChange?.(merged)
              }}
              fromYear={fromYear}
              toYear={toYear}
              fromDate={fromDate}
              toDate={toDate}
              initialFocus
            />
            <div className="border-t border-border px-4 py-3 flex items-center gap-2">
              <ClockIcon className="h-4 w-4 text-muted-foreground shrink-0" />
              <TimePickerInternal
                value={dtProps.value}
                onChange={(timeDate) => {
                  if (!timeDate) return
                  const base = dtProps.value ? new Date(dtProps.value) : new Date()
                  base.setHours(timeDate.getHours(), timeDate.getMinutes(), timeDate.getSeconds(), 0)
                  dtProps.onChange?.(base)
                }}
                format="HH:mm"
              />
            </div>
          </div>
        )

      case "time":
        const timeProps = props as TimePickerProps
        return (
          <div className="p-4">
            <TimePickerInternal
              value={timeProps.value}
              onChange={timeProps.onChange}
              format={formatStr}
            />
          </div>
        )

      case "month":
        const monthProps = props as MonthPickerProps
        return (
          <div className="p-4">
            <MonthPickerInternal
              value={monthProps.value}
              onChange={monthProps.onChange}
              fromYear={fromYear}
              toYear={toYear}
              onClose={() => setIsOpen(false)}
            />
          </div>
        )

      case "range":
        const rangeProps = props as RangePickerProps
        const selectedDate = rangeProps.value?.from || new Date()
        const currentYear = new Date().getFullYear()
        const defaultFromYear = fromYear ?? currentYear - 50
        const defaultToYear = toYear ?? currentYear + 50
        return (
          <Calendar
            mode="range"
            selected={
              rangeProps.value
                ? { from: rangeProps.value.from ?? undefined, to: rangeProps.value.to }
                : undefined
            }
            defaultMonth={selectedDate}
            onSelect={rangeProps.onChange}
            numberOfMonths={2}
            fromYear={defaultFromYear}
            toYear={defaultToYear}
            fromDate={fromDate}
            toDate={toDate}
            initialFocus
          />
        )

      default:
        return null
    }
  }

  const displayValue = getDisplayValue()

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverAnchor asChild>
        <div
          className={cn(
            "w-full flex items-center gap-2 rounded-sm border bg-background px-3 py-2 text-sm",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
        >
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={() => setIsOpen((s) => !s)}
            className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
          >
            {renderTriggerIcon()}
          </button>

          {mode === "date" ? (
            <input
              type="text"
              value={inputValue}
              onChange={handleDateInputChange}
              onFocus={() => !disabled && setIsOpen(true)}
              placeholder={placeholderText}
              disabled={disabled}
              className="flex-1 min-w-0 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
            />
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={() => setIsOpen((s) => !s)}
              className={cn("flex-1 text-left truncate", !displayValue && "text-muted-foreground")}
            >
              {displayValue || placeholderText}
            </button>
          )}

          <div className="flex items-center gap-1 shrink-0">
            {showClear && displayValue && (
              <button
                type="button"
                aria-label="Clear date"
                onClick={handleClear}
                onMouseDown={(e) => e.stopPropagation()}
                className="rounded-sm hover:bg-muted/20 transition"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
            <ChevronDownIcon className="h-4 w-4 opacity-70" />
          </div>
        </div>
      </PopoverAnchor>
      <PopoverContent className="w-auto p-0 shadow-lg border-2 overflow-visible z-dropdown" align="start">
        {renderPopoverContent()}
      </PopoverContent>
    </Popover>
  )
}

export { Calendar, CalendarDayButton }
