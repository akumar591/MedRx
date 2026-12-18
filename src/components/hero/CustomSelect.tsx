import React, { useEffect, useId, useRef, useState } from 'react'
import './CustomSelect.css'

export type SelectOption = {
    value: string
    label: string
}

type Props = {
    name: string
    icon: string
    placeholder: string
    options: SelectOption[]
    value: string
    onChange: (value: string) => void
    required?: boolean
}

const CustomSelect = ({ name, icon, placeholder, options, value, onChange, required }: Props) => {
    const [open, setOpen] = useState(false)
    const [activeIndex, setActiveIndex] = useState(-1)
    const rootRef = useRef<HTMLDivElement>(null)
    const listRef = useRef<HTMLUListElement>(null)
    const listId = useId()

    const selectedIndex = options.findIndex((o) => o.value === value)
    const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined

    const openMenu = () => {
        setOpen(true)
        setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
    }

    const closeMenu = () => setOpen(false)

    const choose = (index: number) => {
        const option = options[index]
        if (!option) return
        onChange(option.value)
        closeMenu()
    }

    // close on outside click
    useEffect(() => {
        if (!open) return
        const handleClick = (e: MouseEvent) => {
            if (rootRef.current && !rootRef.current.contains(e.target as Node)) closeMenu()
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [open])

    // keep the highlighted option visible while using the keyboard
    useEffect(() => {
        if (!open || activeIndex < 0) return
        const item = listRef.current?.children[activeIndex] as HTMLElement | undefined
        item?.scrollIntoView({ block: 'nearest' })
    }, [open, activeIndex])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault()
                if (!open) openMenu()
                else setActiveIndex((i) => Math.min(i + 1, options.length - 1))
                break
            case 'ArrowUp':
                e.preventDefault()
                if (!open) openMenu()
                else setActiveIndex((i) => Math.max(i - 1, 0))
                break
            case 'Home':
                if (open) {
                    e.preventDefault()
                    setActiveIndex(0)
                }
                break
            case 'End':
                if (open) {
                    e.preventDefault()
                    setActiveIndex(options.length - 1)
                }
                break
            case 'Enter':
            case ' ':
                e.preventDefault()
                if (open && activeIndex >= 0) choose(activeIndex)
                else openMenu()
                break
            case 'Escape':
                if (open) {
                    e.preventDefault()
                    closeMenu()
                }
                break
            case 'Tab':
                closeMenu()
                break
        }
    }

    return (
        <div className={`cselect${open ? ' is-open' : ''}`} ref={rootRef}>
            <i className={`bi ${icon} cselect__icon`} aria-hidden="true" />

            <button
                type="button"
                className={`cselect__trigger${selected ? '' : ' is-placeholder'}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
                onClick={() => (open ? closeMenu() : openMenu())}
                onKeyDown={handleKeyDown}
            >
                <span className="cselect__value">{selected ? selected.label : placeholder}</span>
            </button>

            <i className="bi bi-chevron-down cselect__chevron" aria-hidden="true" />

            {/* Invisible input so the browser's "required" check still works on submit */}
            <input
                className="cselect__native"
                name={name}
                value={value}
                required={required}
                tabIndex={-1}
                aria-hidden="true"
                onChange={() => { }}
            />

            {open && (
                <ul className="cselect__menu" role="listbox" id={listId} ref={listRef}>
                    {options.map((option, index) => {
                        const isSelected = option.value === value
                        return (
                            <li
                                key={option.value}
                                id={`${listId}-${index}`}
                                role="option"
                                aria-selected={isSelected}
                                className={
                                    'cselect__option' +
                                    (index === activeIndex ? ' is-active' : '') +
                                    (isSelected ? ' is-selected' : '')
                                }
                                onMouseEnter={() => setActiveIndex(index)}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => choose(index)}
                            >
                                <span>{option.label}</span>
                                {isSelected && <i className="bi bi-check" aria-hidden="true" />}
                            </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )
}

export default CustomSelect