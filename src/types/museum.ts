export interface TimelineEvent {
  id: string
  year: number
  dateStr?: string
  title: string
  description: string
  significance?: string
  relatedExhibitId?: string
}

export interface ExhibitItem {
  id: string
  title: string
  category: 'clergy' | 'temples' | 'icons' | 'documents'
  era: string
  year: string
  invNumber: string
  fund: string
  preservationStatus: string
  description: string
  provenance: string
  imageUrl: string
  altImageUrl?: string
  aspectRatio?: string
  caption?: string
}

export interface TempleTourStop {
  id: string
  number: number
  name: string
  district: string
  address: string
  foundedYear: string
  consecrationStatus: string
  architecturalStyle: string
  imageUrl: string
  historicalNote: string
  sacredRelics: string[]
  audioGuideTitle: string
  audioDuration: string
  visitingHours: string
  coordinatesNote: string
}

export interface HierarchItem {
  id: string
  name: string
  title: string
  yearsOfService: string
  lifeDates: string
  imageUrl: string
  biography: string
  significance: string
}

export interface LocalSaintItem {
  id: string
  name: string
  rank: string
  feastDay: string
  lifeDates: string
  shortSummary: string
  fullVita: string
  venerationPlace: string
  imageUrl: string
}

export interface SacredShrineItem {
  id: string
  title: string
  type: 'icon' | 'relics' | 'artifact'
  location: string
  feastOrOrigin: string
  description: string
  imageUrl: string
}

export interface MuseumEventItem {
  id: string
  date: string
  tag: string
  title: string
  summary: string
}

export type ConceptType = 'concept-1' | 'concept-2' | 'concept-3' | 'gallery'
export type PhotoFilterMode = 'sepia' | 'bw' | 'natural' | 'vintage'
export type ConceptVariant = 'chronicle' | 'silence' | 'archive'
