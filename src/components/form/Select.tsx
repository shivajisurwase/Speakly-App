"use client"

import * as React from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface SearchableSelectProps {
  options: any[];
  placeholder?: string;
  className?: string;
  onChange?: (selected: any) => void;
  defaultValue?: unknown;
  emptyMessage?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  valueKey?: string;
  labelKey?: string;
  name?: string;
  enableFilter?: boolean;
  colorKey?: string;
}

const toStr = (v: unknown): string =>
  v === null || v === undefined ? "" : String(v);

export const Select = React.forwardRef<HTMLButtonElement, SearchableSelectProps>(function Select(
  {
    options,
    placeholder = "Select an option",
    className,
    onChange,
    defaultValue,
    emptyMessage = "No options found",
    searchPlaceholder = "Search...",
    disabled = false,
    valueKey = "value",
    labelKey = "label",
    name,
    enableFilter = false,
    colorKey,
  },
  forwardedRef
) {
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const [open, setOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState<string>(() =>
    toStr(defaultValue ?? formValue ?? "")
  );
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const setTriggerRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef)
        (forwardedRef as React.MutableRefObject<HTMLButtonElement | null>).current = node;
    },
    [forwardedRef]
  );
  const [triggerWidth, setTriggerWidth] = React.useState<number>();

  React.useEffect(() => {
    if (name && formValue !== undefined) {
      const s = toStr(formValue);
      if (s !== selectedValue) setSelectedValue(s);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, formValue]);

  React.useEffect(() => {
    if (name) return;
    const s = toStr(defaultValue ?? "");
    if (s !== selectedValue) setSelectedValue(s);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue]);

  React.useEffect(() => {
    if (open && triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
  }, [open]);

  const getValue = React.useCallback(
    (option: any): string => toStr(valueKey ? option[valueKey] : option.value),
    [valueKey]
  );
  const getLabel = React.useCallback(
    (option: any): string => {
      const label = labelKey ? option[labelKey] : option.label;
      return label?.toString() || "";
    },
    [labelKey]
  );
  const getColor = React.useCallback(
    (option: any): string | undefined => (colorKey ? option[colorKey] : undefined),
    [colorKey]
  );

  const handleSelect = (next: string) => {
    const realNext = next === selectedValue ? "" : next;
    setSelectedValue(realNext);
    setOpen(false);
    const selected =
      realNext === ""
        ? null
        : options.find((opt) => getValue(opt) === realNext) ?? null;
    if (name && setValue && trigger) {
      setValue(name, realNext, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(selected);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedValue("");
    if (name && setValue && trigger) {
      setValue(name, "", { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(null);
  };

  const uniqueOptions = React.useMemo(() => {
    const seen = new Set<string>();
    return options.filter((opt) => {
      const v = getValue(opt);
      if (seen.has(v)) return false;
      seen.add(v);
      return true;
    });
  }, [options, getValue]);

  const selectedOption = uniqueOptions.find(
    (opt) => getValue(opt) === selectedValue
  );
  const selectedLabel = selectedOption ? getLabel(selectedOption) : "";
  const showClear = !!selectedValue && !disabled;

  return (
    <div className="relative w-full">
      {name && (
        <input type="hidden" name={name} value={selectedValue} />
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            ref={setTriggerRef}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-invalid={!!error}
            aria-haspopup="listbox"
            disabled={disabled}
            className={cn(
              "flex h-control-md w-full items-center justify-between whitespace-nowrap rounded-sm border border-input bg-surface-raised px-3 py-2 text-sm shadow-sm ring-offset-background transition-colors",
              "focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary",
              "disabled:cursor-not-allowed disabled:opacity-disabled",
              open && "border-primary shadow-sm",
              error && "border-danger focus:border-danger focus:ring-danger/20",
              className
            )}
          >
            <span
              className={cn(
                "flex-1 truncate text-left inline-flex items-center gap-2",
                !selectedLabel && "text-muted-foreground"
              )}
            >
              {selectedLabel && colorKey && (
                <span
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: getColor(selectedOption) }}
                />
              )}
              {selectedLabel || placeholder}
            </span>
            <div className="flex items-center gap-2 shrink-0 ml-2">
              {showClear && (
                <span
                  role="button"
                  aria-label="Clear"
                  tabIndex={-1}
                  title="Clear"
                  className="h-4 w-4 rounded-xs hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                  onClick={handleClear}
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <X className="h-3 w-3" />
                </span>
              )}
              <ChevronDown
                className={cn(
                  "h-4 w-4 opacity-50 transition-transform",
                  open && "rotate-180"
                )}
              />
            </div>
          </button>
        </PopoverTrigger>

        <PopoverContent
          className="p-0"
          align="start"
          style={triggerWidth ? { width: triggerWidth } : undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
          }}
        >
          <Command
            shouldFilter={enableFilter}
            filter={(value, search) => {
              return value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0;
            }}
          >
            {enableFilter && <CommandInput placeholder={searchPlaceholder} />}
            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              <CommandGroup>
                {uniqueOptions.map((opt) => {
                  const v = getValue(opt);
                  const label = getLabel(opt);
                  const optColor = getColor(opt);
                  return (
                    <CommandItem
                      key={v || label}
                      value={`${label} ${v}`}
                      onSelect={() => handleSelect(v)}
                    >
                      <span className="flex-1 truncate inline-flex items-center gap-2">
                        {colorKey && (
                          <span
                            className="inline-block h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: optColor }}
                          />
                        )}
                        {label}
                      </span>
                      {selectedValue === v && (
                        <Check className="ml-2 h-4 w-4 shrink-0 text-primary" />
                      )}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
});

Select.displayName = "Select";
