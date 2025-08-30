export interface TranscriptionEnhancerOptions {
  enableMedicalNormalization?: boolean
}

const MEDICAL_NORMALIZATION: Array<[RegExp, string]> = [
  [/\bhi\s*pretension\b/gi, 'hypertension'],
  [/\bhigh\s*pretension\b/gi, 'hypertension'],
  [/\bhyper\s*tension\b/gi, 'hypertension'],
  [/\bdiab(e|a)t(ie|ei|e)s\b/gi, 'diabetes'],
  [/\basth(a|h)ma\b/gi, 'asthma'],
  [/\bpenadol\b/gi, 'paracetamol'],
  [/\bpanadol\b/gi, 'paracetamol'],
  [/\btylenol\b/gi, 'acetaminophen (paracetamol)'],
  [/\bheart\s*attack\b/gi, 'myocardial infarction'],
  [/\bmiocardial\s*infarction\b/gi, 'myocardial infarction'],
  [/\bblood\s*pressure\b/gi, 'blood pressure'],
  [/\bopd\b/gi, 'outpatient department (OPD)'],
]

export function enhanceTranscript(
  input: string,
  options: TranscriptionEnhancerOptions = { enableMedicalNormalization: true }
): string {
  let text = input
    .replace(/\s+\./g, '.')
    .replace(/\s+,/g, ',')
    .replace(/\s+/g, ' ')
    .trim()

  // Basic sentence casing for readability
  if (text.length) {
    text = text[0].toUpperCase() + text.slice(1)
  }

  if (options.enableMedicalNormalization) {
    for (const [pattern, replacement] of MEDICAL_NORMALIZATION) {
      text = text.replace(pattern, replacement)
    }
  }

  return text
}
