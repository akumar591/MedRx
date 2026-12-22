import React, { useState } from 'react'
import CustomSelect from './CustomSelect'
import DatePicker from '../../components/DatePicker/DatePicker'
import './FindCearWorldWide.css'

export type TabKey = 'consultation' | 'video' | 'pharmacy' | 'hospital'

type Tab = {
    key: TabKey
    label: string
    submitLabel: string
    placeholder: string
    icon: React.ReactNode
}

const TABS: Tab[] = [
    {
        key: 'consultation',
        label: 'Consultation',
        submitLabel: 'Find a Doctor',
        placeholder: 'Select Speciality',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
        ),
    },
    {
        key: 'video',
        label: 'Teleconsult',
        submitLabel: 'Start a Teleconsult',
        placeholder: 'Select Speciality',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="6" width="12" height="12" rx="2" />
                <path d="M15 10l6-3v10l-6-3" />
            </svg>
        ),
    },
    {
        key: 'pharmacy',
        label: 'Pharmacy',
        submitLabel: 'Find a Pharmacy',
        placeholder: 'Select Category',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" />
                <path d="M9.5 9.5l5 5" />
            </svg>
        ),
    },
    {
        key: 'hospital',
        label: 'Hospital',
        submitLabel: 'Find a Hospital',
        placeholder: 'Select Department',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 21V4h14v17M3 21h18M12 7v6M9 10h6M10 21v-4h4v4" />
            </svg>
        ),
    },
]

const SPECIALTIES = [
    { value: 'cardiology', label: 'Cardiology' },
    { value: 'orthopedics', label: 'Orthopedics' },
    { value: 'oncology', label: 'Oncology' },
    { value: 'neurology', label: 'Neurology' },
    { value: 'pediatrics', label: 'Pediatrics' },
]

const LOCATIONS = [
    { value: 'delhi-in', label: 'Delhi, India' },
    { value: 'mumbai-in', label: 'Mumbai, India' },
    { value: 'dubai-ae', label: 'Dubai, UAE' },
    { value: 'singapore-sg', label: 'Singapore' },
    { value: 'bangkok-th', label: 'Bangkok, Thailand' },
]

export type FindCareValues = {
    service: string
    specialty: string
    location: string
    date: string
}

type Props = {
    onSearch?: (values: FindCareValues) => void
    activeTabKey: TabKey
    onTabSelect: (tab: TabKey) => void
    onFormUse?: () => void
    onMinimize?: () => void
}

const FindCareWorldwide = ({ onSearch, activeTabKey, onTabSelect, onFormUse, onMinimize }: Props) => {
    const [specialty, setSpecialty] = useState('')
    const [location, setLocation] = useState('')
    const [date, setDate] = useState('')

    const activeTab = TABS.find((tab) => tab.key === activeTabKey) ?? TABS[0]

    const [previousTabKey, setPreviousTabKey] = useState(activeTabKey)
    if (previousTabKey !== activeTabKey) {
        setPreviousTabKey(activeTabKey)
        setSpecialty('')
    }

    const handleField = (setValue: (value: string) => void) => (value: string) => {
        setValue(value)
        onFormUse?.()
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSearch?.({ service: activeTab.key, specialty, location, date })
    }

    return (
        <section className="care-card" aria-labelledby="care-card-title">
            <div className="care-card__header">
                <h2 className="care-card__title" id="care-card-title">
                    Find Care Worldwide
                </h2>

                {onMinimize && (
                    <button
                        type="button"
                        className="care-card__minimize"
                        aria-label="Minimize Find Care Worldwide"
                        title="Minimize"
                        onClick={onMinimize}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* 4-column segmented service selector */}
            <div className="care-tabs" role="tablist" aria-label="Service type">
                {TABS.map((tab) => {
                    const isActive = tab.key === activeTab.key
                    return (
                        <button
                            key={tab.key}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`care-tab${isActive ? ' is-active' : ''}`}
                            onClick={() => onTabSelect(tab.key)}
                        >
                            <span className="care-tab__icon">{tab.icon}</span>
                            <span className="care-tab__label">{tab.label}</span>
                        </button>
                    )
                })}
            </div>

            {/* Form */}
            <form className="care-form" onSubmit={handleSubmit}>
                <div className="care-field-group">
                    <label className="care-field-label" htmlFor="care-category">
                        Category
                    </label>
                    <CustomSelect
                        id="care-category"
                        name="specialty"
                        placeholder={activeTab.placeholder}
                        options={SPECIALTIES}
                        value={specialty}
                        onChange={handleField(setSpecialty)}
                        required
                    />
                </div>

                <div className="care-field-group">
                    <label className="care-field-label" htmlFor="care-location">
                        Location
                    </label>
                    <CustomSelect
                        id="care-location"
                        name="location"
                        placeholder="Choose City or Country"
                        options={LOCATIONS}
                        value={location}
                        onChange={handleField(setLocation)}
                        required
                    />
                </div>

                <div className="care-field-group">
                    <label className="care-field-label" htmlFor="care-date">
                        Date
                    </label>
                    <DatePicker
                        id="care-date"
                        name="date"
                        placeholder="DD/MM/YYYY"
                        value={date}
                        onChange={handleField(setDate)}
                    />
                </div>

                <button type="submit" className="btn btn-primary care-card__submit">
                    {activeTab.submitLabel}
                </button>
            </form>
        </section>
    )
}

export default FindCareWorldwide
