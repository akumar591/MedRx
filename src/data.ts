
export interface Item {
    label: string;
    icon: string;
}

const item = (label: string, icon: string): Item => ({
    label,
    icon,
});

export const navLinks: string[] = [
    "Home",
    "Doctors",
    "Hospitals",
    "Pharmacy",
    "Diagnostics",
    "Medical Tourism",
];

export const trust: Item[] = [
    item("Verified Providers", "bi-shield"),
    item("Secure & Private", "bi-lock"),
    item("Global Network", "bi-globe"),
    item("Patient Support 24/7", "bi-headset"),
];

export const tabs: Item[] = [
    item("Consultation", "bi-person"),
    item("Hospital", "bi-building"),
    item("Pharmacy", "bi-capsule"),
    item("Diagnostics", "bi-activity"),
];

export const services: Item[] = [
    item("Doctor Consultation", "bi-person"),
    item("Hospitals & Treatment", "bi-building"),
    item("Pharmacy Partners", "bi-capsule"),
    item("Diagnostics & Lab Tests", "bi-activity"),
    item("Medical Tourism", "bi-airplane"),
];

export const steps: Item[] = [
    item("Choose a Service", "bi-grid"),
    item("Find a Provider", "bi-search"),
    item("Book or Submit Enquiry", "bi-calendar"),
    item("Receive Care & Support", "bi-check-circle"),
];

export const capabilities: Item[] = [
    item("Doctor Onboarding", "bi-person-plus"),
    item("Hospital Partnerships", "bi-building"),
    item("Pharmacy Integration", "bi-capsule"),
    item("Appointment Booking", "bi-calendar"),
    item("Teleconsultation", "bi-headset"),
    item("Electronic Prescriptions", "bi-file-earmark-text"),
    item("Medical Records (EMR)", "bi-folder"),
    item("International Patient Management", "bi-globe"),
    item("Secure Payment Processing", "bi-credit-card"),
];

export const reasons: Item[] = [
    item("Trusted & Licensed Providers", "bi-shield"),
    item("Wide Healthcare Network", "bi-globe"),
    item("All-in-One Platform", "bi-grid"),
    item("Secure & Compliant", "bi-lock"),
    item("Dedicated Patient Support", "bi-headset"),
];
