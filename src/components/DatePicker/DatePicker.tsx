import React, { useEffect, useId, useRef, useState } from 'react'
import './DatePicker.css'

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
]
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

// ---- helpers (all dates are handled as local "YYYY-MM-DD" strings) ----
const pad = (n: number) => String(n).padStart(2, '0')
const toISO = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`
const todayISO = () => {
    const t = new Date()
    return toISO(t.getFullYear(), t.getMonth(), t.getDate())
}
const parseISO = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number)
    return { y, m: m - 1, d }
}
const formatLabel = (iso: string) => {
    const { y, m, d } = parseISO(iso)
    return new Date(y, m, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

type Props = {
    id?: string
    name: string
    value: string // "YYYY-MM-DD" or ""
    onChange: (value: string) => void
    placeholder?: string
    min?: string
}

const DatePicker = ({ id, name, value, onChange, placeholder = 'dd/mm/yyyy', min }: Props) => {
    const minISO = min ?? todayISO()
    const popupId = useId()

    const [open, setOpen] = useState(false)
    const [dropUp, setDropUp] = useState(false)
    const [view, setView] = useState(() => {
        const base = parseISO(value || minISO)
        return { year: base.y, month: base.m }
    })
    const [focusDay, setFocusDay] = useState(1)

    const rootRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const gridRef = useRef<HTMLDivElement>(null)
    const focusPending = useRef(false)

    const openPicker = () => {
        const base = parseISO(value || minISO)
        setView({ year: base.y, month: base.m })
        setFocusDay(base.d)

        const rect = triggerRef.current?.getBoundingClientRect()
        if (rect) {
            const below = window.innerHeight - rect.bottom
            setDropUp(below < 340 && rect.top > below)
        }

        focusPending.current = true
        setOpen(true)
    }

    const closePicker = (returnFocus = false) => {
        setOpen(false)
        if (returnFocus) triggerRef.current?.focus()
    }

    const selectDay = (day: number) => {
        const iso = toISO(view.year, view.month, day)
        if (iso < minISO) return
        onChange(iso)
        closePicker(true)
    }

    const changeMonth = (delta: number, keepKeyboardFocus = false) => {
        const next = new Date(view.year, view.month + delta, 1)
        const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate()
        setView({ year: next.getFullYear(), month: next.getMonth() })
        setFocusDay(Math.min(focusDay, lastDay))
        if (keepKeyboardFocus) focusPending.current = true
    }

    const moveFocus = (deltaDays: number) => {
        const next = new Date(view.year, view.month, focusDay + deltaDays)
        setView({ year: next.getFullYear(), month: next.getMonth() })
        setFocusDay(next.getDate())
        focusPending.current = true
    }

    // move real focus to the highlighted day 
    useEffect(() => {
        if (open && focusPending.current) {
            focusPending.current = false
            gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${focusDay}"]`)?.focus()
        }
    }, [open, view, focusDay])

    const handleGridKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault()
                moveFocus(-1)
                break
            case 'ArrowRight':
                e.preventDefault()
                moveFocus(1)
                break
            case 'ArrowUp':
                e.preventDefault()
                moveFocus(-7)
                break
            case 'ArrowDown':
                e.preventDefault()
                moveFocus(7)
                break
            case 'PageUp':
                e.preventDefault()
                changeMonth(-1, true)
                break
            case 'PageDown':
                e.preventDefault()
                changeMonth(1, true)
                break
        }
    }

    const handleRootKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Escape' && open) {
            e.preventDefault()
            closePicker(true)
        }
    }

    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === 'ArrowDown' && !open) {
            e.preventDefault()
            openPicker()
        }
    }

    // ---- calendar data ----
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
    const startOffset = new Date(view.year, view.month, 1).getDay() // 0 = Sunday
    const today = todayISO()
    const minParts = parseISO(minISO)
    const canGoPrev = view.year * 12 + view.month > minParts.y * 12 + minParts.m

    return (
        <div
            className={`dpicker${open ? ' is-open' : ''}${dropUp ? ' is-up' : ''}`}
            ref={rootRef}
            onKeyDown={handleRootKeyDown}
            onBlur={(e) => {
                // close when focus leaves the whole picker 
                if (open && !rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
            }}
        >
            <button
                id={id}
                type="button"
                ref={triggerRef}
                className={`dpicker__trigger${value ? '' : ' is-placeholder'}`}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={popupId}
                onClick={() => (open ? closePicker() : openPicker())}
                onKeyDown={handleTriggerKeyDown}
            >
                <span className="dpicker__value">{value ? formatLabel(value) : placeholder}</span>
            </button>

            <i className="bi bi-calendar dpicker__icon" aria-hidden="true" />

            <input type="hidden" name={name} value={value} />

            {open && (
                <div
                    className="dpicker__popup"
                    role="dialog"
                    aria-label="Choose a date"
                    id={popupId}
                    onMouseDown={(e) => e.preventDefault()}
                >
                    {/* Header */}
                    <div className="dpicker__header">
                        <button
                            type="button"
                            className="dpicker__nav dpicker__nav--prev"
                            aria-label="Previous month"
                            disabled={!canGoPrev}
                            onClick={() => changeMonth(-1)}
                        >
                            <i className="bi bi-chevron-down" aria-hidden="true" />
                        </button>

                        <div className="dpicker__title" aria-live="polite">
                            {MONTHS[view.month]} {view.year}
                        </div>

                        <button
                            type="button"
                            className="dpicker__nav dpicker__nav--next"
                            aria-label="Next month"
                            onClick={() => changeMonth(1)}
                        >
                            <i className="bi bi-chevron-down" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Weekdays */}
                    <div className="dpicker__weekdays" aria-hidden="true">
                        {WEEKDAYS.map((w) => (
                            <span key={w}>{w}</span>
                        ))}
                    </div>

                    {/* Days */}
                    <div className="dpicker__grid" ref={gridRef} onKeyDown={handleGridKeyDown}>
                        {Array.from({ length: startOffset }).map((_, i) => (
                            <span key={`empty-${i}`} />
                        ))}

                        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                            const iso = toISO(view.year, view.month, day)
                            const isDisabled = iso < minISO
                            const isSelected = iso === value
                            const isToday = iso === today

                            return (
                                <button
                                    key={day}
                                    type="button"
                                    data-day={day}
                                    tabIndex={day === focusDay ? 0 : -1}
                                    aria-label={`${day} ${MONTHS[view.month]} ${view.year}`}
                                    aria-pressed={isSelected}
                                    aria-disabled={isDisabled || undefined}
                                    aria-current={isToday ? 'date' : undefined}
                                    className={
                                        'dpicker__day' +
                                        (isSelected ? ' is-selected' : '') +
                                        (isToday ? ' is-today' : '') +
                                        (isDisabled ? ' is-disabled' : '')
                                    }
                                    onClick={() => selectDay(day)}
                                >
                                    {day}
                                </button>
                            )
                        })}
                    </div>

                    {/* Footer */}
                    <div className="dpicker__footer">
                        <button
                            type="button"
                            className="dpicker__link dpicker__link--muted"
                            onClick={() => {
                                onChange('')
                                closePicker(true)
                            }}
                        >
                            Clear
                        </button>

                        <button
                            type="button"
                            className="dpicker__link"
                            disabled={today < minISO}
                            onClick={() => {
                                onChange(today)
                                closePicker(true)
                            }}
                        >
                            Today
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default DatePicker