"use client"

import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useWindowSize } from '@/hooks/use-window-size';
import {
  type RowData,
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getExpandedRowModel,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
  type RowSelectionState,
  type ExpandedState,
  flexRender,
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  ArrowUpDown,
  GripVertical,
  LayoutList,
  AlignJustify,
  Search,
  X,
} from 'lucide-react';
import { TableSkeleton } from '@/components/skeleton/skeleton-table';
import { ContextMenuWrapper } from '@/components/ui/context-menu';
import { _isNotEmpty, _isValidString } from '@/lib/plugins';
import { cn } from '@/lib/utils';

import { DenseProvider } from './table-dense-context';

declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Extra classes for this column's <th> (e.g. width / responsive visibility). */
    headerClassName?: string;
    /** Extra classes for this column's <td>. */
    cellClassName?: string;
  }
}


function ActionButton({
  icon,
  label,
  disabled,
  onClick,
  className,
  isDense,
}: {
  icon: React.ReactNode;
  label?: string;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
  isDense?: boolean;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [tooltip, setTooltip] = useState<{ top: number; left: number } | null>(null);

  const showTooltip = () => {
    if (!label || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setTooltip({
      top: rect.top + window.scrollY - 8,
      left: rect.left + window.scrollX + rect.width / 2,
    });
  };

  const hideTooltip = () => setTooltip(null);

  useEffect(() => () => setTooltip(null), []);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && onClick()}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        className={`${isDense ? 'h-6 w-6' : 'h-7 w-7'} flex items-center justify-center rounded-sm border shadow-sm transition-colors
          disabled:opacity-40 disabled:cursor-not-allowed bg-background border-border
          ${className ?? 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}
      >
        <span className={isDense ? '[&>svg]:h-3.5 [&>svg]:w-3.5' : '[&>svg]:h-4 [&>svg]:w-4'}>
          {icon}
        </span>
      </button>
      {tooltip && label && createPortal(
        <span
          style={{ position: 'fixed', top: tooltip.top, left: tooltip.left, transform: 'translate(-50%, -100%)' }}
          className="pointer-events-none z-dropdown rounded-xs px-2 py-0.5 text-[10px] font-medium whitespace-nowrap bg-foreground text-background shadow-md"
        >
          {label}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground" />
        </span>,
        document.body,
      )}
    </>
  );
}


export interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  childrenColumn?: ColumnDef<TData, any>[];
  showSearch?: boolean;
  isLoading?: boolean;
  searchColumn?: string;
  searchPlaceholder?: string;
  showColumnVisibility?: boolean;
  showRowSelection?: boolean;
  showPagination?: boolean;
  initialSorting?: SortingState;
  initialColumnFilters?: ColumnFiltersState;
  initialColumnVisibility?: VisibilityState;
  initialRowSelection?: RowSelectionState;
  className?: string;
  searchClassName?: string;
  useGlobalSearch?: boolean;
  pageSize?: number;
  expandableRows?: boolean;
  toolbarActions?: {
    label?: string;
    icon?: React.ReactNode;
    onClick: (selectedRows: TData[]) => void;
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
  }[];
  rowActions?: {
    label: string | ((row: TData) => string);
    onClick: (row: TData) => void;
    icon?: React.ReactNode | ((row: TData) => React.ReactNode);
    separator?: boolean;
    destructive?: boolean;
    disabled?: boolean | ((row: TData) => boolean);
    color?: string;
    className?: string | ((row: TData) => string);
    hidden?: (row: TData) => boolean;
  }[];
  enableContextMenu?: boolean;
  dense?: boolean;
  /** Extra filter controls rendered next to the search box. */
  toolbarFilters?: React.ReactNode;
  /**
   * Turns on drag-to-reorder with a grip column. Called with the dragged row and the row it was dropped on;
   * the owner moves `from` to `to`'s position. Off while the table is sorted or searched.
   */
  onRowReorder?: (from: TData, to: TData) => void;
  /**
   * Zooms in (from 95%) and fades in when the table appears. On by default; pass false to show it without the
   * animation. Always skipped when the OS asks for reduced motion.
   */
  animate?: boolean;
}

const ZOOM_IN_ANIMATION = 'origin-top animate-in fade-in-0 zoom-in-95 duration-500 ease-out motion-reduce:animate-none';


export function ReactDataTable<TData>({
  data,
  columns,
  childrenColumn = [],
  isLoading = false,
  showSearch = true,
  searchColumn = 'email',
  searchPlaceholder = 'Search...',
  showColumnVisibility = true,
  showRowSelection = true,
  showPagination = true,
  initialSorting = [],
  initialColumnFilters = [],
  initialColumnVisibility = {},
  initialRowSelection = {},
  className = '',
  searchClassName = '',
  useGlobalSearch = true,
  pageSize = 10,
  expandableRows = true,
  toolbarActions = [],
  rowActions = [],
  enableContextMenu = true,
  dense = false,
  toolbarFilters,
  onRowReorder,
  animate = true,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>(initialSorting);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(initialColumnFilters);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(initialColumnVisibility);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(initialRowSelection);
  const [globalFilter, setGlobalFilter] = React.useState('');
  const [expanded, setExpanded] = React.useState<ExpandedState>({});
  const { width, height } = useWindowSize();
  const autoDense = dense || width < 1400 || height < 700;
  const [isDense, setIsDense] = React.useState(autoDense);
  React.useEffect(() => { setIsDense(autoDense); }, [autoDense]);

  // Drag-to-reorder: a row becomes draggable only while its grip is pressed, so text and controls stay usable.
  const [armedRowId, setArmedRowId] = React.useState<string | null>(null);
  const [dragRowId, setDragRowId] = React.useState<string | null>(null);
  const [overRowId, setOverRowId] = React.useState<string | null>(null);
  // The on-screen order only matches the real order when nothing re-orders or hides rows.
  const canReorder = !!onRowReorder && sorting.length === 0 && !globalFilter && columnFilters.length === 0;
  const resetDrag = () => {
    setArmedRowId(null);
    setDragRowId(null);
    setOverRowId(null);
  };

  const tableColumns = React.useMemo(() => {
    let cols = [...columns];

    if (onRowReorder) {
      cols = [{
        id: 'reorder',
        header: '',
        enableSorting: false,
        enableHiding: false,
        meta: { headerClassName: 'w-px !px-1', cellClassName: 'w-px !px-1' },
        cell: ({ row }: any) => (
          <button
            type="button"
            aria-label="Drag to reorder"
            title={canReorder ? 'Drag to reorder' : 'Clear sorting and search to reorder'}
            disabled={!canReorder}
            onMouseDown={() => setArmedRowId(row.id)}
            onMouseUp={() => setArmedRowId(null)}
            className="flex h-7 w-6 items-center justify-center rounded-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground enabled:cursor-grab enabled:active:cursor-grabbing disabled:opacity-30"
          >
            <GripVertical className="h-4 w-4" />
          </button>
        ),
      }, ...cols];
    }

    if (expandableRows && _isNotEmpty(childrenColumn)) {
      cols = [{
        id: 'expand',
        header: '',
        cell: ({ row }: any) => (
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => row.toggleExpanded()}>
            {row.getIsExpanded() ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        ),
        enableSorting: false,
        enableHiding: false,
      }, ...cols];
    }

    if (_isNotEmpty(rowActions)) {
      cols = [...cols, {
        id: 'actions',
        header: 'Actions',
        enableSorting: false,
        meta: { headerClassName: 'w-px', cellClassName: 'w-px' },
        cell: ({ row }: any) => (
          <div className="flex items-center gap-0.5">
            {rowActions.map((action, idx) => {
              if (action.hidden?.(row.original)) return null;
              const label = typeof action.label === 'function' ? action.label(row.original) : action.label;
              const icon = typeof action.icon === 'function' ? action.icon(row.original) : action.icon;
              const extraClass = typeof action.className === 'function' ? action.className(row.original) : action.className;
              const disabled = typeof action.disabled === 'function' ? action.disabled(row.original) : action.disabled;
              return (
                <React.Fragment key={idx}>
                  <ActionButton
                    icon={icon}
                    label={label}
                    disabled={disabled}
                    onClick={() => action.onClick(row.original)}
                    className={extraClass}
                    isDense={isDense}
                  />
                </React.Fragment>
              );
            })}
          </div>
        ),
      }];
    }

    return cols;
  }, [columns, rowActions, expandableRows, childrenColumn, isDense, onRowReorder, canReorder]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    onExpandedChange: setExpanded,
    globalFilterFn: (row, _colId, filterValue) => {
      const search = filterValue?.toString().toLowerCase() || '';
      return row.getAllCells().some((cell) => {
        const v = cell.getValue();
        return v != null && v.toString().toLowerCase().includes(search);
      });
    },
    enableRowSelection: showRowSelection,
    enableMultiRowSelection: true,
    enableSubRowSelection: false,
    enableExpanding: expandableRows,
    initialState: { pagination: { pageSize } },
    state: { sorting, columnFilters, columnVisibility, rowSelection, globalFilter, expanded },
  });

  const searchValue = useGlobalSearch
    ? globalFilter
    : ((table.getColumn(searchColumn)?.getFilterValue() as string) ?? '');

  const applySearch = (value: string) => {
    if (useGlobalSearch) setGlobalFilter(value);
    else table.getColumn(searchColumn)?.setFilterValue(value);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => applySearch(e.target.value);

  const getSelectedRows = (): TData[] =>
    table.getFilteredSelectedRowModel().rows.map((r) => r.original);

  const renderExpandedContent = (row: any) => {
    if (!_isNotEmpty(childrenColumn)) return null;
    return (
      <TableRow>
        <TableCell colSpan={tableColumns.length} className="p-0">
          <div className="bg-card border-t border-border">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {childrenColumn.map((column, index) => {
                  const header = _isValidString(column.header as string)
                    ? (column.header as string)
                    : column.id || `Column ${index + 1}`;
                  const accessorKey = 'accessorKey' in column ? (column.accessorKey as string) : undefined;
                  const value = accessorKey ? (row.original as any)[accessorKey] ?? '' : '';
                  return (
                    <div key={column.id || index} className="flex flex-col space-y-1">
                      <dt className="text-sm font-medium text-muted-foreground uppercase">{header}</dt>
                      <dd className="text-sm text-foreground">
                        {column.cell && typeof column.cell === 'function'
                          ? (column.cell as any)({ row, column, table, getValue: () => value, renderValue: () => value, cell: {} })
                          : value?.toString() || '-'}
                      </dd>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </TableCell>
      </TableRow>
    );
  };

  const generatePageButtons = () => {
    const cur = table.getState().pagination.pageIndex;
    const total = table.getPageCount();
    const start = Math.max(0, cur - 2);
    const end = Math.min(total - 1, cur + 2);
    const buttons = [];
    const btnCls = isDense ? 'h-6 w-6 p-0 text-xs' : 'h-8 w-8 p-0';
    const iconCls = isDense ? 'h-3 w-3' : 'h-4 w-4';

    buttons.push(
      <Button key="first" variant="outline" className={btnCls}
        onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
        <ChevronsLeft className={iconCls} />
      </Button>,
      <Button key="prev" variant="outline" className={btnCls}
        onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
        <ChevronLeft className={iconCls} />
      </Button>,
    );

    for (let i = start; i <= end; i++) {
      buttons.push(
        <Button key={i} variant={i === cur ? 'default' : 'outline'} className={btnCls}
          onClick={() => table.setPageIndex(i)}>
          {i + 1}
        </Button>,
      );
    }

    buttons.push(
      <Button key="next" variant="outline" className={btnCls}
        onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
        <ChevronRight className={iconCls} />
      </Button>,
      <Button key="last" variant="outline" className={btnCls}
        onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
        <ChevronsRight className={iconCls} />
      </Button>,
    );

    return buttons;
  };

  if (isLoading) {
    return <TableSkeleton rows={data.length || 5} columns={tableColumns.length || 6} />;
  }

  const d = isDense;

  return (
    <DenseProvider value={{ isDense, toggle: () => setIsDense((d) => !d) }}>
    <div className={`w-full rounded-sm border shadow-md mt-2 bg-card ${animate ? ZOOM_IN_ANIMATION : ''} ${className}`}>

      {(showSearch || showColumnVisibility || toolbarActions.length > 0 || toolbarFilters) && (
        <div className={`flex flex-wrap items-center justify-between gap-2 ${d ? 'px-2.5 py-1.5' : 'px-2 py-2'}`}>
          <div className={`flex min-w-0 flex-wrap items-center ${d ? 'gap-1' : 'gap-2'}`}>
            {showSearch && (
              <div className={`relative w-full ${d ? 'sm:w-64' : 'sm:w-80'}`}>
                <Search
                  aria-hidden
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground ${d ? 'left-2.5 h-3.5 w-3.5' : 'left-3 h-4 w-4'}`}
                />
                <Input
                  type="search"
                  placeholder={searchPlaceholder}
                  value={searchValue}
                  onChange={handleSearch}
                  onKeyDown={(e) => e.key === 'Escape' && searchValue && applySearch('')}
                  aria-label={searchPlaceholder}
                  className={`rounded-sm border-border/70 bg-surface-sunken/60 shadow-none placeholder:text-muted-foreground/80 focus-visible:bg-background [&::-webkit-search-cancel-button]:hidden ${d ? 'h-7 pl-8 pr-7 py-0 text-xs' : 'h-9 pl-9 pr-8 text-sm'} ${searchClassName}`}
                />
                {searchValue && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => applySearch('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xs p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <X className={d ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
                  </button>
                )}
              </div>
            )}
            {toolbarFilters}
          </div>
          <div className={`flex items-center ${d ? 'space-x-1' : 'space-x-2'}`}>
            {_isNotEmpty(toolbarActions) && (
              <div className={`flex ${d ? 'space-x-1' : 'space-x-2'}`}>
                {toolbarActions.map((action, i) => (
                  <Button
                    key={i}
                    variant={action.variant || 'default'}
                    size={action.size}
                    onClick={() => action.onClick(getSelectedRows())}
                    className={
                      action.icon && !action.label
                        ? `flex items-center justify-center p-0 ${d ? 'w-7 h-7' : 'w-9 h-9'}`
                        : `flex items-center gap-1 ${d ? 'px-2 h-7 text-xs' : 'px-3 text-sm'}`
                    }
                  >
                    {action.icon && <span className="flex-shrink-0">{action.icon}</span>}
                    {action.label && <span className={`font-medium ${d ? 'text-xs' : 'text-sm'}`}>{action.label}</span>}
                  </Button>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => setIsDense((d) => !d)}
              title={isDense ? 'Switch to normal view' : 'Switch to dense view'}
              className={`flex items-center justify-center rounded-sm border transition-colors
                ${isDense ? 'h-7 w-7' : 'h-9 w-9'}
                ${isDense
                  ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90'
                  : 'bg-background border-border text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
            >
              {isDense
                ? <LayoutList className="h-3.5 w-3.5" />
                : <AlignJustify className="h-4 w-4" />
              }
            </button>
            {showColumnVisibility && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className={d ? 'h-7 px-2 text-xs' : 'text-sm'}>
                    Columns <ChevronDown className={`ml-1 ${d ? 'h-3 w-3' : 'h-4 w-4'}`} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {table.getAllColumns().filter((c) => c.getCanHide()).map((col) => {
                    const label = _isValidString(col.columnDef.header as string)
                      ? (col.columnDef.header as string) : col.id;
                    return (
                      <DropdownMenuCheckboxItem
                        key={col.id}
                        className={`capitalize ${d ? 'text-xs' : 'text-sm'}`}
                        checked={col.getIsVisible()}
                        onCheckedChange={(v) => col.toggleVisibility(!!v)}
                      >
                        {label}
                      </DropdownMenuCheckboxItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      )}

      <div className="rounded-sm border" style={{ overflow: 'clip' }}>
        <Table className="w-full">
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn('group whitespace-nowrap', d ? 'h-8 py-0 px-2.5' : 'h-10 px-3', header.column.columnDef.meta?.headerClassName)}
                  >
                    <div
                      className={`flex items-center ${header.column.getCanSort() ? 'cursor-pointer select-none' : ''}`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {header.isPlaceholder ? null : (
                        <span className={`font-semibold uppercase tracking-wider ${d ? 'text-[11px]' : 'text-[13px]'}`}>
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </span>
                      )}
                      {header.column.getCanSort() && (
                        <ArrowUpDown className={`shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${d ? 'ml-0.5 h-2.5 w-2.5' : 'ml-1 h-3 w-3'}`} />
                      )}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row, rowIndex, pageRows) => {
                const dragIndex = dragRowId ? pageRows.findIndex((r) => r.id === dragRowId) : -1;
                const isDropTarget = overRowId === row.id && dragRowId !== null && dragRowId !== row.id;
                const reorderProps: React.HTMLAttributes<HTMLTableRowElement> & { draggable?: boolean } = canReorder
                  ? {
                      draggable: armedRowId === row.id,
                      onDragStart: (e) => {
                        e.dataTransfer.effectAllowed = 'move';
                        setDragRowId(row.id);
                      },
                      onDragOver: (e) => {
                        if (dragRowId === null) return;
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (overRowId !== row.id) setOverRowId(row.id);
                      },
                      onDrop: (e) => {
                        e.preventDefault();
                        const from = pageRows.find((r) => r.id === dragRowId);
                        if (from && from.id !== row.id) onRowReorder?.(from.original, row.original);
                        resetDrag();
                      },
                      onDragEnd: resetDrag,
                    }
                  : {};
                const rowEl = (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? 'selected' : undefined}
                    {...reorderProps}
                    className={cn(
                      row.getIsSelected() && 'bg-muted/50',
                      dragRowId === row.id && 'opacity-40',
                      // Line on the side the row will land: below when moving down, above when moving up.
                      isDropTarget && (dragIndex < rowIndex
                        ? 'shadow-[inset_0_-2px_0_var(--selected)]'
                        : 'shadow-[inset_0_2px_0_var(--selected)]'),
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(d ? 'py-1.5 px-2.5 text-xs' : 'data-table-cell-normal py-1.5 px-3 text-sm', cell.column.columnDef.meta?.cellClassName)}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                );
                return (
                  <React.Fragment key={row.id}>
                    {enableContextMenu && _isNotEmpty(rowActions) ? (
                      <ContextMenuWrapper options={rowActions} currentInstance={row.original}>
                        {rowEl}
                      </ContextMenuWrapper>
                    ) : rowEl}
                    {expandableRows && row.getIsExpanded() && renderExpandedContent(row)}
                  </React.Fragment>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={tableColumns.length} className={`text-center ${d ? 'h-16 text-xs' : 'h-24'}`}>
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {(showRowSelection || showPagination) && (
        <div className={`flex flex-wrap items-center justify-between gap-2 ${d ? 'px-2.5 py-1.5' : 'px-2 py-2'}`}>
          <div className="flex items-center space-x-2">
            {showRowSelection && (
              <div className={`text-muted-foreground ${d ? 'text-xs' : 'text-sm'}`}>
                {table.getFilteredSelectedRowModel().rows.length} of{' '}
                {table.getFilteredRowModel().rows.length} row(s) selected.
              </div>
            )}
          </div>
          {showPagination && (
            <div className={`flex flex-row flex-wrap items-center ${d ? 'gap-2' : 'gap-x-4 gap-y-2'}`}>
              <div className={`flex items-center justify-center font-medium whitespace-nowrap ${d ? 'text-xs' : 'text-sm'}`}>
                Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
              </div>
              <div className="flex items-center space-x-1">
                <p className={`hidden sm:block font-medium whitespace-nowrap ${d ? 'text-xs' : 'text-sm'}`}>Rows per page</p>
                <select
                  value={table.getState().pagination.pageSize}
                  onChange={(e) => table.setPageSize(Number(e.target.value))}
                  className={`rounded-xs border border-input bg-background ${d ? 'h-6 w-14 text-xs px-1' : 'h-8 w-[70px] text-sm px-2'}`}
                >
                  {[10, 20, 30, 40, 50].map((ps) => (
                    <option key={ps} value={ps}>{ps}</option>
                  ))}
                </select>
              </div>
              <div className={`flex items-center ${d ? 'space-x-1' : 'space-x-2'}`}>{generatePageButtons()}</div>
            </div>
          )}
        </div>
      )}
    </div>
    </DenseProvider>
  );
}
