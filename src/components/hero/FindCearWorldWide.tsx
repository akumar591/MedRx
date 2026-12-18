import React, { useState } from 'react'
import CustomSelect from './CustomSelect'
import DatePicker from '../../components/DatePicker/DatePicker'
import './FindCearWorldWide.css'

type Tab = {
    key: string
    label: string
    icon: string
    submitLabel: string
    placeholder: string
}

const TABS: Tab[] = [
    { key: 'consultation', label: 'Consultation', icon: 'bi-person', submitLabel: 'Find a Doctor', placeholder: 'Select Specialty' },
    { key: 'hospital', label: 'Hospital', icon: 'bi-building', submitLabel: 'Find a Hospital', placeholder: 'Select Treatment' },
    { key: 'pharmacy', label: 'Pharmacy', icon: 'bi-clipboard', submitLabel: 'Find a Pharmacy', placeholder: 'Select Category' },
    { key: 'diagnostics', label: 'Diagnostics', icon: 'bi-activity', submitLabel: 'Find a Test', placeholder: 'Select Test Type' },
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
}

const FindCareWorldwide = ({ onSearch }: Props) => {
    const [activeTab, setActiveTab] = useState<Tab>(TABS[0])
    const [specialty, setSpecialty] = useState('')
    const [location, setLocation] = useState('')
    const [date, setDate] = useState('')

    const handleTabClick = (tab: Tab) => {
        setActiveTab(tab)
        setSpecialty('')
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSearch?.({ service: activeTab.key, specialty, location, date })
    }

    return (
        <section className="care-card" aria-labelledby="care-card-title">
            <h2 className="care-card__title" id="care-card-title">
                Find Care Worldwide
            </h2>

            {/* Tabs */}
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
                            onClick={() => handleTabClick(tab)}
                        >
                            <i className={`bi ${tab.icon}`} aria-hidden="true" />
                            <span>{tab.label}</span>
                        </button>
                    )
                })}
            </div>

            {/* Form */}
            <form className="care-form" onSubmit={handleSubmit}>
                <CustomSelect
                    name="specialty"
                    icon="bi-activity"
                    placeholder={activeTab.placeholder}
                    options={SPECIALTIES}
                    value={specialty}
                    onChange={setSpecialty}
                    required
                />

                <CustomSelect
                    name="location"
                    icon="bi-building"
                    placeholder="Choose Location (City / Country)"
                    options={LOCATIONS}
                    value={location}
                    onChange={setLocation}
                    required
                />

                <DatePicker name="date" placeholder="Select Date" value={date} onChange={setDate} />

                <button type="submit" className="btn btn-primary care-card__submit">
                    <i className="bi bi-search" aria-hidden="true" />
                    <span>{activeTab.submitLabel}</span>
                </button>
            </form>
        </section>
    )
}

export default FindCareWorldwide