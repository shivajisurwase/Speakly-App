"use client"

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchItem {
  id?: number | string;
  [key: string]: any;
}

interface AutoSearchProps {
  data: SearchItem[];
  placeholder?: string;
  searchKeys: string[];
  onSelect: (path: SearchItem) => void;
}

const Autocomplete: React.FC<AutoSearchProps> = ({ data, placeholder = 'Search...', searchKeys, onSelect }) => {
  const [query, setQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    const searchTerm = query.toLowerCase();
    return data.filter((item) =>
      searchKeys.some((key) =>
        String(item[key] ?? '')
          .toLowerCase()
          .includes(searchTerm)
      )
    );
  }, [query, data, searchKeys]);

  useEffect(() => {
    setIsVisible(query.trim().length > 0);
    setHighlightedIndex(-1);
  }, [query]);

  const handleSelect = useCallback(
    (item: SearchItem) => {
      onSelect(item?.path);
      setQuery('');
      setIsVisible(false);
      setHighlightedIndex(-1);
    },
    [onSelect]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isVisible || filteredResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
    } else if (e.key === 'Enter' && highlightedIndex >= 0) {
      e.preventDefault();
      handleSelect(filteredResults[highlightedIndex]);
    }
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-10 rounded-full border focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      {isVisible && (
        <div
          className="absolute top-full left-0 right-0 mt-1 
            bg-popover text-popover-foreground
            border border-border
            rounded-sm shadow-lg z-dropdown 
            max-h-96 overflow-y-auto thin-scrollbar"
        >
          {filteredResults.length > 0 ? (
            <div className="p-2 space-y-1">
              {filteredResults.map((item, index) => (
                <div
                  key={item.id ?? item.menuID ?? index}
                  onClick={() => handleSelect(item)}
                  className={`px-3 py-2 text-sm cursor-pointer rounded-xs 
                    ${
                      highlightedIndex === index
                        ? 'bg-accent text-brand-teal-text'
                        : 'hover:bg-accent hover:text-brand-teal-text'
                    }`}
                >
                  {item[searchKeys[0]]}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-ink-muted">
              <Search className="w-12 h-12 mx-auto mb-3 text-border-strong" />
              <p>No results found for &quot;{query}&quot;</p>
              <p className="text-sm mt-1">Try another keyword</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Autocomplete;
