export interface University {
  value: string
  name: string
  city: string
  initials: string
}

export const UNIVERSITIES: University[] = [
  { value: "asu", name: "Al Sharqiyah University", city: "Ibra", initials: "ASU" },
  { value: "buc", name: "Al-Buraimi University College", city: "Al-Buraymi", initials: "BUC" },
  { value: "azc", name: "Al-Zahra College for Women", city: "Muscat", initials: "AZC" },
  { value: "bayan", name: "Bayan College", city: "Barka", initials: "BC" },
  { value: "cbfs", name: "College of Banking and Financial Studies", city: "Ruwi", initials: "CBFS" },
  { value: "css", name: "College of Shari'a Sciences", city: "Ruwi", initials: "CSS" },
  { value: "du", name: "Dhofar University", city: "Salalah", initials: "DU" },
  { value: "gutech", name: "German University of Technology in Oman", city: "Al Athaiba", initials: "GU" },
  { value: "gcet", name: "Global College of Engineering and Technology", city: "Ruwi", initials: "GCET" },
  { value: "gulf", name: "Gulf College", city: "Muscat", initials: "GC" },
  { value: "majan", name: "Majan University College", city: "Darsait", initials: "MUC" },
  { value: "mazoon", name: "Mazoon College", city: "Seeb", initials: "MC" },
  { value: "mec", name: "Middle East College", city: "Muscat", initials: "MEC" },
  { value: "mcbs", name: "Modern College of Business and Science", city: "Al-Khuwair", initials: "MCBS" },
  { value: "muscat-college", name: "Muscat College", city: "Muscat", initials: "MC" },
  { value: "mu", name: "Muscat University", city: "Muscat", initials: "MU" },
  { value: "nust", name: "National University of Science and Technology", city: "Muscat", initials: "NUST" },
  { value: "ocmt", name: "Oman College of Management and Technology", city: "Barka", initials: "OCMT" },
  { value: "odc", name: "Oman Dental College", city: "Muscat", initials: "ODC" },
  { value: "otc", name: "Oman Tourism College", city: "Seeb", initials: "OTC" },
  { value: "scd", name: "Scientific College of Design", city: "Mutrah", initials: "SCD" },
  { value: "su", name: "Sohar University", city: "Sohar", initials: "SU" },
  { value: "squ", name: "Sultan Qaboos University", city: "Muscat", initials: "SQU" },
  { value: "sur", name: "Sur University College", city: "Sur", initials: "SUC" },
  { value: "unizwa", name: "The University of Nizwa", city: "Nizwa", initials: "UoN" },
  { value: "uob", name: "University of Buraimi", city: "Al-Buraymi", initials: "UoB" },
  { value: "utas", name: "University of Technology and Applied Sciences", city: "Muscat", initials: "UTAS" },
  { value: "waljat", name: "Waljat Colleges of Applied Sciences", city: "Rusayl", initials: "WCAS" },
]

// Current launch is limited to National University of Science and Technology.
// Keep the full UNIVERSITIES catalog so more campuses can be enabled later.
export const ALLOWED_EMAIL_DOMAIN = "nu.edu.om"
export const ACTIVE_UNIVERSITY_VALUES = ["nust"] as const

export const ACTIVE_UNIVERSITIES = UNIVERSITIES.filter((university) =>
  ACTIVE_UNIVERSITY_VALUES.includes(university.value as (typeof ACTIVE_UNIVERSITY_VALUES)[number])
)

export const FEATURED_UNIVERSITIES = ACTIVE_UNIVERSITIES

export function getUniversityName(value: string): string {
  if (value === "other") return "Other University"
  return UNIVERSITIES.find((university) => university.value === value)?.name || value
}

export function getUniversityLabel(university: University): string {
  return `${university.name} — ${university.city}`
}

export const UNIVERSITY_NAMES = UNIVERSITIES.map((university) => university.name)
