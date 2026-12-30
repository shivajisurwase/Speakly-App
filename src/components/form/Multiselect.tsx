"use client"

import * as React from "react";
import { cn } from "@/lib/utils";
import { useFormContext } from "react-hook-form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface OptionType {
  [key: string]: unknown;
}

interface MultiSelectProps {
  options: OptionType[];
  placeholder?: string;
  className?: string;
  onChange?: (selectedOptions: OptionType[]) => void;
  defaultValue?: unknown[];
  emptyMessage?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  valueKey?: string;
  labelKey?: string;
  name?: string;
  maxSelections?: number;
  selectAllLabel?: string;
  showSelectAll?: boolean;
  enableFilter?: boolean;
}

export function MultiSelect({
  options,
  placeholder = "Select options",
  className,
  onChange,
  defaultValue = [],
  emptyMessage = "No options found",
  searchPlaceholder = "Search...",
  disabled = false,
  valueKey = "value",
  labelKey = "label",
  name,
  maxSelections,
  selectAllLabel = "Select All",
  showSelectAll = false,
  enableFilter = false,
}: MultiSelectProps) {
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const [selectedValues, setSelectedValues] = React.useState<unknown[]>(defaultValue || formValue || []);
  const [search, setSearch] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [focusedIndex, setFocusedIndex] = React.useState(-1);
  const [triggerWidth, setTriggerWidth] = React.useState<number>();
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (isOpen && triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
  }, [isOpen]);

  const getValue = (option: OptionType): unknown => {
    return valueKey ? option[valueKey] : option.value;
  };

  const getLabel = React.useCallback((option: OptionType): string => {
    const label = labelKey ? option[labelKey] : option.label;
    return label?.toString() || "";
  }, [labelKey]);

  const filteredOptions = React.useMemo(() => {
    if (!search) return options;
    return options.filter(opt =>
      getLabel(opt).toLowerCase().includes(search.toLowerCase())
    );
  }, [search, options, getLabel]);

  const isSelected = (value: unknown): boolean => {
    return selectedValues.includes(value);
  };

  const handleToggleOption = (value: unknown) => {
    if (disabled) return;

    const newSelectedValues = selectedValues.includes(value)
      ? selectedValues.filter(v => v !== value)
      : maxSelections && selectedValues.length >= maxSelections
        ? selectedValues
        : [...selectedValues, value];

    setSelectedValues(newSelectedValues);
    setFocusedIndex(-1);

    const selectedOptions = newSelectedValues
      .map(val => options.find(opt => getValue(opt) === val))
      .filter(Boolean) as OptionType[];

    if (name && setValue && trigger) {
      setValue(name, newSelectedValues, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }

    if (onChange) {
      onChange(selectedOptions);
    }
  };

  const handleSelectAll = () => {
    if (disabled) return;

    const allValues = filteredOptions.map(opt => getValue(opt));
    const areAllSelected = allValues.every(val => selectedValues.includes(val));

    let newSelectedValues: unknown[];
    if (areAllSelected) {
      newSelectedValues = selectedValues.filter(val => !allValues.includes(val));
    } else {
      const unselectedValues = allValues.filter(val => !selectedValues.includes(val));
      const availableSlots = maxSelections ? maxSelections - selectedValues.length : unselectedValues.length;
      const toAdd = unselectedValues.slice(0, availableSlots);
      newSelectedValues = [...selectedValues, ...toAdd];
    }

    setSelectedValues(newSelectedValues);

    const selectedOptions = newSelectedValues
      .map(val => options.find(opt => getValue(opt) === val))
      .filter(Boolean) as OptionType[];

    if (name && setValue && trigger) {
      setValue(name, newSelectedValues, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }

    if (onChange) {
      onChange(selectedOptions);
    }
  };

  const handleClearAll = () => {
    if (disabled) return;
    setSelectedValues([]);
    if (name && setValue && trigger) {
      setValue(name, [], { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    if (onChange) {
      onChange([]);
    }
  };

  React.useEffect(() => {
    if (name && formValue !== undefined) {
      const formValueArray = Array.isArray(formValue) ? formValue : [];
      const shouldUpdate = formValueArray.length !== selectedValues.length ||
        formValueArray.some((val, index) => val !== selectedValues[index]);
      if (shouldUpdate) {
        setSelectedValues(formValueArray);
      }
    }
  }, [name, formValue, selectedValues]);

  React.useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    } else {
      setSearch("");
      setFocusedIndex(-1);
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!isOpen) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        setIsOpen(true);
        e.preventDefault();
      }
      return;
    }

    const totalItems = (showSelectAll ? 1 : 0) + filteredOptions.length;
    if (e.key === "ArrowDown") {
      setFocusedIndex(prev => prev < totalItems - 1 ? prev + 1 : 0);
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      setFocusedIndex(prev => prev > 0 ? prev - 1 : totalItems - 1);
      e.preventDefault();
    } else if (e.key === "Enter" && focusedIndex >= 0) {
      if (showSelectAll && focusedIndex === 0) {
        handleSelectAll();
      } else {
        const optionIndex = showSelectAll ? focusedIndex - 1 : focusedIndex;
        if (optionIndex >= 0 && optionIndex < filteredOptions.length) {
          handleToggleOption(getValue(filteredOptions[optionIndex]));
        }
      }
      e.preventDefault();
    } else if (e.key === "Escape") {
      setIsOpen(false);
      if (triggerRef.current) triggerRef.current.focus();
      e.preventDefault();
    } else if (e.key === "Tab") {
      setIsOpen(false);
    }
  };

  React.useEffect(() => {
    if (focusedIndex >= 0) {
      const element = document.getElementById(`multi-option-${focusedIndex}`);
      element?.scrollIntoView({ block: "nearest" });
    }
  }, [focusedIndex]);

  const selectedOptions = selectedValues
    .map(val => options.find(opt => getValue(opt) === val))
    .filter(Boolean) as OptionType[];

  const areAllFilteredSelected = filteredOptions.length > 0 &&
    filteredOptions.every(opt => selectedValues.includes(getValue(opt)));

  return (
    <div className="relative w-full">
      {name && (
        <input type="hidden" name={name} value={JSON.stringify(selectedValues)} />
      )}

      <Popover open={isOpen} onOpenChange={(open) => !disabled && setIsOpen(open)}>
      <PopoverTrigger asChild>
      <div
        ref={triggerRef}
        className={cn(
          "flex h-auto w-full items-center justify-between rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors",
          "placeholder:text-muted-foreground",
          "focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary",
          isOpen && "border-primary shadow-sm",
          disabled && "cursor-not-allowed opacity-50",
          error && "border-destructive ring-destructive/20",
          className
        )}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-invalid={!!error}
      >
        <div className="flex-1 flex flex-wrap gap-1">
          {selectedOptions.length > 0 ? (
            selectedOptions.length <= 3 ? (
              selectedOptions.map((option) => (
                <span
                  key={String(getValue(option))}
                  className="inline-flex items-center rounded-sm bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                >
                  {getLabel(option)}
                  <button
                    type="button"
                    className="ml-1 h-3 w-3 rounded-full hover:bg-primary/20"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleOption(getValue(option));
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6 6 18" />
                      <path d="M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))
            ) : (
              <span className="text-sm">{selectedOptions.length} items selected</span>
            )
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {selectedOptions.length > 0 && (
            <button
              type="button"
              className="h-4 w-4 rounded-xs hover:bg-muted"
              onClick={(e) => {
                e.stopPropagation();
                handleClearAll();
              }}
              title="Clear all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          )}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("transition-transform", isOpen ? "rotate-180" : "")}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
      </PopoverTrigger>

      {error && (
        <p className="text-sm font-medium text-destructive mt-1">
          {error.message?.toString()}
        </p>
      )}

      <PopoverContent
        className="p-0"
        align="start"
        style={triggerWidth ? { width: triggerWidth } : undefined}
        onOpenAutoFocus={(e) => {
          if (!enableFilter) e.preventDefault();
        }}
      >
          {enableFilter && (
            <div className="p-2 border-b">
              <input
                ref={searchInputRef}
                type="text"
                placeholder={searchPlaceholder}
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setFocusedIndex(showSelectAll ? 0 : -1);
                }}
                className="flex h-8 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                onKeyDown={handleKeyDown}
              />
            </div>
          )}

          <div className="max-h-60 overflow-auto thin-scrollbar">
            {filteredOptions.length > 0 ? (
              <ul role="listbox">
                {showSelectAll && (
                  <li
                    id="multi-option-0"
                    className={cn(
                      "relative flex w-full cursor-pointer select-none items-center rounded-xs py-1.5 pl-2 pr-8 text-sm outline-none",
                      focusedIndex === 0 && "bg-accent text-accent-foreground",
                      "border-b border-border"
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectAll();
                    }}
                    onMouseEnter={() => setFocusedIndex(0)}
                  >
                    <div className="flex items-center space-x-2 w-full">
                      <div
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-xs border",
                          areAllFilteredSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-surface-raised"
                        )}
                      >
                        {areAllFilteredSelected && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </div>
                      <span className="font-medium">{selectAllLabel}</span>
                    </div>
                  </li>
                )}

                {filteredOptions.map((opt, index) => {
                  const optionIndex = showSelectAll ? index + 1 : index;
                  const value = getValue(opt);
                  const selected = isSelected(value);

                  return (
                    <li
                      key={String(value)}
                      id={`multi-option-${optionIndex}`}
                      className={cn(
                        "relative flex w-full cursor-pointer select-none items-center rounded-xs py-1.5 pl-2 pr-8 text-sm outline-none",
                        focusedIndex === optionIndex && "bg-accent text-accent-foreground",
                        selected && "bg-primary/5"
                      )}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleOption(value);
                      }}
                      onMouseEnter={() => setFocusedIndex(optionIndex)}
                      role="option"
                      aria-selected={selected}
                    >
                      <div className="flex items-center space-x-2 w-full">
                        <div
                          className={cn(
                            "flex h-4 w-4 items-center justify-center rounded-xs border",
                            selected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-input bg-surface-raised"
                          )}
                        >
                          {selected && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          )}
                        </div>
                        <span className={cn(selected && "font-medium")}>
                          {getLabel(opt)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="py-6 text-center text-sm text-muted-foreground">
                {emptyMessage}
              </div>
            )}
          </div>

          {selectedOptions.length > 0 && (
            <div className="p-2 border-t bg-muted/30">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{selectedOptions.length} selected</span>
                {maxSelections && (
                  <span>{selectedOptions.length}/{maxSelections}</span>
                )}
              </div>
            </div>
          )}
      </PopoverContent>
      </Popover>
    </div>
  );
}