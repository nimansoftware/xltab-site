import { coreSections } from './docs-content/core.mjs'
import { powerSections } from './docs-content/power.mjs'
import { referenceSections } from './docs-content/reference.mjs'

export const updatedFor = '1.14.9'
export const sections = [...coreSections, ...powerSections, ...referenceSections]
