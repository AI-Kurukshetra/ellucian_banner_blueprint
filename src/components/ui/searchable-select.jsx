'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SearchableSelect({
  id,
  value,
  options = [],
  onChange,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search options...',
  emptyMessage = 'No matching options found.',
  disabled = false,
  className,
}) {
  const rootRef = useRef(null)
  const searchInputRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const normalizedValue = value == null ? '' : String(value)

  const selectedOption = useMemo(
    () => options.find((option) => String(option.value) === normalizedValue),
    [options, normalizedValue],
  )

  const filteredOptions = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return options

    return options.filter((option) => {
      const label = String(option.label || '').toLowerCase()
      const keywords = String(option.keywords || '').toLowerCase()
      return label.includes(term) || keywords.includes(term)
    })
  }, [options, query])

  useEffect(() => {
    if (!open) return

    const rafId = requestAnimationFrame(() => {
      searchInputRef.current?.focus()
    })

    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  function handleToggle() {
    if (disabled) return
    setOpen((previous) => {
      const nextOpen = !previous
      if (nextOpen) setQuery('')
      return nextOpen
    })
  }

  function handleSelect(nextValue) {
    onChange?.(nextValue)
    setOpen(false)
    setQuery('')
  }

  return (
    <div ref={rootRef} className={cn('searchable-select-root', className)}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="searchable-select-trigger"
        onClick={handleToggle}
      >
        <span className={cn('truncate pr-4', !selectedOption && 'text-slate-400')}>
          {selectedOption?.label || placeholder}
        </span>
        <ChevronDown className={cn('size-4 text-slate-500 transition-transform', open && 'rotate-180')} />
      </button>

      {open ? (
        <div className="searchable-select-panel">
          <div className="searchable-select-search-wrap">
            <Search className="size-4 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              className="searchable-select-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
            />
          </div>

          <div role="listbox" aria-labelledby={id} className="searchable-select-list">
            {filteredOptions.length ? (
              filteredOptions.map((option) => {
                const isSelected = String(option.value) === normalizedValue
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={cn('searchable-select-option', isSelected && 'searchable-select-option-selected')}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleSelect(option.value)}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected ? <Check className="size-4 text-sky-600" /> : null}
                  </button>
                )
              })
            ) : (
              <p className="searchable-select-empty">{emptyMessage}</p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}
