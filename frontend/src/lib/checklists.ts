// Checklist forms built from the Quality department's standard QC checklists (originals in public/docs/checklists).
import type { FormTemplate } from './types'
import { checklistPdfs } from './library'
import { daysFromNow } from './utils'

type Def = Omit<FormTemplate, 'id' | 'version' | 'status' | 'approvalFlowId' | 'updatedAt' | 'referenceUrl'> & { id: string; source: string }

const defs: Def[] = [
 {
  "id": "cl-concrete-pour-card-rcc-pre-pour-checklis",
  "source": "Concrete pour card",
  "name": "Concrete Pour Card & RCC Pre-Pour Checklist",
  "description": "Pre-pour clearance covering MEP embedments, survey, formwork (conventional and Mivan), reinforcement and electrical conduiting, plus cube strength records.",
  "category": "Concrete",
  "formatNo": "CLS/QE/QF-001 R0; CLS/QE/QF-002 R0",
  "fields": [
   {
    "id": "c1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "c2",
    "type": "text",
    "label": "Inspection request no.",
    "required": true
   },
   {
    "id": "c3",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "c4",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "c5",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "c6",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "c7",
    "type": "date",
    "label": "Date of casting",
    "required": true
   },
   {
    "id": "c8",
    "type": "text",
    "label": "Source (RMC / site mix)",
    "required": true
   },
   {
    "id": "c9",
    "type": "text",
    "label": "Grade of concrete",
    "required": true
   },
   {
    "id": "c10",
    "type": "number",
    "label": "Quantity (m3)",
    "required": true
   },
   {
    "id": "c11",
    "type": "section",
    "label": "MEP clearance"
   },
   {
    "id": "c12",
    "type": "passfail",
    "label": "Embedments and openings for electrical",
    "required": true,
    "weight": 1
   },
   {
    "id": "c13",
    "type": "passfail",
    "label": "Embedments and openings for plumbing",
    "required": true,
    "weight": 1
   },
   {
    "id": "c14",
    "type": "passfail",
    "label": "Embedments and openings for HVAC",
    "required": true,
    "weight": 1
   },
   {
    "id": "c15",
    "type": "passfail",
    "label": "Embedments and openings for fire protection",
    "required": true,
    "weight": 1
   },
   {
    "id": "c16",
    "type": "passfail",
    "label": "Any other openings",
    "required": true,
    "weight": 1
   },
   {
    "id": "c17",
    "type": "section",
    "label": "Survey clearance"
   },
   {
    "id": "c18",
    "type": "passfail",
    "label": "Centre line check",
    "required": true,
    "weight": 2
   },
   {
    "id": "c19",
    "type": "passfail",
    "label": "Base line / grid line check",
    "required": true,
    "weight": 2
   },
   {
    "id": "c20",
    "type": "passfail",
    "label": "Dimension / offset check with respect to grid line",
    "required": true,
    "weight": 2
   },
   {
    "id": "c21",
    "type": "section",
    "label": "Formwork clearance"
   },
   {
    "id": "c22",
    "type": "passfail",
    "label": "Check for dimension",
    "required": true,
    "weight": 1
   },
   {
    "id": "c23",
    "type": "passfail",
    "label": "Alignment",
    "required": true,
    "weight": 1
   },
   {
    "id": "c24",
    "type": "passfail",
    "label": "Plumb & level",
    "required": true,
    "weight": 1
   },
   {
    "id": "c25",
    "type": "passfail",
    "label": "Props and bracing",
    "required": true,
    "weight": 1
   },
   {
    "id": "c26",
    "type": "passfail",
    "label": "Release agent / shuttering oil applied",
    "required": true,
    "weight": 1
   },
   {
    "id": "c27",
    "type": "passfail",
    "label": "Expansion joints and construction joints prepared",
    "required": true,
    "weight": 1
   },
   {
    "id": "c28",
    "type": "passfail",
    "label": "Casting height and area of concreting",
    "required": true,
    "weight": 1
   },
   {
    "id": "c29",
    "type": "section",
    "label": "Reinforcement clearance"
   },
   {
    "id": "c30",
    "type": "passfail",
    "label": "Bar bending schedule approved",
    "required": true,
    "weight": 2
   },
   {
    "id": "c31",
    "type": "passfail",
    "label": "Location of service conduits checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "c32",
    "type": "passfail",
    "label": "Extra reinforcement around openings as per specification",
    "required": true,
    "weight": 2
   },
   {
    "id": "c33",
    "type": "passfail",
    "label": "Anchorage and lap length",
    "required": true,
    "weight": 3
   },
   {
    "id": "c34",
    "type": "passfail",
    "label": "Cover blocks in place and of correct size",
    "required": true,
    "weight": 3
   },
   {
    "id": "c35",
    "type": "passfail",
    "label": "Links, stirrups, spacers and chairs",
    "required": true,
    "weight": 2
   },
   {
    "id": "c36",
    "type": "passfail",
    "label": "Rebar clean",
    "required": true,
    "weight": 1
   },
   {
    "id": "c37",
    "type": "passfail",
    "label": "Starter bars for columns",
    "required": true,
    "weight": 2
   },
   {
    "id": "c38",
    "type": "section",
    "label": "Shuttering checks - conventional"
   },
   {
    "id": "c39",
    "type": "passfail",
    "label": "Props in plumb and located exactly at ends of spans",
    "required": true,
    "weight": 1,
    "help": "Tolerance ±10%"
   },
   {
    "id": "c40",
    "type": "passfail",
    "label": "Shuttering, supports and bracing as per approved formwork design",
    "required": true,
    "weight": 1,
    "help": "±5%"
   },
   {
    "id": "c41",
    "type": "passfail",
    "label": "Horizontal walers in full contact with vertical runners (column)",
    "required": true,
    "weight": 1,
    "help": "±5%"
   },
   {
    "id": "c42",
    "type": "passfail",
    "label": "Battens in full contact with spans / channels / I-beams (slab)",
    "required": true,
    "weight": 1,
    "help": "±5%"
   },
   {
    "id": "c43",
    "type": "passfail",
    "label": "Packing to stirrup head / channel / I-beam given if used",
    "required": true,
    "weight": 1,
    "help": "±5%"
   },
   {
    "id": "c44",
    "type": "passfail",
    "label": "Opening of stirrup head not more than 60%",
    "required": true,
    "weight": 1,
    "help": "Zero tolerance"
   },
   {
    "id": "c45",
    "type": "passfail",
    "label": "Prop pins min. 12 mm dia used",
    "required": true,
    "weight": 1,
    "help": "Zero tolerance"
   },
   {
    "id": "c46",
    "type": "passfail",
    "label": "Centre, alignment and orientation of member checked",
    "required": true,
    "weight": 2,
    "help": "±5 / 5 / 5 mm"
   },
   {
    "id": "c47",
    "type": "passfail",
    "label": "Gaps sealed and member cleaned",
    "required": true,
    "weight": 1,
    "help": "Zero tolerance"
   },
   {
    "id": "c48",
    "type": "passfail",
    "label": "Approved shuttering oil / release agent applied",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "c49",
    "type": "passfail",
    "label": "Kandas / cover blocks provided as required",
    "required": true,
    "weight": 2,
    "help": "Zero tolerance"
   },
   {
    "id": "c50",
    "type": "section",
    "label": "Shuttering checks - Mivan: pre-erection"
   },
   {
    "id": "c51",
    "type": "passfail",
    "label": "Slab cleaned and layout marking done",
    "required": true,
    "weight": 1
   },
   {
    "id": "c52",
    "type": "passfail",
    "label": "Reinforcement checked as per drawing",
    "required": true,
    "weight": 2
   },
   {
    "id": "c53",
    "type": "passfail",
    "label": "Electrical boxes and service lines checked, if any",
    "required": true,
    "weight": 1
   },
   {
    "id": "c54",
    "type": "passfail",
    "label": "All formwork coated with approved release agent",
    "required": true,
    "weight": 1
   },
   {
    "id": "c55",
    "type": "section",
    "label": "Shuttering checks - Mivan: post-erection"
   },
   {
    "id": "c56",
    "type": "passfail",
    "label": "Formwork erected as per sequence / numbering",
    "required": true,
    "weight": 1
   },
   {
    "id": "c57",
    "type": "passfail",
    "label": "Wall ties installed correctly with PVC sleeve",
    "required": true,
    "weight": 1
   },
   {
    "id": "c58",
    "type": "passfail",
    "label": "All pins and wedges fixed and tightened",
    "required": true,
    "weight": 1
   },
   {
    "id": "c59",
    "type": "passfail",
    "label": "All shutters checked for plumb, right angle and alignment",
    "required": true,
    "weight": 2,
    "help": "±2 mm"
   },
   {
    "id": "c60",
    "type": "passfail",
    "label": "Gaps between rocker and floor level sealed",
    "required": true,
    "weight": 1,
    "help": "±5 mm"
   },
   {
    "id": "c61",
    "type": "passfail",
    "label": "Plumb and alignment of openings, internal and external walls, and level of beam and slab soffits checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "c62",
    "type": "section",
    "label": "Reinforcement checks"
   },
   {
    "id": "c63",
    "type": "passfail",
    "label": "Reinforcement as per drawing with correct spacing and diameter",
    "required": true,
    "weight": 3
   },
   {
    "id": "c64",
    "type": "passfail",
    "label": "No crowding of bars",
    "required": true,
    "weight": 2
   },
   {
    "id": "c65",
    "type": "passfail",
    "label": "Lap length and hooks bent at 135° as per drawing",
    "required": true,
    "weight": 3
   },
   {
    "id": "c66",
    "type": "passfail",
    "label": "Chairs provided as specified / required",
    "required": true,
    "weight": 2
   },
   {
    "id": "c67",
    "type": "passfail",
    "label": "Cover blocks - size / strength / spacing checked",
    "required": true,
    "weight": 3
   },
   {
    "id": "c68",
    "type": "passfail",
    "label": "Joggling done at 1 in 6 with extra stirrups",
    "required": true,
    "weight": 2
   },
   {
    "id": "c69",
    "type": "passfail",
    "label": "Master ring provided in column to ensure spacing of main bars",
    "required": true,
    "weight": 2
   },
   {
    "id": "c70",
    "type": "section",
    "label": "Electrical conduiting"
   },
   {
    "id": "c71",
    "type": "passfail",
    "label": "Conduiting done as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "c72",
    "type": "passfail",
    "label": "Drop positions not in cover zone",
    "required": true,
    "weight": 1
   },
   {
    "id": "c73",
    "type": "passfail",
    "label": "Spacing between conduits maintained",
    "required": true,
    "weight": 1
   },
   {
    "id": "c74",
    "type": "passfail",
    "label": "Consultant's approval form filled",
    "required": true,
    "weight": 1
   },
   {
    "id": "c75",
    "type": "section",
    "label": "Cube strength details"
   },
   {
    "id": "c76",
    "type": "number",
    "label": "3-day cube strength (N/mm²)"
   },
   {
    "id": "c77",
    "type": "number",
    "label": "7-day cube strength (N/mm²)"
   },
   {
    "id": "c78",
    "type": "number",
    "label": "28-day cube strength (N/mm²)"
   },
   {
    "id": "c79",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "c80",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "c81",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "c82",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "c83",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-rcc-during-pour-checklist",
  "source": "RCC During pour",
  "name": "RCC During-Pour Checklist",
  "description": "Checks batching, placement, compaction, dimensions and RMC acceptance during concreting of RCC members.",
  "category": "Concrete",
  "formatNo": "CLS/QE/QF-003 R1",
  "fields": [
   {
    "id": "r1",
    "type": "text",
    "label": "Inspection request no."
   },
   {
    "id": "r2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "r3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "r4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "r5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "r6",
    "type": "text",
    "label": "Source",
    "required": true
   },
   {
    "id": "r7",
    "type": "date",
    "label": "Date of casting",
    "required": true
   },
   {
    "id": "r8",
    "type": "text",
    "label": "Grade",
    "required": true
   },
   {
    "id": "r9",
    "type": "text",
    "label": "Quantity (cum)"
   },
   {
    "id": "r10",
    "type": "section",
    "label": "A. Mixer point"
   },
   {
    "id": "r11",
    "type": "passfail",
    "label": "Mixer drum and hopper cleaned",
    "required": true,
    "weight": 1
   },
   {
    "id": "r12",
    "type": "passfail",
    "label": "Mix design board displayed near mixer point",
    "required": true,
    "weight": 1
   },
   {
    "id": "r13",
    "type": "passfail",
    "label": "Weigh batching / volume batching adopted",
    "help": "±2%",
    "required": true,
    "weight": 2
   },
   {
    "id": "r14",
    "type": "passfail",
    "label": "Calibrated pharmas / measuring jars available at mixer point",
    "required": true,
    "weight": 1
   },
   {
    "id": "r15",
    "type": "passfail",
    "label": "Chute available at 45°",
    "required": true,
    "weight": 1
   },
   {
    "id": "r16",
    "type": "passfail",
    "label": "Calibrated water dispenser checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "r17",
    "type": "passfail",
    "label": "Vibrators available (min. 2 nos.) with needles; diesel vibrator on standby checked before commencing concreting",
    "required": true,
    "weight": 1
   },
   {
    "id": "r18",
    "type": "section",
    "label": "B. During concreting checks"
   },
   {
    "id": "r19",
    "type": "passfail",
    "label": "W/C ratio maintained as specified",
    "help": "Zero deviation",
    "required": true,
    "weight": 3
   },
   {
    "id": "r20",
    "type": "passfail",
    "label": "Concrete compacted properly",
    "required": true,
    "weight": 3
   },
   {
    "id": "r21",
    "type": "passfail",
    "label": "Dimensions of structural member checked before casting",
    "help": "5 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "r22",
    "type": "passfail",
    "label": "Top level and finishing of RCC member checked",
    "help": "5 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "r23",
    "type": "passfail",
    "label": "Rate of pouring as per shuttering design",
    "required": true,
    "weight": 1
   },
   {
    "id": "r24",
    "type": "passfail",
    "label": "Concrete poured in layers with member dimensions checked at each layer",
    "required": true,
    "weight": 1
   },
   {
    "id": "r25",
    "type": "passfail",
    "label": "Final layer poured as per drawing and compacted",
    "required": true,
    "weight": 1
   },
   {
    "id": "r26",
    "type": "passfail",
    "label": "Member dimensions and cover maintained as per drawing",
    "required": true,
    "weight": 3
   },
   {
    "id": "r27",
    "type": "passfail",
    "label": "Plastic sheet / hessian cloth covered over slab after initial setting",
    "required": true,
    "weight": 1
   },
   {
    "id": "r28",
    "type": "section",
    "label": "C. Pre-RMC concrete checks"
   },
   {
    "id": "r29",
    "type": "passfail",
    "label": "Proper platform / tray available to receive concrete",
    "required": true,
    "weight": 1
   },
   {
    "id": "r30",
    "type": "passfail",
    "label": "Chute availability checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "r31",
    "type": "passfail",
    "label": "Challan, batch sheet and moisture calculation sheet checked for grade, approved mix design and water content",
    "required": true,
    "weight": 2
   },
   {
    "id": "r32",
    "type": "section",
    "label": "D. During RMC concrete checks"
   },
   {
    "id": "r33",
    "type": "passfail",
    "label": "Concrete checked for slump / temperature",
    "help": "Slump ±25 mm; temperature max. 40 °C",
    "required": true,
    "weight": 2
   },
   {
    "id": "r34",
    "type": "number",
    "label": "Slump (mm)",
    "help": "±25 mm of specified",
    "required": true
   },
   {
    "id": "r35",
    "type": "number",
    "label": "Concrete temperature (°C)",
    "help": "Max. 40 °C",
    "required": true
   },
   {
    "id": "r36",
    "type": "passfail",
    "label": "Placement planned to avoid cold joints",
    "required": true,
    "weight": 1
   },
   {
    "id": "r37",
    "type": "passfail",
    "label": "Speed of placing checked to avoid delay",
    "required": true,
    "weight": 1
   },
   {
    "id": "r38",
    "type": "passfail",
    "label": "Adequate chairs provided below concrete pipeline",
    "required": true,
    "weight": 1
   },
   {
    "id": "r39",
    "type": "passfail",
    "label": "Concrete pipeline not resting on any structural member and not damaging the structure",
    "required": true,
    "weight": 1
   },
   {
    "id": "r40",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "r41",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "r42",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "r43",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "r44",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-rcc-post-pour-checklist",
  "source": "Post Pour",
  "name": "RCC Post-Pour Checklist",
  "description": "Post-pour checks for curing, laitance removal, de-shuttering, tie-hole treatment, repairs, member dimensions, cover and plumb.",
  "category": "Concrete",
  "formatNo": "CLS/QE/QF-024 R0",
  "fields": [
   {
    "id": "q1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "q2",
    "type": "text",
    "label": "Inspection request no.",
    "required": true
   },
   {
    "id": "q3",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "q4",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "q5",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "q6",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "q7",
    "type": "date",
    "label": "Date of slab casting",
    "required": true
   },
   {
    "id": "q8",
    "type": "text",
    "label": "Time of slab casting end"
   },
   {
    "id": "q9",
    "type": "text",
    "label": "Source (RMC / site mix)"
   },
   {
    "id": "q10",
    "type": "text",
    "label": "Grade of concrete",
    "required": true
   },
   {
    "id": "q11",
    "type": "number",
    "label": "Quantity (m3)"
   },
   {
    "id": "q12",
    "type": "section",
    "label": "Clearance for reinforcement tying of next slab"
   },
   {
    "id": "q13",
    "type": "passfail",
    "label": "Proper curing of slab with water",
    "required": true,
    "weight": 2,
    "help": "Nil"
   },
   {
    "id": "q14",
    "type": "passfail",
    "label": "Curing compound application started / completed",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q15",
    "type": "passfail",
    "label": "Laitance removal done properly",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q16",
    "type": "passfail",
    "label": "Survey marking done as per drawings",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q17",
    "type": "passfail",
    "label": "Necessary repair work started / completed",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q18",
    "type": "passfail",
    "label": "Reinforcement properly cleaned",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q19",
    "type": "passfail",
    "label": "Slab top level submitted",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q20",
    "type": "passfail",
    "label": "Slab as-built survey done and submitted",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q21",
    "type": "section",
    "label": "De-shuttering checks"
   },
   {
    "id": "q22",
    "type": "passfail",
    "label": "De-shuttering time OK as per method statement",
    "required": true,
    "weight": 2
   },
   {
    "id": "q23",
    "type": "date",
    "label": "De-shuttering date",
    "required": true
   },
   {
    "id": "q24",
    "type": "passfail",
    "label": "Screws from electrical box panels removed before de-shuttering",
    "required": true,
    "weight": 1
   },
   {
    "id": "q25",
    "type": "passfail",
    "label": "Wall ties removed using tie puller",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q26",
    "type": "passfail",
    "label": "All PVC pipes within tie-rod holes removed properly and fully",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q27",
    "type": "passfail",
    "label": "All tie-bolt holes rendered / filled with approved non-shrink mortar (CNS-50(M))",
    "required": true,
    "weight": 2,
    "help": "Nil"
   },
   {
    "id": "q28",
    "type": "passfail",
    "label": "Formwork panels cleaned after de-shuttering",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q29",
    "type": "section",
    "label": "After concreting checks"
   },
   {
    "id": "q30",
    "type": "passfail",
    "label": "Date of de-shuttering and structural member marked in large visible letters",
    "required": true,
    "weight": 1
   },
   {
    "id": "q31",
    "type": "passfail",
    "label": "Double hessian cloth wrapped around structural member and curing done properly",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q32",
    "type": "passfail",
    "label": "Laitance removed / construction joint treatment as per methodology",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q33",
    "type": "passfail",
    "label": "Stripping time checked as per cube strength and norms",
    "required": true,
    "weight": 2,
    "help": "Nil"
   },
   {
    "id": "q34",
    "type": "passfail",
    "label": "All concrete repaired / rendered as per approved method statement",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q35",
    "type": "passfail",
    "label": "Nails, binding wire, concrete flakes, masking tape etc. removed immediately after de-shuttering",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "q36",
    "type": "section",
    "label": "After concreting checks - structure dimensions"
   },
   {
    "id": "q37",
    "type": "passfail",
    "label": "Dimensions of structural member as per drawing",
    "required": true,
    "weight": 3,
    "help": "±5 mm"
   },
   {
    "id": "q38",
    "type": "passfail",
    "label": "Cover as per drawing after de-shuttering",
    "required": true,
    "weight": 3
   },
   {
    "id": "q39",
    "type": "passfail",
    "label": "Corners of structural members proper and not damaged during de-shuttering",
    "required": true,
    "weight": 1
   },
   {
    "id": "q40",
    "type": "passfail",
    "label": "No honeycombing or pin holes observed",
    "required": true,
    "weight": 2
   },
   {
    "id": "q41",
    "type": "passfail",
    "label": "Plumb of column measured and within tolerance",
    "required": true,
    "weight": 2
   },
   {
    "id": "q42",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "q43",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "q44",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "q45",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "q46",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-rcc-pre-pour-concrete-pour-card",
  "source": "RCC Pre pour",
  "name": "RCC Pre-Pour & Concrete Pour Card",
  "description": "Pre-pour clearance for RCC members covering MEP embedments, survey, formwork (conventional and Mivan), reinforcement and conduits, plus cube strength results.",
  "category": "Concrete",
  "formatNo": "CLS/QE/QF-001 R0 / CLS/QE/QF-002 R0",
  "fields": [
   {
    "id": "rc1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "rc2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "rc3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "rc4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "rc5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "rc6",
    "type": "date",
    "label": "Date of Casting",
    "required": true
   },
   {
    "id": "rc7",
    "type": "text",
    "label": "Source (RMC plant / site batching)",
    "required": true
   },
   {
    "id": "rc8",
    "type": "text",
    "label": "Concrete Grade",
    "help": "e.g. M25, M30",
    "required": true
   },
   {
    "id": "rc9",
    "type": "number",
    "label": "Quantity (cum)",
    "required": true
   },
   {
    "id": "rc10",
    "type": "section",
    "label": "MEP Clearance"
   },
   {
    "id": "rc11",
    "type": "passfail",
    "label": "Embedments and openings for electrical",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc12",
    "type": "passfail",
    "label": "Embedments and openings for plumbing",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc13",
    "type": "passfail",
    "label": "Embedments and openings for HVAC",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc14",
    "type": "passfail",
    "label": "Embedments and openings for fire protection",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc15",
    "type": "passfail",
    "label": "Any other openings",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc16",
    "type": "section",
    "label": "Survey Clearance"
   },
   {
    "id": "rc17",
    "type": "passfail",
    "label": "Centre line check",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc18",
    "type": "passfail",
    "label": "Base line / grid line check",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc19",
    "type": "passfail",
    "label": "Dimension / offset check with respect to grid line",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc20",
    "type": "section",
    "label": "Formwork Clearance"
   },
   {
    "id": "rc21",
    "type": "passfail",
    "label": "Dimensions checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc22",
    "type": "passfail",
    "label": "Alignment",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc23",
    "type": "passfail",
    "label": "Plumb & level",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc24",
    "type": "passfail",
    "label": "Props and bracing",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc25",
    "type": "passfail",
    "label": "Release agent / shuttering oil applied",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc26",
    "type": "passfail",
    "label": "Expansion joints and construction joints prepared",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc27",
    "type": "passfail",
    "label": "Casting height and area of concreting",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc28",
    "type": "section",
    "label": "Shuttering Checks - Conventional"
   },
   {
    "id": "rc29",
    "type": "passfail",
    "label": "Props in plumb and located exactly at end of spans",
    "help": "±10%",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc30",
    "type": "passfail",
    "label": "Shuttering, supports and bracings as per approved formwork design",
    "help": "±5%",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc31",
    "type": "passfail",
    "label": "Horizontal walers in full contact with vertical runners (column)",
    "help": "±5%",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc32",
    "type": "passfail",
    "label": "Battens in full contact with spans / channels / I-beam (slab)",
    "help": "±5%",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc33",
    "type": "passfail",
    "label": "Packing to stirrup head / channel / I-beam given if used",
    "help": "±5%",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc34",
    "type": "passfail",
    "label": "Opening of stirrup head not more than 60%",
    "help": "Zero",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc35",
    "type": "passfail",
    "label": "Pins of props min. 12mm dia used",
    "help": "Zero",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc36",
    "type": "passfail",
    "label": "Centre, alignment and orientation of member checked",
    "help": "±5 / 5 / 5 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc37",
    "type": "passfail",
    "label": "Gaps sealed and member cleaned",
    "help": "Zero",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc38",
    "type": "passfail",
    "label": "Approved shuttering oil / releasing agent applied",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc39",
    "type": "passfail",
    "label": "Kandas / cover blocks provided as required",
    "help": "Zero",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc40",
    "type": "section",
    "label": "Shuttering Checks - Mivan: Pre Erection"
   },
   {
    "id": "rc41",
    "type": "passfail",
    "label": "Slab cleaned and layout marking done",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc42",
    "type": "passfail",
    "label": "Reinforcement checked as per drawing",
    "required": true,
    "weight": 3
   },
   {
    "id": "rc43",
    "type": "passfail",
    "label": "Electrical boxes & service lines checked, if any",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc44",
    "type": "passfail",
    "label": "All formwork coated with approved releasing agent",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc45",
    "type": "section",
    "label": "Shuttering Checks - Mivan: Post Erection"
   },
   {
    "id": "rc46",
    "type": "passfail",
    "label": "Formwork erected as per sequence / numbering",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc47",
    "type": "passfail",
    "label": "Wall ties installed correctly with PVC sleeve",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc48",
    "type": "passfail",
    "label": "All pins and wedges fixed and tightened",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc49",
    "type": "passfail",
    "label": "All shutters checked for plumb, right angle & alignment",
    "help": "±2mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc50",
    "type": "passfail",
    "label": "Spaces between rocker and floor level sealed",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc51",
    "type": "passfail",
    "label": "Plumb and alignment of openings, internal & external walls and level of beam and slab soffits checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc52",
    "type": "section",
    "label": "Reinforcement Checks"
   },
   {
    "id": "rc53",
    "type": "passfail",
    "label": "Bar bending schedule approved",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc54",
    "type": "passfail",
    "label": "Reinforcement as per drawing with correct spacing and diameter",
    "help": "Zero deviation",
    "required": true,
    "weight": 3
   },
   {
    "id": "rc55",
    "type": "passfail",
    "label": "No crowding of bars",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc56",
    "type": "passfail",
    "label": "Anchorage, lap length & hooks bent at 135° as per drawing",
    "help": "Zero deviation",
    "required": true,
    "weight": 3
   },
   {
    "id": "rc57",
    "type": "passfail",
    "label": "Chairs provided as specified / required",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc58",
    "type": "passfail",
    "label": "Cover blocks in place - size / strength / spacing checked",
    "required": true,
    "weight": 3
   },
   {
    "id": "rc59",
    "type": "passfail",
    "label": "Links, stirrups and spacers as per drawing",
    "required": true,
    "weight": 3
   },
   {
    "id": "rc60",
    "type": "passfail",
    "label": "Joggling done at 1 in 6 with extra stirrups",
    "help": "1 in 6",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc61",
    "type": "passfail",
    "label": "Master ring provided in column to ensure spacing of main bars",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc62",
    "type": "passfail",
    "label": "Extra reinforcement around openings as per specification",
    "required": true,
    "weight": 3
   },
   {
    "id": "rc63",
    "type": "passfail",
    "label": "Location of service conduits checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc64",
    "type": "passfail",
    "label": "Rebar clean",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc65",
    "type": "passfail",
    "label": "Starter bars for column provided",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc66",
    "type": "section",
    "label": "Electrical Conduiting"
   },
   {
    "id": "rc67",
    "type": "passfail",
    "label": "Done as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc68",
    "type": "passfail",
    "label": "Drop positions not in cover zone",
    "required": true,
    "weight": 2
   },
   {
    "id": "rc69",
    "type": "passfail",
    "label": "Space between conduits maintained",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc70",
    "type": "passfail",
    "label": "Consultant's approval form filled",
    "required": true,
    "weight": 1
   },
   {
    "id": "rc71",
    "type": "section",
    "label": "Cube Strength Details"
   },
   {
    "id": "rc72",
    "type": "number",
    "label": "3 days cube strength (N/mm²)",
    "required": false
   },
   {
    "id": "rc73",
    "type": "number",
    "label": "7 days cube strength (N/mm²)",
    "required": false
   },
   {
    "id": "rc74",
    "type": "number",
    "label": "28 days cube strength (N/mm²)",
    "required": false
   },
   {
    "id": "rc75",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "rc76",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "rc77",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "rc78",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "rc79",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-rmc-pouring-details",
  "source": "RMC Pour Card",
  "name": "RMC Pouring Details",
  "description": "Records each ready-mix concrete delivery: challan, grade, quantity, slump, temperature and batch/transit/unloading times, plus cubes cast.",
  "category": "Concrete",
  "formatNo": "CLS/QE/QF-004 R0",
  "fields": [
   {
    "id": "t1",
    "type": "section",
    "label": "Pour details"
   },
   {
    "id": "t2",
    "type": "text",
    "label": "Inspection request no.",
    "required": true
   },
   {
    "id": "t3",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "t4",
    "type": "text",
    "label": "RMC brand name",
    "required": true
   },
   {
    "id": "t5",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "t6",
    "type": "section",
    "label": "Truck delivery"
   },
   {
    "id": "t7",
    "type": "text",
    "label": "Challan no.",
    "required": true
   },
   {
    "id": "t8",
    "type": "text",
    "label": "Transit (truck) no.",
    "required": true
   },
   {
    "id": "t9",
    "type": "text",
    "label": "Grade of concrete",
    "required": true
   },
   {
    "id": "t10",
    "type": "text",
    "label": "Location & structure",
    "required": true
   },
   {
    "id": "t11",
    "type": "number",
    "label": "Quantity (m3)",
    "required": true
   },
   {
    "id": "t12",
    "type": "number",
    "label": "Slump (mm)",
    "required": true
   },
   {
    "id": "t13",
    "type": "number",
    "label": "Temperature of concrete (°C)",
    "required": true
   },
   {
    "id": "t14",
    "type": "text",
    "label": "Batch time at plant",
    "required": true
   },
   {
    "id": "t15",
    "type": "text",
    "label": "Transit time at pump / site"
   },
   {
    "id": "t16",
    "type": "text",
    "label": "Unloading start time"
   },
   {
    "id": "t17",
    "type": "text",
    "label": "Unloading end time"
   },
   {
    "id": "t18",
    "type": "number",
    "label": "Total time (min)"
   },
   {
    "id": "t19",
    "type": "number",
    "label": "Cube specimens cast (nos.)",
    "required": true
   },
   {
    "id": "t20",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "t21",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "t22",
    "type": "signature",
    "label": "Site Supervisor (CM)",
    "required": true
   },
   {
    "id": "t23",
    "type": "signature",
    "label": "Site Engineer (CM)",
    "required": true
   },
   {
    "id": "t24",
    "type": "signature",
    "label": "QE Engineer",
    "required": true
   }
  ]
 },
 {
  "id": "cl-slab-casting-minimum-requirements-checkl",
  "source": "Minimum Requirement",
  "name": "Slab Casting Minimum Requirements Checklist",
  "description": "Checks the minimum quality requirements for slab casting, curing, de-shuttering and post-cast inspection.",
  "category": "Concrete",
  "formatNo": "CLS/QE/QF-041 R0",
  "fields": [
   {
    "id": "n1",
    "type": "text",
    "label": "Inspection request no."
   },
   {
    "id": "n2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "n3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "n4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "n5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "n6",
    "type": "text",
    "label": "Source",
    "required": true
   },
   {
    "id": "n7",
    "type": "text",
    "label": "Grade",
    "required": true
   },
   {
    "id": "n8",
    "type": "text",
    "label": "Quantity (cum)"
   },
   {
    "id": "n9",
    "type": "text",
    "label": "Slab no.",
    "required": true
   },
   {
    "id": "n10",
    "type": "date",
    "label": "Date of casting of slab",
    "required": true
   },
   {
    "id": "n11",
    "type": "date",
    "label": "Date of de-shuttering",
    "required": false
   },
   {
    "id": "n12",
    "type": "section",
    "label": "Checks"
   },
   {
    "id": "n13",
    "type": "passfail",
    "label": "Shuttering line and length checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "n14",
    "type": "passfail",
    "label": "Concreting started before 7 AM to avoid direct sunlight and heat",
    "required": true,
    "weight": 1
   },
   {
    "id": "n15",
    "type": "passfail",
    "label": "Concrete protection and initial curing during casting",
    "required": true,
    "weight": 1
   },
   {
    "id": "n16",
    "type": "passfail",
    "label": "Initial water sprinkling done",
    "required": true,
    "weight": 1
   },
   {
    "id": "n17",
    "type": "passfail",
    "label": "Water ponding done after casting",
    "required": true,
    "weight": 2
   },
   {
    "id": "n18",
    "type": "passfail",
    "label": "Slab cracks within 48 hrs inspected and rectification done",
    "required": true,
    "weight": 2
   },
   {
    "id": "n19",
    "type": "passfail",
    "label": "Leakage monitored during 7-day water ponding in all areas",
    "required": true,
    "weight": 2
   },
   {
    "id": "n20",
    "type": "passfail",
    "label": "Vertical sleeves checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "n21",
    "type": "passfail",
    "label": "Shuttering sprinkled with water before casting",
    "required": true,
    "weight": 1
   },
   {
    "id": "n22",
    "type": "passfail",
    "label": "Proper cover to MEP conduits and reinforcement",
    "required": true,
    "weight": 3
   },
   {
    "id": "n23",
    "type": "passfail",
    "label": "Honeycombing inspected",
    "required": true,
    "weight": 1
   },
   {
    "id": "n24",
    "type": "passfail",
    "label": "Major honeycombing repaired",
    "required": true,
    "weight": 2
   },
   {
    "id": "n25",
    "type": "passfail",
    "label": "DPC minimum 150 mm",
    "help": "Min. 150 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "n26",
    "type": "passfail",
    "label": "Slab level / survey report attached with IR",
    "required": true,
    "weight": 1
   },
   {
    "id": "n27",
    "type": "passfail",
    "label": "De-shuttering criteria followed",
    "required": true,
    "weight": 2
   },
   {
    "id": "n28",
    "type": "passfail",
    "label": "De-shuttering removed properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "n29",
    "type": "passfail",
    "label": "Slab not overloaded on the very next day",
    "required": true,
    "weight": 1
   },
   {
    "id": "n30",
    "type": "passfail",
    "label": "Props not disturbed in any case, as per de-shuttering scheme",
    "required": true,
    "weight": 1
   },
   {
    "id": "n31",
    "type": "passfail",
    "label": "Reinforcement clearance and laitance clearance done",
    "required": true,
    "weight": 1
   },
   {
    "id": "n32",
    "type": "passfail",
    "label": "Sunken depth checked",
    "help": "65 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "n33",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "n34",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "n35",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "n36",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "n37",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-aluminium-window-installation-checklist",
  "source": "Aluminium Window",
  "name": "Aluminium Window Installation Checklist",
  "description": "Checks pre-erection and post-erection quality of aluminium window frames, shutters, glazing and sealing.",
  "category": "Doors & Windows",
  "formatNo": "CLS/QE/QF-013 R0",
  "fields": [
   {
    "id": "a1",
    "type": "text",
    "label": "Inspection request no."
   },
   {
    "id": "a2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "a3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "a4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "a5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "a6",
    "type": "date",
    "label": "Date of installation",
    "required": true
   },
   {
    "id": "a7",
    "type": "section",
    "label": "Pre-erection checks - General"
   },
   {
    "id": "a8",
    "type": "passfail",
    "label": "Civil works completed (plaster, jambs, sub-frame)",
    "required": true,
    "weight": 1
   },
   {
    "id": "a9",
    "type": "passfail",
    "label": "Sub-frame fixed before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "a10",
    "type": "passfail",
    "label": "Location and details of the aluminium section checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "a11",
    "type": "passfail",
    "label": "Protective masking tape provided throughout the depth of frame and shutter sections, verified while fixing",
    "required": true,
    "weight": 1
   },
   {
    "id": "a12",
    "type": "passfail",
    "label": "Material checked and approved by QA cell",
    "required": true,
    "weight": 1
   },
   {
    "id": "a13",
    "type": "section",
    "label": "Pre-erection checks - Frame"
   },
   {
    "id": "a14",
    "type": "passfail",
    "label": "Plumb and right angle of frame checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "a15",
    "type": "passfail",
    "label": "Screws fixed in staggered pattern",
    "required": true,
    "weight": 1
   },
   {
    "id": "a16",
    "type": "passfail",
    "label": "Water drain holes provided as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "a17",
    "type": "passfail",
    "label": "Cleat angle fitted to the frame as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "a18",
    "type": "passfail",
    "label": "Joints of horizontal and vertical members kept at 45° with hairline joint",
    "help": "45°, hairline",
    "required": true,
    "weight": 1
   },
   {
    "id": "a19",
    "type": "passfail",
    "label": "Drain holes in bottom member of frame checked before erection",
    "required": true,
    "weight": 1
   },
   {
    "id": "a20",
    "type": "passfail",
    "label": "Alignment of frame checked before erection of shutters",
    "required": true,
    "weight": 2
   },
   {
    "id": "a21",
    "type": "section",
    "label": "Pre-erection checks - Shutter"
   },
   {
    "id": "a22",
    "type": "passfail",
    "label": "Number of bearings per shutter checked as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "a23",
    "type": "passfail",
    "label": "Shutters checked for size, straightness and diagonal distances (all shutters same size or as specified)",
    "required": true,
    "weight": 1
   },
   {
    "id": "a24",
    "type": "passfail",
    "label": "Anodising / powder coating checked for colour and scratches",
    "required": true,
    "weight": 1
   },
   {
    "id": "a25",
    "type": "passfail",
    "label": "Glass of approved brand and thickness checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "a26",
    "type": "passfail",
    "label": "Glass checked for visible defects (air bubbles, waves)",
    "required": true,
    "weight": 1
   },
   {
    "id": "a27",
    "type": "section",
    "label": "Post-erection checks - Frame"
   },
   {
    "id": "a28",
    "type": "passfail",
    "label": "Position of window within wall width as specified; gaps between frame and sub-frame / plaster filled with approved sealant",
    "help": "5 mm gaps filled with sealant",
    "required": true,
    "weight": 1
   },
   {
    "id": "a29",
    "type": "passfail",
    "label": "No damage to frames after fixing",
    "required": true,
    "weight": 1
   },
   {
    "id": "a30",
    "type": "passfail",
    "label": "Bottom frame cleaned with air blower",
    "required": true,
    "weight": 1
   },
   {
    "id": "a31",
    "type": "section",
    "label": "Post-erection checks - Shutter"
   },
   {
    "id": "a32",
    "type": "passfail",
    "label": "Smooth and noise-free movement of shutter",
    "required": true,
    "weight": 1
   },
   {
    "id": "a33",
    "type": "passfail",
    "label": "Shutters cannot be easily removed from the frame",
    "required": true,
    "weight": 1
   },
   {
    "id": "a34",
    "type": "passfail",
    "label": "No damage to shutters after fixing",
    "required": true,
    "weight": 1
   },
   {
    "id": "a35",
    "type": "passfail",
    "label": "Smooth and noise-free locking operation",
    "required": true,
    "weight": 1
   },
   {
    "id": "a36",
    "type": "passfail",
    "label": "PVC / rubber gasket / EPDM / wool pile provided at required places",
    "required": true,
    "weight": 1
   },
   {
    "id": "a37",
    "type": "passfail",
    "label": "Sideways movement of shutters checked after locking",
    "help": "Max. 5 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "a38",
    "type": "passfail",
    "label": "No obstruction of shutter while sliding",
    "required": true,
    "weight": 1
   },
   {
    "id": "a39",
    "type": "passfail",
    "label": "Shutters cleaned",
    "required": true,
    "weight": 1
   },
   {
    "id": "a40",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "a41",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "a42",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "a43",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "a44",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-door-frame-shutter-checklist",
  "source": "Door frame and shutter",
  "name": "Door Frame & Shutter Checklist",
  "description": "Checks door frame and shutter preparation, fixing (holdfasts, hinges, screws) and post-fixing alignment, gaps and operation.",
  "category": "Doors & Windows",
  "formatNo": "CLS/QE/QF-014 R0",
  "fields": [
   {
    "id": "d1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "d2",
    "type": "text",
    "label": "Inspection request no.",
    "required": true
   },
   {
    "id": "d3",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "d4",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "d5",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "d6",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "d7",
    "type": "date",
    "label": "Date of installation",
    "required": true
   },
   {
    "id": "d8",
    "type": "section",
    "label": "A. Pre-fixing - door frame"
   },
   {
    "id": "d9",
    "type": "passfail",
    "label": "Proper planing of wood for frame checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "d10",
    "type": "passfail",
    "label": "Rebate / offset for shutter checked as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "d11",
    "type": "passfail",
    "label": "Primer / multani matti applied to door frame",
    "required": true,
    "weight": 1
   },
   {
    "id": "d12",
    "type": "passfail",
    "label": "Papering and finishing of frame done as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "d13",
    "type": "passfail",
    "label": "Bituminous paint applied at back and protective coat about 6\" from bottom",
    "required": true,
    "weight": 1
   },
   {
    "id": "d14",
    "type": "passfail",
    "label": "Holes for holdfasts drilled in concrete (nailing not accepted)",
    "required": true,
    "weight": 2
   },
   {
    "id": "d15",
    "type": "section",
    "label": "A. Pre-fixing - door shutter"
   },
   {
    "id": "d16",
    "type": "passfail",
    "label": "Brand of shutters as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "d17",
    "type": "passfail",
    "label": "Lipping patti in one piece with joints at corners only",
    "required": true,
    "weight": 1
   },
   {
    "id": "d18",
    "type": "section",
    "label": "B. During fixing - door frame"
   },
   {
    "id": "d19",
    "type": "passfail",
    "label": "Frame fitted in plumb and plaster level pads checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "d20",
    "type": "passfail",
    "label": "Wedges inserted behind frame to remove bends, if required, before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "d21",
    "type": "passfail",
    "label": "Size, number and spacing of holdfasts as specified",
    "required": true,
    "weight": 2
   },
   {
    "id": "d22",
    "type": "passfail",
    "label": "Concreting (M15) done for anchoring of holdfasts inside masonry",
    "required": true,
    "weight": 2
   },
   {
    "id": "d23",
    "type": "passfail",
    "label": "Frames fixed in position as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "d24",
    "type": "section",
    "label": "B. During fixing - door shutter"
   },
   {
    "id": "d25",
    "type": "passfail",
    "label": "Hinges of brass or as specified on drawing; number and size of hinges as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "d26",
    "type": "passfail",
    "label": "All screws fixed to hinges; screws of brass / anti-rust / same material as hinges",
    "required": true,
    "weight": 1
   },
   {
    "id": "d27",
    "type": "passfail",
    "label": "Screws not hammered into hinges (screwed in)",
    "required": true,
    "weight": 1
   },
   {
    "id": "d28",
    "type": "section",
    "label": "C. Post-fixing - door frame"
   },
   {
    "id": "d29",
    "type": "passfail",
    "label": "Wedges behind frame re-checked to remove bends, if required (at paint / handover)",
    "required": true,
    "weight": 1
   },
   {
    "id": "d30",
    "type": "passfail",
    "label": "Door frame anchored inside masonry and flooring; cover moulding provided if specified",
    "required": true,
    "weight": 2
   },
   {
    "id": "d31",
    "type": "section",
    "label": "C. Post-fixing - door shutter"
   },
   {
    "id": "d32",
    "type": "passfail",
    "label": "Plumb of frame and door shutter satisfactory",
    "required": true,
    "weight": 1
   },
   {
    "id": "d33",
    "type": "passfail",
    "label": "Shutter and frame in same line and plane",
    "required": true,
    "weight": 1
   },
   {
    "id": "d34",
    "type": "passfail",
    "label": "Shutter not obstructing frame in rebate",
    "required": true,
    "weight": 1
   },
   {
    "id": "d35",
    "type": "passfail",
    "label": "Gap between door frame and shutter (side and top) checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "d36",
    "type": "passfail",
    "label": "Gap between door frame and FFL checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "d37",
    "type": "passfail",
    "label": "Position of door accessories as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "d38",
    "type": "passfail",
    "label": "Smooth and noise-free operation of door shutter",
    "required": true,
    "weight": 1
   },
   {
    "id": "d39",
    "type": "passfail",
    "label": "Smooth operation of door accessories",
    "required": true,
    "weight": 1
   },
   {
    "id": "d40",
    "type": "passfail",
    "label": "Automatic door closer not touching wall after door opens",
    "required": true,
    "weight": 1
   },
   {
    "id": "d41",
    "type": "passfail",
    "label": "Magnetic / rubber door stopper fixed in proper position as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "d42",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "d43",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "d44",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "d45",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "d46",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-window-water-jet-pressure-test",
  "source": "Window Water Test",
  "name": "Window Water Jet Pressure Test",
  "description": "Verifies window sealing and drainage, then water-jet tests windows for leakage.",
  "category": "Doors & Windows",
  "formatNo": "CLS/QE/QF-042 R0",
  "fields": [
   {
    "id": "j1",
    "type": "text",
    "label": "Building no.",
    "required": true
   },
   {
    "id": "j2",
    "type": "text",
    "label": "Side of building (attach drawing)",
    "required": true
   },
   {
    "id": "j3",
    "type": "text",
    "label": "Flat / window location",
    "required": true
   },
   {
    "id": "j4",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "j5",
    "type": "section",
    "label": "Pre-test checks"
   },
   {
    "id": "j6",
    "type": "passfail",
    "label": "All sides of window properly packed",
    "required": true,
    "weight": 1
   },
   {
    "id": "j7",
    "type": "passfail",
    "label": "Sealant work completed properly on all sides",
    "required": true,
    "weight": 2
   },
   {
    "id": "j8",
    "type": "passfail",
    "label": "External side painting done properly and covering sealant work",
    "required": true,
    "weight": 1
   },
   {
    "id": "j9",
    "type": "passfail",
    "label": "All internal gaps between window and RCC filled with sealant",
    "required": true,
    "weight": 2
   },
   {
    "id": "j10",
    "type": "passfail",
    "label": "Gypsum work done and covering window-side sealant properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "j11",
    "type": "passfail",
    "label": "All shutter drain gaps open and water passes through properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "j12",
    "type": "section",
    "label": "Water jet test"
   },
   {
    "id": "j13",
    "type": "passfail",
    "label": "All window shutters smooth and interlocking properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "j14",
    "type": "passfail",
    "label": "Shutters closed and locked from both sides",
    "required": true,
    "weight": 1
   },
   {
    "id": "j15",
    "type": "passfail",
    "label": "Water jet applied on window sides, corners and all aluminium panels",
    "required": true,
    "weight": 1
   },
   {
    "id": "j16",
    "type": "passfail",
    "label": "No leakage from any side, gasket or glass; any leakage rectified",
    "help": "No leakage",
    "required": true,
    "weight": 3
   },
   {
    "id": "j17",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "j18",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "j19",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "j20",
    "type": "signature",
    "label": "QC by Lodha-CM",
    "required": true
   },
   {
    "id": "j21",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-backfilling-clearance",
  "source": "Backfilling Clearance",
  "name": "Backfilling Clearance",
  "description": "Verifies backfill area, levels, material, layer thickness, compaction equipment and waterproofing/MEP vendor clearances before backfilling.",
  "category": "Earthwork",
  "formatNo": "CLS/QE/QF-046 R0",
  "fields": [
   {
    "id": "bf1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "bf2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "bf3",
    "type": "text",
    "label": "Area",
    "required": true
   },
   {
    "id": "bf4",
    "type": "text",
    "label": "Structure"
   },
   {
    "id": "bf5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "bf6",
    "type": "date",
    "label": "Date of Activity",
    "required": true
   },
   {
    "id": "bf7",
    "type": "text",
    "label": "Time of Activity"
   },
   {
    "id": "bf8",
    "type": "section",
    "label": "Backfilling Checks"
   },
   {
    "id": "bf9",
    "type": "passfail",
    "label": "Area of backfilling confirmed as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf10",
    "type": "passfail",
    "label": "Level of backfilling confirmed as per architectural drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf11",
    "type": "passfail",
    "label": "Suitability of backfilling material identified and checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf12",
    "type": "passfail",
    "label": "Level difference checked and layers defined accordingly",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf13",
    "type": "passfail",
    "label": "Backfilling methodology available and strictly followed on site",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf14",
    "type": "passfail",
    "label": "Big boulders and hard rock pieces strictly removed during backfilling",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf15",
    "type": "passfail",
    "label": "Tree roots, wooden pieces and plastic strictly removed",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf16",
    "type": "passfail",
    "label": "Backfilling clearance provided by waterproofing vendor (mandatory)",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf17",
    "type": "passfail",
    "label": "All waterproofing activity and screed done properly without cracks; any cracks rectified by W/P vendor",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf18",
    "type": "passfail",
    "label": "MEP vendor clearance obtained for any MEP lines passing below backfilling (mandatory; no excuse considered later for pipeline leakage)",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf19",
    "type": "passfail",
    "label": "MEP and waterproofing vendors check for any deviation during backfilling and inform site in-charge",
    "required": true,
    "weight": 1
   },
   {
    "id": "bf20",
    "type": "passfail",
    "label": "Backfilling done in layers not less than 300mm and not more than 500mm",
    "help": "Layer thickness 300-500mm (mandatory)",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf21",
    "type": "number",
    "label": "Layer thickness (mm)",
    "help": "300-500mm",
    "required": true
   },
   {
    "id": "bf22",
    "type": "passfail",
    "label": "Min. 3 ton vibrator used for small areas and 8-10 ton static or vibro roller for large areas",
    "help": "Mandatory",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf23",
    "type": "passfail",
    "label": "Testing arranged by backfilling vendor (Lodha lab used; manpower and testing responsibility with backfilling vendor)",
    "required": true,
    "weight": 2
   },
   {
    "id": "bf24",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "bf25",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "bf26",
    "type": "signature",
    "label": "Waterproofing Vendor",
    "required": true
   },
   {
    "id": "bf27",
    "type": "signature",
    "label": "MEP Vendor",
    "required": true
   },
   {
    "id": "bf28",
    "type": "signature",
    "label": "Civil Main Contractor QC",
    "required": true
   },
   {
    "id": "bf29",
    "type": "signature",
    "label": "Project Execution",
    "required": true
   },
   {
    "id": "bf30",
    "type": "signature",
    "label": "Backfilling Contractor",
    "required": true
   },
   {
    "id": "bf31",
    "type": "signature",
    "label": "Quality Dept. (QE)",
    "required": true
   }
  ]
 },
 {
  "id": "cl-deck-balcony-false-ceiling-checklist",
  "source": "Deck balcony False Ceiling",
  "name": "Deck Balcony False Ceiling Checklist",
  "description": "Checks pre-erection readiness, aluminium framing, board fixing and grooves/cove for deck balcony false ceilings.",
  "category": "Finishing",
  "formatNo": "CLS/QE/QF-047 R0",
  "fields": [
   {
    "id": "fc1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "fc2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "fc3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "fc4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "fc5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "fc6",
    "type": "date",
    "label": "Date of Installation",
    "required": true
   },
   {
    "id": "fc7",
    "type": "section",
    "label": "A. Pre Erection Checks - General"
   },
   {
    "id": "fc8",
    "type": "passfail",
    "label": "Civil works including waterproofing and plaster completed",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc9",
    "type": "passfail",
    "label": "Location and details of aluminium section checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc10",
    "type": "passfail",
    "label": "Material checked and approved by QA cell",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc11",
    "type": "section",
    "label": "B. Aluminium Framing"
   },
   {
    "id": "fc12",
    "type": "passfail",
    "label": "Plumb & right angle of frame checked",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "fc13",
    "type": "passfail",
    "label": "Fixing of screws as per submitted shop drawing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc14",
    "type": "passfail",
    "label": "Cleat angle fitted to frame as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc15",
    "type": "passfail",
    "label": "Joints of horizontal & vertical members kept at 45 degrees and hairline",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc16",
    "type": "passfail",
    "label": "Support grid checked",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "fc17",
    "type": "passfail",
    "label": "Alignment of frame checked before fixing white board",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc18",
    "type": "section",
    "label": "C. Board Panel Fixing"
   },
   {
    "id": "fc19",
    "type": "passfail",
    "label": "Provision for light fixtures marked and checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc20",
    "type": "passfail",
    "label": "Fixing of white board as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc21",
    "type": "passfail",
    "label": "Fixing of fibre cement board as per drawing",
    "help": "5mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc22",
    "type": "section",
    "label": "D. Post Panel Fixing"
   },
   {
    "id": "fc23",
    "type": "passfail",
    "label": "Groove position and depth checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc24",
    "type": "passfail",
    "label": "Cove from outer edge maintained as per drawing",
    "help": "75mm inner side, 25mm left and right side, 40mm at outer",
    "required": true,
    "weight": 1
   },
   {
    "id": "fc25",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "fc26",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "fc27",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "fc28",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "fc29",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-tiling-checklist-flooring-dado-kitchen-p",
  "source": "Tiling work",
  "name": "Tiling Checklist (Flooring / Dado / Kitchen Platform)",
  "description": "Checks pre-, during- and post-tiling activities for floor tiles, natural stone, wall tiles, kitchen platforms and stone frames.",
  "category": "Finishing",
  "formatNo": "CLS/QE/QF-018 R0",
  "fields": [
   {
    "id": "i1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "i2",
    "type": "text",
    "label": "Inspection request no.",
    "required": true
   },
   {
    "id": "i3",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "i4",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "i5",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "i6",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "i7",
    "type": "date",
    "label": "Date of installation",
    "required": true
   },
   {
    "id": "i8",
    "type": "select",
    "label": "Work type",
    "options": [
     "Flooring",
     "Dado / wall tiling",
     "Kitchen platform",
     "Natural stone frames"
    ]
   },
   {
    "id": "i9",
    "type": "section",
    "label": "A. Pre-tiling - common"
   },
   {
    "id": "i10",
    "type": "passfail",
    "label": "Latest architectural drawing available on site",
    "required": true,
    "weight": 1
   },
   {
    "id": "i11",
    "type": "passfail",
    "label": "Natural stone slab edges bevelled / ground for hairline joints",
    "required": true,
    "weight": 1
   },
   {
    "id": "i12",
    "type": "passfail",
    "label": "Natural stone slabs checked for shade variation by sprinkling water",
    "required": true,
    "weight": 1
   },
   {
    "id": "i13",
    "type": "passfail",
    "label": "Tiles checked for size, shade variation, bends and warpage; sorting done if required",
    "required": true,
    "weight": 1
   },
   {
    "id": "i14",
    "type": "passfail",
    "label": "Vitrified / glazed tiles stored at workplace batch-wise",
    "required": true,
    "weight": 1
   },
   {
    "id": "i15",
    "type": "section",
    "label": "A. Pre-tiling - floor tiles / natural stone slabs"
   },
   {
    "id": "i16",
    "type": "passfail",
    "label": "Cutting size of natural stone slabs as indicated on drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "i17",
    "type": "passfail",
    "label": "Conduiting / washing machine outlet on slab installed",
    "required": true,
    "weight": 1
   },
   {
    "id": "i18",
    "type": "passfail",
    "label": "Slab surface dressed by removing irregularities and wetted thoroughly",
    "required": true,
    "weight": 1
   },
   {
    "id": "i19",
    "type": "passfail",
    "label": "Cement slurry applied over entire slab panel where shrinkage cracks observed",
    "required": true,
    "weight": 1
   },
   {
    "id": "i20",
    "type": "passfail",
    "label": "Flooring thiyas taken with bench mark; screed concrete done as specified if bedding mortar exceeds 50 mm",
    "required": true,
    "weight": 2,
    "help": "Bedding mortar > 50 mm requires screed"
   },
   {
    "id": "i21",
    "type": "passfail",
    "label": "Level marking on all walls done for reference bench mark w.r.t. lift wall",
    "required": true,
    "weight": 1
   },
   {
    "id": "i22",
    "type": "passfail",
    "label": "Tiles soaked and layout marked on slab",
    "required": true,
    "weight": 1
   },
   {
    "id": "i23",
    "type": "section",
    "label": "A. Pre-tiling - wall tiles (kitchen, toilets & others)"
   },
   {
    "id": "i24",
    "type": "passfail",
    "label": "Wall surface properly roughened during backing coat plaster",
    "required": true,
    "weight": 1
   },
   {
    "id": "i25",
    "type": "passfail",
    "label": "Finished plaster surface checked for line and plumb",
    "required": true,
    "weight": 1
   },
   {
    "id": "i26",
    "type": "passfail",
    "label": "Chases rendered with chicken mesh / non-shrink grout",
    "required": true,
    "weight": 1
   },
   {
    "id": "i27",
    "type": "passfail",
    "label": "Tiles soaked and wall surface wetted",
    "required": true,
    "weight": 1
   },
   {
    "id": "i28",
    "type": "passfail",
    "label": "Starting point / layout marked on walls and checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "i29",
    "type": "passfail",
    "label": "Electrical boxes and plumbing outlets as per drawing and protruding sufficiently from wall surface",
    "required": true,
    "weight": 1
   },
   {
    "id": "i30",
    "type": "section",
    "label": "A. Pre-tiling - kitchen platform"
   },
   {
    "id": "i31",
    "type": "passfail",
    "label": "Material checked as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i32",
    "type": "passfail",
    "label": "Position of platform / supports marked on walls",
    "required": true,
    "weight": 1
   },
   {
    "id": "i33",
    "type": "passfail",
    "label": "Sufficient grooves in walls for horizontal and vertical supports (no grooves in RCC)",
    "required": true,
    "weight": 1
   },
   {
    "id": "i34",
    "type": "section",
    "label": "A. Pre-tiling - natural stone frames for doors / windows / openings"
   },
   {
    "id": "i35",
    "type": "passfail",
    "label": "Wall surface properly roughened during backing coat plaster",
    "required": true,
    "weight": 1
   },
   {
    "id": "i36",
    "type": "passfail",
    "label": "Finished plaster surface checked for line and plumb",
    "required": true,
    "weight": 1
   },
   {
    "id": "i37",
    "type": "passfail",
    "label": "Openings finished to correct dimensions",
    "required": true,
    "weight": 1,
    "help": "5 mm"
   },
   {
    "id": "i38",
    "type": "passfail",
    "label": "Epoxy (Araldite) and sand applied for roughening of natural stone",
    "required": true,
    "weight": 1
   },
   {
    "id": "i39",
    "type": "passfail",
    "label": "Chamfering / rounding done as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i40",
    "type": "section",
    "label": "B. During tiling - floor tiles / natural stone slabs"
   },
   {
    "id": "i41",
    "type": "passfail",
    "label": "Mortar bedding laid in specified proportion",
    "required": true,
    "weight": 2
   },
   {
    "id": "i42",
    "type": "passfail",
    "label": "Tiles / stone slabs fixed and tamped as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i43",
    "type": "passfail",
    "label": "Tile / stone joints finished as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i44",
    "type": "passfail",
    "label": "Kanda used for fixing skirting in line with gypsum plaster",
    "required": true,
    "weight": 1
   },
   {
    "id": "i45",
    "type": "passfail",
    "label": "Risers and treads fixed as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i46",
    "type": "passfail",
    "label": "One-tile drop maintained for toilet flooring w.r.t. FFL",
    "required": true,
    "weight": 2
   },
   {
    "id": "i47",
    "type": "section",
    "label": "B. During tiling - wall tiles"
   },
   {
    "id": "i48",
    "type": "passfail",
    "label": "Tile thiyas marked and checked as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i49",
    "type": "passfail",
    "label": "Right angles checked w.r.t. adjacent walls",
    "required": true,
    "weight": 1
   },
   {
    "id": "i50",
    "type": "passfail",
    "label": "Line, level and plumb checked as specified",
    "required": true,
    "weight": 2
   },
   {
    "id": "i51",
    "type": "section",
    "label": "B. During tiling - kitchen platform"
   },
   {
    "id": "i52",
    "type": "passfail",
    "label": "Vertical supports / horizontal platform / sinks fixed as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i53",
    "type": "passfail",
    "label": "Joints finished / fascia patti fixed as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i54",
    "type": "passfail",
    "label": "Washer used between platform and fascia patti to hold in position",
    "required": true,
    "weight": 1
   },
   {
    "id": "i55",
    "type": "passfail",
    "label": "Cement-sand mortar used for grouting as specified (neat cement not used)",
    "required": true,
    "weight": 1
   },
   {
    "id": "i56",
    "type": "section",
    "label": "B. During tiling - natural stone frames"
   },
   {
    "id": "i57",
    "type": "passfail",
    "label": "Line, level and plumb checked as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i58",
    "type": "passfail",
    "label": "Projecting portions rounded / chamfered as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i59",
    "type": "section",
    "label": "C. Post-tiling checks"
   },
   {
    "id": "i60",
    "type": "passfail",
    "label": "Approved colour shade joint filler used and finished as specified after 24 hours",
    "required": true,
    "weight": 1
   },
   {
    "id": "i61",
    "type": "passfail",
    "label": "Curing of tiling and flooring done as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i62",
    "type": "passfail",
    "label": "Buffing and polishing of natural stone done as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i63",
    "type": "passfail",
    "label": "Bottom support of wall tiles removed after 2 hrs",
    "required": true,
    "weight": 1
   },
   {
    "id": "i64",
    "type": "passfail",
    "label": "Bends, undulations and straightness at joints checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "i65",
    "type": "passfail",
    "label": "Variation in line, plumb, level and right angle of wall tiling checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "i66",
    "type": "passfail",
    "label": "Floor tile joints matching skirting joints",
    "required": true,
    "weight": 1
   },
   {
    "id": "i67",
    "type": "passfail",
    "label": "No visually noticeable defects in width of edge tiles",
    "required": true,
    "weight": 1
   },
   {
    "id": "i68",
    "type": "passfail",
    "label": "Staircase risers and treads checked as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "i69",
    "type": "passfail",
    "label": "Holes and rebates checked for frames of doors / windows / openings",
    "required": true,
    "weight": 1
   },
   {
    "id": "i70",
    "type": "passfail",
    "label": "Tiles / natural slabs with identified defects replaced",
    "required": true,
    "weight": 1
   },
   {
    "id": "i71",
    "type": "passfail",
    "label": "POP mulching applied over entire surface for protection",
    "required": true,
    "weight": 1
   },
   {
    "id": "i72",
    "type": "passfail",
    "label": "Tinax filler of proper shade / transparent used to fill marble grains",
    "required": true,
    "weight": 1
   },
   {
    "id": "i73",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "i74",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "i75",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "i76",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "i77",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-masonry-checklist-sand-cement-mortar-joi",
  "source": "Masonry with sand cement mortar & Jointing mortar",
  "name": "Masonry Checklist (Sand Cement Mortar / Jointing Mortar)",
  "description": "Checks pre-masonry preparation, block/brick laying workmanship, tolerances and curing for masonry with sand-cement or jointing mortar.",
  "category": "Masonry",
  "formatNo": "CLS/QE/QF-015 R0",
  "fields": [
   {
    "id": "m1",
    "type": "text",
    "label": "Inspection request no."
   },
   {
    "id": "m2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "m3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "m4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "m5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "m6",
    "type": "date",
    "label": "Date of work",
    "required": true
   },
   {
    "id": "m7",
    "type": "select",
    "label": "Mortar type",
    "required": true,
    "options": [
     "Sand cement mortar",
     "Jointing mortar (AAC block)"
    ]
   },
   {
    "id": "m8",
    "type": "section",
    "label": "A. Pre-masonry checks"
   },
   {
    "id": "m9",
    "type": "passfail",
    "label": "Entire floor cleaned and cement slurry applied before line-out of masonry",
    "required": true,
    "weight": 1
   },
   {
    "id": "m10",
    "type": "passfail",
    "label": "RCC surface hacked / bonding agent applied (where sand cement mortar used)",
    "required": true,
    "weight": 1
   },
   {
    "id": "m11",
    "type": "passfail",
    "label": "Green mortar dash applied to RCC surface",
    "required": true,
    "weight": 1
   },
   {
    "id": "m12",
    "type": "passfail",
    "label": "Layout done with higher grade / DPC course in RCC done and cured as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "m13",
    "type": "passfail",
    "label": "Bricks soaked in water for 15 minutes / blocks wetted by sprinkling as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "m14",
    "type": "passfail",
    "label": "Tray / bund available at masonry location",
    "required": true,
    "weight": 1
   },
   {
    "id": "m15",
    "type": "passfail",
    "label": "Required size of pharmas available for batching of sand",
    "required": true,
    "weight": 1
   },
   {
    "id": "m16",
    "type": "passfail",
    "label": "Required size of cans available to measure water for control of water-cement ratio",
    "required": true,
    "weight": 1
   },
   {
    "id": "m17",
    "type": "passfail",
    "label": "All required tools available with mason",
    "required": true,
    "weight": 1
   },
   {
    "id": "m18",
    "type": "passfail",
    "label": "Sand sieved through 4.75 mm sieve (for sand cement mortar)",
    "required": true,
    "weight": 1
   },
   {
    "id": "m19",
    "type": "passfail",
    "label": "Checking done as per architectural drawings",
    "required": true,
    "weight": 1
   },
   {
    "id": "m20",
    "type": "section",
    "label": "B. During masonry checks - Sand cement mortar"
   },
   {
    "id": "m21",
    "type": "passfail",
    "label": "Room dimensions and diagonals checked after first layer",
    "help": "±10 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "m22",
    "type": "passfail",
    "label": "Mortar used within 90 minutes of preparation",
    "required": true,
    "weight": 1
   },
   {
    "id": "m23",
    "type": "passfail",
    "label": "Brick / block work in proper alignment and plumb",
    "help": "5 / 5 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "m24",
    "type": "passfail",
    "label": "Horizontal / vertical joint thickness maintained",
    "help": "As specified (max. 15 mm)",
    "required": true,
    "weight": 1
   },
   {
    "id": "m25",
    "type": "passfail",
    "label": "Raking and simultaneous brooming of joints done",
    "required": true,
    "weight": 1
   },
   {
    "id": "m26",
    "type": "passfail",
    "label": "Brick courses laid truly horizontal and vertical",
    "required": true,
    "weight": 1
   },
   {
    "id": "m27",
    "type": "passfail",
    "label": "Height of masonry constructed in a day not more than 1 m",
    "help": "Max. 1 m",
    "required": true,
    "weight": 1
   },
   {
    "id": "m28",
    "type": "passfail",
    "label": "RCC band (patli) placed in masonry at 1 m (4\" walls, as per consultant recommendation)",
    "required": true,
    "weight": 2
   },
   {
    "id": "m29",
    "type": "passfail",
    "label": "Joint between RCC frame and masonry kept at 20 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "m30",
    "type": "passfail",
    "label": "Lintel anchorage and bearing adequate",
    "help": "100 / 230 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "m31",
    "type": "passfail",
    "label": "Holdfasts anchored as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "m32",
    "type": "passfail",
    "label": "Metal packing done at RCC-masonry junction",
    "required": true,
    "weight": 1
   },
   {
    "id": "m33",
    "type": "passfail",
    "label": "Toothed joint provided wherever required",
    "required": true,
    "weight": 1
   },
   {
    "id": "m34",
    "type": "section",
    "label": "B. During masonry checks - Jointing mortar"
   },
   {
    "id": "m35",
    "type": "passfail",
    "label": "Room dimensions and diagonals checked after first layer",
    "required": true,
    "weight": 2
   },
   {
    "id": "m36",
    "type": "passfail",
    "label": "Vertical mullion reinforcement and its position as per drawing",
    "help": "As per GDG provided by consultant",
    "required": true,
    "weight": 2
   },
   {
    "id": "m37",
    "type": "passfail",
    "label": "Powder-water ratio maintained as specified by manufacturer",
    "help": "25-30%",
    "required": true,
    "weight": 1
   },
   {
    "id": "m38",
    "type": "passfail",
    "label": "Block work in proper alignment and plumb",
    "help": "5 / 5 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "m39",
    "type": "passfail",
    "label": "Horizontal / vertical joint thickness maintained",
    "help": "4-5 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "m40",
    "type": "passfail",
    "label": "Joints fully filled (bonding depends directly on the surface)",
    "required": true,
    "weight": 1
   },
   {
    "id": "m41",
    "type": "passfail",
    "label": "Height of block masonry constructed in a day not more than 1.2 m",
    "help": "Max. 1.2 m",
    "required": true,
    "weight": 1
   },
   {
    "id": "m42",
    "type": "passfail",
    "label": "First layer of jointing mortar applied on DPC course / concrete bund before placing blocks",
    "required": true,
    "weight": 1
   },
   {
    "id": "m43",
    "type": "passfail",
    "label": "RCC band (patli) placed at 1 m; reinforcement and dimensions checked",
    "required": true,
    "weight": 2
   },
   {
    "id": "m44",
    "type": "passfail",
    "label": "Joint between RCC beam frame and masonry kept at 20 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "m45",
    "type": "passfail",
    "label": "Lintel anchorage and bearing adequate",
    "help": "As per general design guidelines",
    "required": true,
    "weight": 2
   },
   {
    "id": "m46",
    "type": "passfail",
    "label": "Holdfasts anchored as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "m47",
    "type": "passfail",
    "label": "Metal packing at RCC-masonry junction: 10 mm washed aggregate placed between RCC and block joint",
    "required": true,
    "weight": 1
   },
   {
    "id": "m48",
    "type": "passfail",
    "label": "RCC band placed only after full block layer; bond beam thickness arranged so last block layer is full (no cut pieces)",
    "required": true,
    "weight": 1
   },
   {
    "id": "m49",
    "type": "section",
    "label": "C. Post masonry checks"
   },
   {
    "id": "m50",
    "type": "passfail",
    "label": "Date displayed to monitor curing immediately after laying",
    "required": true,
    "weight": 1
   },
   {
    "id": "m51",
    "type": "passfail",
    "label": "Sand cement masonry cured for minimum 7-10 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "m52",
    "type": "passfail",
    "label": "Chasing and finishing of grooves done as specified",
    "required": true,
    "weight": 1
   },
   {
    "id": "m53",
    "type": "passfail",
    "label": "Electrical boxes not fixed back-to-back in 4\" walls",
    "required": true,
    "weight": 1
   },
   {
    "id": "m54",
    "type": "passfail",
    "label": "Jointing mortar: block joints done properly with gaps filled by jointing mortar",
    "required": true,
    "weight": 1
   },
   {
    "id": "m55",
    "type": "passfail",
    "label": "Jointing mortar: concrete bund, bond beam and vertical mullion cured for minimum 10 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "m56",
    "type": "passfail",
    "label": "Jointing mortar: masonry plumb checked and maintained",
    "required": true,
    "weight": 1
   },
   {
    "id": "m57",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "m58",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "m59",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "m60",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "m61",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-external-painting-checklist",
  "source": "External Painting",
  "name": "External Painting Checklist",
  "description": "Checks surface preparation, waterproof/primer coats, texture thickness, paint viscosity, coat intervals and finish quality for external painting.",
  "category": "Painting",
  "formatNo": "CLS/QE/QF-020 R0",
  "fields": [
   {
    "id": "ep1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "ep2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "ep3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "ep4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "ep5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "ep6",
    "type": "date",
    "label": "Date of Application",
    "required": true
   },
   {
    "id": "ep7",
    "type": "section",
    "label": "A. Pre Painting Procedures"
   },
   {
    "id": "ep8",
    "type": "passfail",
    "label": "All civil / electrical works completed and checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep9",
    "type": "passfail",
    "label": "Sample approved for brand, colour shade & texture by architect / concerned authority",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ep10",
    "type": "passfail",
    "label": "Shade card of cement / acrylic / textured paint manufacturer available for shade comparison",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep11",
    "type": "passfail",
    "label": "Quality of brush / roller checked as approved",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep12",
    "type": "passfail",
    "label": "Wall washed and cured in all respects before application of texture finish",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep13",
    "type": "passfail",
    "label": "Dirt and loose dust removed from wall surface by emery paper",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep14",
    "type": "passfail",
    "label": "Surface inspected for hollowness / voids and necessary rectifications done",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ep15",
    "type": "passfail",
    "label": "Protection for railing, doors, windows, glass and other ornamental features done as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep16",
    "type": "section",
    "label": "B. During Painting Procedures"
   },
   {
    "id": "ep17",
    "type": "passfail",
    "label": "Availability of all required raw materials checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep18",
    "type": "passfail",
    "label": "Cracks in surface filled with approved non-shrink material as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep19",
    "type": "passfail",
    "label": "1st coat of primer applied before waterproof polymer coat, if specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep20",
    "type": "passfail",
    "label": "Waterproof polymer coat applied on tie rod holes, kicker joints, chajja, ground floor NSW and slab (mandatory)",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ep21",
    "type": "passfail",
    "label": "Drying time maintained as per manufacturer recommendation (min. 8 hrs) before 2nd coat",
    "help": "Minimum 6-8 hrs per manufacturer",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep22",
    "type": "passfail",
    "label": "Primer applied after waterproof / antifungal coat, if any",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep23",
    "type": "passfail",
    "label": "Sufficient wetting of surface done if cement paint used (not required for acrylic paint)",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep24",
    "type": "passfail",
    "label": "Texture applied in min. 2mm thickness and tested",
    "help": "Min. 2mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "ep25",
    "type": "number",
    "label": "Texture thickness (mm)",
    "help": "Min. 2mm",
    "required": true
   },
   {
    "id": "ep26",
    "type": "passfail",
    "label": "Visual inspection of texture application found satisfactory",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep27",
    "type": "passfail",
    "label": "Rectification in texture, if any, done in approved manner",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep28",
    "type": "passfail",
    "label": "Acrylic paint prepared as specified by manufacturer (dilution max. 40% water); viscosity 25-35 maintained and noted in register (mandatory)",
    "help": "Viscosity 25-35; dilution max. 40%",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep29",
    "type": "number",
    "label": "Paint viscosity",
    "help": "25-35",
    "required": true
   },
   {
    "id": "ep30",
    "type": "passfail",
    "label": "1st coat of acrylic paint applied as specified by manufacturer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep31",
    "type": "passfail",
    "label": "Min. 8 hrs gap maintained between 1st and 2nd coat",
    "help": "Min. 8 hrs",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep32",
    "type": "passfail",
    "label": "2nd coat of acrylic paint applied",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep33",
    "type": "passfail",
    "label": "3rd coat of acrylic paint applied if shade variation observed, as per EIC",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep34",
    "type": "section",
    "label": "C. Post Painting Procedures"
   },
   {
    "id": "ep35",
    "type": "passfail",
    "label": "Uniform surface texture satisfactory",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep36",
    "type": "passfail",
    "label": "No brush / roller marks",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep37",
    "type": "passfail",
    "label": "No dust / colour patches",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep38",
    "type": "passfail",
    "label": "No damp spots after painting",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep39",
    "type": "passfail",
    "label": "No shade variation",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep40",
    "type": "passfail",
    "label": "Paint stains cleaned from hand railing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep41",
    "type": "passfail",
    "label": "Paint stains cleaned from doors & door frames",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep42",
    "type": "passfail",
    "label": "Paint stains cleaned from tiling & skirting of staircase",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep43",
    "type": "passfail",
    "label": "Paint stains cleaned from windows including glass",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep44",
    "type": "passfail",
    "label": "Paint stains cleaned from M.S. grill",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ep45",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "ep46",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "ep47",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "ep48",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "ep49",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-external-repair-work-before-painting",
  "source": "External repair work before painting",
  "name": "External Repair Work Before Painting",
  "description": "Checks that external concrete surfaces are repaired, cleaned, aligned and leak-tested before painting starts.",
  "category": "Painting",
  "formatNo": "CLS/QE/QF-029 R0",
  "fields": [
   {
    "id": "x1",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "x2",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "x3",
    "type": "text",
    "label": "Floor level",
    "required": true
   },
   {
    "id": "x4",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "x5",
    "type": "section",
    "label": "Repair checks"
   },
   {
    "id": "x6",
    "type": "passfail",
    "label": "All tie-patti holes filled with CNS 50",
    "required": true,
    "weight": 1
   },
   {
    "id": "x7",
    "type": "passfail",
    "label": "Mismatched grooves repaired",
    "required": true,
    "weight": 1
   },
   {
    "id": "x8",
    "type": "passfail",
    "label": "Damaged drip moulds (pani patti) repaired",
    "required": true,
    "weight": 1
   },
   {
    "id": "x9",
    "type": "passfail",
    "label": "Cement slurry / concrete on external surface ground off",
    "required": true,
    "weight": 1
   },
   {
    "id": "x10",
    "type": "passfail",
    "label": "All major and minor honeycombs repaired as per procedure",
    "required": true,
    "weight": 2
   },
   {
    "id": "x11",
    "type": "passfail",
    "label": "All bracket holes and safety-net holes filled with CNS 50",
    "required": true,
    "weight": 1
   },
   {
    "id": "x12",
    "type": "passfail",
    "label": "Kicker joint coating treatment done for each floor",
    "required": true,
    "weight": 1
   },
   {
    "id": "x13",
    "type": "passfail",
    "label": "Leakage check with water pressure jet done at each floor",
    "required": true,
    "weight": 2
   },
   {
    "id": "x14",
    "type": "passfail",
    "label": "Slope of window sill (window box) maintained on external side",
    "required": true,
    "weight": 1
   },
   {
    "id": "x15",
    "type": "passfail",
    "label": "Edge treatment done",
    "required": true,
    "weight": 1
   },
   {
    "id": "x16",
    "type": "passfail",
    "label": "Walls checked for plumb / alignment",
    "required": true,
    "weight": 1
   },
   {
    "id": "x17",
    "type": "passfail",
    "label": "All elevation column lines and plumb checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "x18",
    "type": "passfail",
    "label": "Grease and oil on concrete surface and grooves removed completely",
    "required": true,
    "weight": 1
   },
   {
    "id": "x19",
    "type": "passfail",
    "label": "Drip mould repaired properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "x20",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "x21",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "x22",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "x23",
    "type": "signature",
    "label": "QC by Lodha-CM",
    "required": true
   },
   {
    "id": "x24",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-internal-painting-checklist",
  "source": "Internal painting",
  "name": "Internal Painting Checklist",
  "description": "Checks surface preparation, primer/putty coats, paint coats and post-painting finish and cleaning for internal painting.",
  "category": "Painting",
  "formatNo": "CLS/QE/QF-019 R0",
  "fields": [
   {
    "id": "ip1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "ip2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "ip3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "ip4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "ip5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "ip6",
    "type": "date",
    "label": "Date of Application",
    "required": true
   },
   {
    "id": "ip7",
    "type": "section",
    "label": "A. Pre Painting Procedures"
   },
   {
    "id": "ip8",
    "type": "passfail",
    "label": "All civil / electrical works completed and checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip9",
    "type": "passfail",
    "label": "Main doors provided with locking arrangement",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip10",
    "type": "passfail",
    "label": "Sample approved for brand, colour shade & texture by architect / concerned authority",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ip11",
    "type": "passfail",
    "label": "Shade card of paint manufacturer available for shade comparison",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip12",
    "type": "passfail",
    "label": "Quality of brush / roller checked as approved",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip13",
    "type": "passfail",
    "label": "Efflorescence removed from wall surface",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip14",
    "type": "passfail",
    "label": "Dirt and loose dust removed from wall surface by emery paper",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip15",
    "type": "passfail",
    "label": "Protection for flooring, doors, windows, glass and other accessories done as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip16",
    "type": "section",
    "label": "B. During Painting Procedures"
   },
   {
    "id": "ip17",
    "type": "passfail",
    "label": "Availability of all required raw materials checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip18",
    "type": "passfail",
    "label": "Papering of the surface done",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip19",
    "type": "passfail",
    "label": "Primer & putty prepared as specified by manufacturer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip20",
    "type": "passfail",
    "label": "1st coat of primer & putty applied as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip21",
    "type": "passfail",
    "label": "1st coat allowed to dry completely before 2nd coat",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip22",
    "type": "passfail",
    "label": "Cracks in surface filled with approved non-shrink material as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip23",
    "type": "passfail",
    "label": "2nd coat of primer & putty applied as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip24",
    "type": "passfail",
    "label": "Papering done after each putty coat, before primer application",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip25",
    "type": "passfail",
    "label": "Paint prepared as specified by manufacturer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip26",
    "type": "passfail",
    "label": "1st coat of paint applied as specified by manufacturer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip27",
    "type": "passfail",
    "label": "Touch-up with putty and papering done for undulations, if any, after 1st paint coat",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip28",
    "type": "passfail",
    "label": "2nd coat of paint applied after drying of 1st coat as specified by manufacturer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip29",
    "type": "passfail",
    "label": "3rd coat of paint applied if specified by architect",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip30",
    "type": "section",
    "label": "C. Post Painting Procedures"
   },
   {
    "id": "ip31",
    "type": "passfail",
    "label": "Uniform surface texture satisfactory",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip32",
    "type": "passfail",
    "label": "No brush / roller marks",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip33",
    "type": "passfail",
    "label": "No dust / colour patches",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip34",
    "type": "passfail",
    "label": "No damp spots after painting",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip35",
    "type": "passfail",
    "label": "No shade variation",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip36",
    "type": "passfail",
    "label": "Paint stains cleaned from sanitary wares",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip37",
    "type": "passfail",
    "label": "Paint stains cleaned from electrical switches / boards",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip38",
    "type": "passfail",
    "label": "Paint stains cleaned from doors & door frames",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip39",
    "type": "passfail",
    "label": "Paint stains cleaned from tiling & skirting",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip40",
    "type": "passfail",
    "label": "Paint stains cleaned from windows including glass",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip41",
    "type": "passfail",
    "label": "Paint stains cleaned from M.S. grill",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ip42",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "ip43",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "ip44",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "ip45",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "ip46",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-external-plastering-checklist",
  "source": "External Plaster",
  "name": "External Plastering Checklist",
  "description": "Checks surface preparation, mortar practice, coat thickness, grooves, drip moulds and curing for external plastering.",
  "category": "Plaster",
  "formatNo": "CLS/QE/QF-017 R0",
  "fields": [
   {
    "id": "e1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "e2",
    "type": "text",
    "label": "Inspection request no.",
    "required": true
   },
   {
    "id": "e3",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "e4",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "e5",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "e6",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "e7",
    "type": "date",
    "label": "Date of plastering",
    "required": true
   },
   {
    "id": "e8",
    "type": "section",
    "label": "A. Pre-plaster checks"
   },
   {
    "id": "e9",
    "type": "passfail",
    "label": "Surface dressing done where required with respect to line and plumb",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e10",
    "type": "passfail",
    "label": "Holes for plumbing / soil lines in duct checked with line from outside",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e11",
    "type": "passfail",
    "label": "Concrete surface hacked / bonding agent (e.g. hack-aid plast) applied",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e12",
    "type": "passfail",
    "label": "Surfaces to be plastered wetted 48 hours before plaster",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e13",
    "type": "passfail",
    "label": "Nails, binding wire, tie rods etc. removed from concrete surface and treated as specified",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e14",
    "type": "passfail",
    "label": "Waterproofing of all offsets, cornices and chajjas completed before external plastering",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e15",
    "type": "passfail",
    "label": "All masonry-RCC joints filled with rich mortar and treated with non-shrink mortar (e.g. CNS-50)",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e16",
    "type": "passfail",
    "label": "Chicken mesh / fibre mesh applied on RCC-masonry joints (horizontal and vertical)",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e17",
    "type": "passfail",
    "label": "Level pads (thiyas) taken at 6' c/c one day before plastering (less than length of aluminium patti)",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e18",
    "type": "passfail",
    "label": "Farma used for batching of sand for mortar",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e19",
    "type": "passfail",
    "label": "Double scaffolding used for external plastering (no holes in masonry permitted)",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e20",
    "type": "passfail",
    "label": "Dead walls treated with waterproofing chemical coat if specified",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e21",
    "type": "passfail",
    "label": "Hessian cloth / plastic sheet curtain over plaster for protection against sun / wind",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e22",
    "type": "passfail",
    "label": "Efflorescence, foreign material, oil patches and algae removed with wire brush",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e23",
    "type": "passfail",
    "label": "RCC / PCC coping for all sills and parapet tops completed",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e24",
    "type": "section",
    "label": "B. During plaster checks"
   },
   {
    "id": "e25",
    "type": "passfail",
    "label": "Mechanical mixer used for mixing mortar",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e26",
    "type": "passfail",
    "label": "Proper consistency maintained with optimum use of water",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e27",
    "type": "passfail",
    "label": "Tray used for mixing mortar and farma used for batching sand",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e28",
    "type": "passfail",
    "label": "Plaster thickness maintained as per specification in two coats",
    "required": true,
    "weight": 2,
    "help": "15 mm / 8 mm"
   },
   {
    "id": "e29",
    "type": "number",
    "label": "Plaster thickness - 1st coat (mm)",
    "help": "15 mm"
   },
   {
    "id": "e30",
    "type": "number",
    "label": "Plaster thickness - 2nd coat (mm)",
    "help": "8 mm"
   },
   {
    "id": "e31",
    "type": "passfail",
    "label": "Third coat done if thickness exceeds allowable limit, roughened and cured for 3 days",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e32",
    "type": "passfail",
    "label": "3 days curing done before 2nd coat over 1st coat",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e33",
    "type": "passfail",
    "label": "Mortar used within 90 minutes of preparation",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e34",
    "type": "passfail",
    "label": "Use of dry cement restricted to finishing of edges",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e35",
    "type": "passfail",
    "label": "Line, level and offset of windows, isolated beams and other architectural features checked",
    "required": true,
    "weight": 2,
    "help": "5 mm"
   },
   {
    "id": "e36",
    "type": "passfail",
    "label": "Plaster joints kept at centre of RCC member",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e37",
    "type": "passfail",
    "label": "Horizontal plaster joints treated with cement slurry",
    "required": true,
    "weight": 1
   },
   {
    "id": "e38",
    "type": "passfail",
    "label": "Parapet inside plaster kept continuous over parapet top to merge with external plaster without joint",
    "required": true,
    "weight": 1
   },
   {
    "id": "e39",
    "type": "passfail",
    "label": "Drip mould (panipatti) provided at required locations",
    "required": true,
    "weight": 1
   },
   {
    "id": "e40",
    "type": "passfail",
    "label": "Depth and width of ornamental grooves maintained if specified",
    "required": true,
    "weight": 1,
    "help": "2 mm"
   },
   {
    "id": "e41",
    "type": "passfail",
    "label": "7 days curing done after 2nd coat",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e42",
    "type": "passfail",
    "label": "Plastered surface roughened where tiles are to be fixed later",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e43",
    "type": "section",
    "label": "C. Post-plaster checks"
   },
   {
    "id": "e44",
    "type": "passfail",
    "label": "Plastered surface cured for 7 days",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e45",
    "type": "passfail",
    "label": "All surfaces cleaned after day's work including removal of nails and line dori",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e46",
    "type": "passfail",
    "label": "Date displayed for monitoring curing",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "e47",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "e48",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "e49",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "e50",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "e51",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-internal-gypsum-plastering-checklist",
  "source": "Gypsum",
  "name": "Internal Gypsum Plastering Checklist",
  "description": "Checks surface preparation, back coat, bonding agent, mesh, plaster thickness, level pads and surface flatness for internal gypsum plaster.",
  "category": "Plaster",
  "formatNo": "CLS/QE/QF-022 R0",
  "fields": [
   {
    "id": "gp1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "gp2",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "gp3",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "gp4",
    "type": "date",
    "label": "Date of Application",
    "required": true
   },
   {
    "id": "gp5",
    "type": "section",
    "label": "Pre Plaster Checks"
   },
   {
    "id": "gp6",
    "type": "passfail",
    "label": "String / wire passed through concealed electrical lines checked before plastering",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp7",
    "type": "passfail",
    "label": "Electrical / plumbing lines and modular box fittings completed with respect to finished surface before plastering",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp8",
    "type": "passfail",
    "label": "Tie rod / tie pin holes, pipes and PVC caps removed and filled with non-shrink material (e.g. CNS-50)",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp9",
    "type": "passfail",
    "label": "Back coat sand plastering done for gypsum plaster if thickness is more than 15mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp10",
    "type": "passfail",
    "label": "Back coat sand plastering done in layers of 15mm for thickness more than 15mm",
    "help": "15mm layers",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp11",
    "type": "passfail",
    "label": "Bonding agent (e.g. Bond-It) applied on concrete surface",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp12",
    "type": "passfail",
    "label": "Surface dressing, if required, done with respect to line & plumb",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp13",
    "type": "passfail",
    "label": "Chicken mesh and bonding agent applied on back side of level pads",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp14",
    "type": "passfail",
    "label": "Leakages, if observed, treated before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp15",
    "type": "passfail",
    "label": "Nails, binding wire, masking tape etc. removed from concrete surface",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp16",
    "type": "passfail",
    "label": "All RCC & masonry joints and chased areas treated with non-shrink mortar (e.g. CNS-50)",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp17",
    "type": "passfail",
    "label": "Chicken mesh / fibre mesh applied on RCC-masonry joints (horizontal and vertical) and over rendering on plumbing & electrical chases",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp18",
    "type": "passfail",
    "label": "All electrical boxes protected by plastic sheet",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp19",
    "type": "passfail",
    "label": "Room dimensions checked as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp20",
    "type": "section",
    "label": "During Plaster Checks"
   },
   {
    "id": "gp21",
    "type": "passfail",
    "label": "Level pad marking done as per line & plumb",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp22",
    "type": "passfail",
    "label": "Thickness of plaster maintained as per specification",
    "help": "As per material spec. (15mm)",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp23",
    "type": "number",
    "label": "Plaster thickness (mm)",
    "required": true
   },
   {
    "id": "gp24",
    "type": "passfail",
    "label": "Gypsum application started within bonding agent application time specification",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp25",
    "type": "passfail",
    "label": "Proper consistency maintained with optimum use of water",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp26",
    "type": "passfail",
    "label": "Gypsum applied within 15 minutes of water addition",
    "help": "Within 15 minutes",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp27",
    "type": "passfail",
    "label": "All level pads (tikki) checked for right angles (3-4-5 method)",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp28",
    "type": "passfail",
    "label": "Level and offset distance of beam soffits, window sills, jambs etc. checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp29",
    "type": "passfail",
    "label": "Plaster cut for skirting at required level in straight line (1 ft height)",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp30",
    "type": "passfail",
    "label": "Plaster checked for unevenness / undulations on walls & ceiling with line dori & aluminium patti",
    "required": true,
    "weight": 2
   },
   {
    "id": "gp31",
    "type": "section",
    "label": "Post Plaster Checks"
   },
   {
    "id": "gp32",
    "type": "passfail",
    "label": "All cleaning work done after the day's work",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp33",
    "type": "passfail",
    "label": "All lines, levels and corners checked as per drawing",
    "required": true,
    "weight": 1
   },
   {
    "id": "gp34",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "gp35",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "gp36",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "gp37",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "gp38",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-internal-plastering-checklist",
  "source": "INternal Plaster",
  "name": "Internal Plastering Checklist",
  "description": "Checks surface preparation, plastering workmanship, line/level/thickness and curing for internal plaster.",
  "category": "Plaster",
  "formatNo": "CLS/QE/QF-016 R0",
  "fields": [
   {
    "id": "p1",
    "type": "text",
    "label": "Inspection request no."
   },
   {
    "id": "p2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "p3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "p4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "p5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "p6",
    "type": "date",
    "label": "Date of work",
    "required": true
   },
   {
    "id": "p7",
    "type": "section",
    "label": "A. Pre-plaster checks"
   },
   {
    "id": "p8",
    "type": "passfail",
    "label": "String / wire passed through concealed electrical lines checked before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "p9",
    "type": "passfail",
    "label": "Electrical / plumbing lines and modular box fittings completed with respect to finished surface before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "p10",
    "type": "passfail",
    "label": "Concrete surface hacked / bonding agent (e.g. Hack-Aid Plast) applied",
    "required": true,
    "weight": 1
   },
   {
    "id": "p11",
    "type": "passfail",
    "label": "Surfaces to be plastered wetted 48 hours before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "p12",
    "type": "passfail",
    "label": "Surface dressing done where required with respect to line and plumb",
    "required": true,
    "weight": 1
   },
   {
    "id": "p13",
    "type": "passfail",
    "label": "Pharma used for batching of sand for mortar",
    "required": true,
    "weight": 1
   },
   {
    "id": "p14",
    "type": "passfail",
    "label": "Leakages, if observed, treated before plastering",
    "required": true,
    "weight": 1
   },
   {
    "id": "p15",
    "type": "passfail",
    "label": "Nails, binding wire, masking tape etc. removed from concrete surface",
    "required": true,
    "weight": 1
   },
   {
    "id": "p16",
    "type": "passfail",
    "label": "All RCC-masonry joints and chased areas treated with non-shrink mortar (e.g. CNS 50)",
    "required": true,
    "weight": 1
   },
   {
    "id": "p17",
    "type": "passfail",
    "label": "Chicken mesh applied on RCC-masonry joints (horizontal and vertical) and over rendering on plumbing / electrical chases",
    "required": true,
    "weight": 1
   },
   {
    "id": "p18",
    "type": "passfail",
    "label": "All electrical boxes protected with plastic sheet",
    "required": true,
    "weight": 1
   },
   {
    "id": "p19",
    "type": "section",
    "label": "B. During plaster checks"
   },
   {
    "id": "p20",
    "type": "passfail",
    "label": "Peg marking done as per line and plumb",
    "required": true,
    "weight": 1
   },
   {
    "id": "p21",
    "type": "passfail",
    "label": "Plaster thickness maintained as per specification",
    "help": "15 mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "p22",
    "type": "number",
    "label": "Measured plaster thickness (mm)",
    "help": "As per specification (15 mm)",
    "required": true
   },
   {
    "id": "p23",
    "type": "passfail",
    "label": "Back coat done where thickness exceeds allowable limit",
    "required": true,
    "weight": 1
   },
   {
    "id": "p24",
    "type": "passfail",
    "label": "Proper consistency maintained with optimum use of water",
    "required": true,
    "weight": 1
   },
   {
    "id": "p25",
    "type": "passfail",
    "label": "Tray used for mixing mortar and pharma for batching sand",
    "required": true,
    "weight": 1
   },
   {
    "id": "p26",
    "type": "passfail",
    "label": "Mortar used within 90 minutes of preparation",
    "required": true,
    "weight": 1
   },
   {
    "id": "p27",
    "type": "passfail",
    "label": "All corners checked for right angle (3-4-5 method)",
    "required": true,
    "weight": 1
   },
   {
    "id": "p28",
    "type": "passfail",
    "label": "Level and offset distance of beam soffits, window sills, jambs etc. checked",
    "required": true,
    "weight": 1
   },
   {
    "id": "p29",
    "type": "passfail",
    "label": "Plaster / gypsum plaster cut for skirting at required level in a straight line",
    "required": true,
    "weight": 1
   },
   {
    "id": "p30",
    "type": "passfail",
    "label": "Plaster surface (walls and ceiling) checked for unevenness / undulation with line dori and aluminium patti",
    "required": true,
    "weight": 1
   },
   {
    "id": "p31",
    "type": "passfail",
    "label": "Plaster surface roughened wherever required",
    "required": true,
    "weight": 1
   },
   {
    "id": "p32",
    "type": "section",
    "label": "C. Post plaster checks"
   },
   {
    "id": "p33",
    "type": "passfail",
    "label": "Curing of plastered surface done for the required period",
    "required": true,
    "weight": 1
   },
   {
    "id": "p34",
    "type": "passfail",
    "label": "Cleaning done after the day's work",
    "required": true,
    "weight": 1
   },
   {
    "id": "p35",
    "type": "passfail",
    "label": "Date displayed for monitoring curing",
    "required": true,
    "weight": 1
   },
   {
    "id": "p36",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "p37",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "p38",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "p39",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "p40",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-clearance-for-external-bracket-removal",
  "source": "External Bracket Clearance",
  "name": "Clearance for External Bracket Removal",
  "description": "Confirms external facade repairs, alignment and survey of verticality are complete before external brackets are removed.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/QF-028 R0",
  "fields": [
   {
    "id": "e1",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "e2",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "e3",
    "type": "text",
    "label": "Floor level",
    "required": true
   },
   {
    "id": "e4",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "e5",
    "type": "section",
    "label": "Clearance checks"
   },
   {
    "id": "e6",
    "type": "passfail",
    "label": "All major and minor honeycombing repaired and complete",
    "required": true,
    "weight": 2
   },
   {
    "id": "e7",
    "type": "passfail",
    "label": "All kicker-level joints checked and repaired where offset observed",
    "required": true,
    "weight": 1
   },
   {
    "id": "e8",
    "type": "passfail",
    "label": "All bulging / dubbed-in areas repaired as per approved methodology",
    "required": true,
    "weight": 1
   },
   {
    "id": "e9",
    "type": "passfail",
    "label": "All tie-patti / rod holes plugged as per approved methodology and material",
    "required": true,
    "weight": 1
   },
   {
    "id": "e10",
    "type": "passfail",
    "label": "All chajjas / elevation features checked against drawing for level and alignment",
    "required": true,
    "weight": 1
   },
   {
    "id": "e11",
    "type": "passfail",
    "label": "All external grooves and drip moulds repaired as per drawing with approved material and methodology",
    "required": true,
    "weight": 1
   },
   {
    "id": "e12",
    "type": "passfail",
    "label": "All corners and edges checked for plumb and alignment",
    "required": true,
    "weight": 1
   },
   {
    "id": "e13",
    "type": "passfail",
    "label": "Survey of external corners and elevation features done for verticality and alignment; deviation of 5-floor set noted and submitted to survey dept.",
    "required": true,
    "weight": 2
   },
   {
    "id": "e14",
    "type": "passfail",
    "label": "All verticality / elevation-feature deviations noted in the survey rectified before external painting or as demanded by Lodha",
    "help": "As agreed: before external painting or as demanded by Lodha",
    "required": true,
    "weight": 1
   },
   {
    "id": "e15",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "e16",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "e17",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "e18",
    "type": "signature",
    "label": "QC by Lodha-CM",
    "required": true
   },
   {
    "id": "e19",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   },
   {
    "id": "e20",
    "type": "signature",
    "label": "Project Co-ordination Dept.",
    "required": true
   },
   {
    "id": "e21",
    "type": "signature",
    "label": "MEP Department",
    "required": true
   }
  ]
 },
 {
  "id": "cl-clearance-for-tying-column-wall-reinforc",
  "source": "Reinforcement Tying clearance",
  "name": "Clearance for Tying Column / Wall Reinforcement",
  "description": "Confirms slab curing, laitance removal, survey and cleaning are complete before column/wall reinforcement tying begins.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/QF-025 R0",
  "fields": [
   {
    "id": "t1",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "t2",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "t3",
    "type": "text",
    "label": "Level",
    "required": true
   },
   {
    "id": "t4",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "t5",
    "type": "text",
    "label": "Source"
   },
   {
    "id": "t6",
    "type": "text",
    "label": "Grade",
    "required": true
   },
   {
    "id": "t7",
    "type": "text",
    "label": "Quantity (cum)"
   },
   {
    "id": "t8",
    "type": "date",
    "label": "Date of slab casting",
    "required": true
   },
   {
    "id": "t9",
    "type": "text",
    "label": "Time of slab casting end"
   },
   {
    "id": "t10",
    "type": "text",
    "label": "Floor of slab casting",
    "required": true
   },
   {
    "id": "t11",
    "type": "section",
    "label": "Clearance checks"
   },
   {
    "id": "t12",
    "type": "passfail",
    "label": "Slab properly cured with water (ponding)",
    "required": true,
    "weight": 2
   },
   {
    "id": "t13",
    "type": "passfail",
    "label": "Curing compound application started / completed",
    "required": true,
    "weight": 1
   },
   {
    "id": "t14",
    "type": "passfail",
    "label": "Laitance removed properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "t15",
    "type": "passfail",
    "label": "Survey marking done as per drawings",
    "required": true,
    "weight": 2
   },
   {
    "id": "t16",
    "type": "passfail",
    "label": "Necessary repair work started / completed",
    "required": true,
    "weight": 1
   },
   {
    "id": "t17",
    "type": "passfail",
    "label": "Reinforcement cleaned properly",
    "required": true,
    "weight": 2
   },
   {
    "id": "t18",
    "type": "passfail",
    "label": "Slab top level submitted",
    "required": true,
    "weight": 1
   },
   {
    "id": "t19",
    "type": "passfail",
    "label": "Slab as-built survey done and submitted",
    "required": true,
    "weight": 1
   },
   {
    "id": "t20",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "t21",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "t22",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "t23",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "t24",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-gypsum-work-clearance",
  "source": "Gypsum Clearance",
  "name": "Gypsum Work Clearance",
  "description": "Clearance before gypsum work: block wall line/plumb, lintel levels, door and lift openings, MEP filling and door anchoring.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/QF-034 R0",
  "fields": [
   {
    "id": "g1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "g2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "g3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "g4",
    "type": "text",
    "label": "Floor / Level",
    "required": true
   },
   {
    "id": "g5",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "g6",
    "type": "section",
    "label": "Clearance to gypsum work"
   },
   {
    "id": "g7",
    "type": "passfail",
    "label": "All block walls in line, plumb and right angle; jointing, cleaning etc. satisfactory",
    "required": true,
    "weight": 2,
    "help": "Nil"
   },
   {
    "id": "g8",
    "type": "passfail",
    "label": "Door and window lintel level checked with respect to 1 m marking provided in lift lobby by CM",
    "required": true,
    "weight": 2,
    "help": "Only 5 mm allowed on either side"
   },
   {
    "id": "g9",
    "type": "passfail",
    "label": "Door opening size as per architect drawing (width, diagonal, height)",
    "required": true,
    "weight": 1
   },
   {
    "id": "g10",
    "type": "passfail",
    "label": "Utility door opening checked for width, diagonal, height",
    "required": true,
    "weight": 1
   },
   {
    "id": "g11",
    "type": "passfail",
    "label": "All lintels checked for bulging, honeycombing etc.",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "g12",
    "type": "passfail",
    "label": "Utility area cleaned and rendered for any deviations",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "g13",
    "type": "passfail",
    "label": "Lift opening and staircase door fixed in width and height",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "g14",
    "type": "passfail",
    "label": "MEP electrical zari (chase) filling done properly",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "g15",
    "type": "passfail",
    "label": "Door anchoring done properly and in concrete only",
    "required": true,
    "weight": 2,
    "help": "Nil"
   },
   {
    "id": "g16",
    "type": "passfail",
    "label": "Door frame gap filled properly",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "g17",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "g18",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "g19",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "g20",
    "type": "signature",
    "label": "QC by Lodha CM",
    "required": true
   },
   {
    "id": "g21",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   },
   {
    "id": "g22",
    "type": "signature",
    "label": "Project Finishing Dept.",
    "required": true
   },
   {
    "id": "g23",
    "type": "signature",
    "label": "MEP Department",
    "required": true
   }
  ]
 },
 {
  "id": "cl-masonry-work-clearance",
  "source": "Masonry Clearance",
  "name": "Masonry Work Clearance",
  "description": "Clearance before masonry: slab levels, leak/ponding tests, repairs, tie-hole sealing, MEP sleeves, plumb, lintels, openings and sunken levels.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/QF-027 R1",
  "fields": [
   {
    "id": "m1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "m2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "m3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "m4",
    "type": "text",
    "label": "Floor / Level",
    "required": true
   },
   {
    "id": "m5",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "m6",
    "type": "section",
    "label": "Clearance to masonry work"
   },
   {
    "id": "m7",
    "type": "passfail",
    "label": "Slab top level ensured and submitted",
    "required": true,
    "weight": 2,
    "help": "+10 / -6 mm"
   },
   {
    "id": "m8",
    "type": "passfail",
    "label": "All leakages rectified and ponding test done with no leakage in any zone; construction joint leakage testing satisfactory",
    "required": true,
    "weight": 3,
    "help": "Nil"
   },
   {
    "id": "m9",
    "type": "passfail",
    "label": "All repair work (wherever deviation found) done as per approved methodology; all post-pour observations closed",
    "required": true,
    "weight": 2
   },
   {
    "id": "m10",
    "type": "passfail",
    "label": "All netting hooks cut below 25 mm and grouted with CNS-50 as per approved methodology",
    "required": true,
    "weight": 1
   },
   {
    "id": "m11",
    "type": "passfail",
    "label": "All tie patti / rods sealed with approved grout, leakage test done and report submitted",
    "required": true,
    "weight": 2
   },
   {
    "id": "m12",
    "type": "passfail",
    "label": "Lift verticality of floor checked and deviation rectified",
    "required": true,
    "weight": 2
   },
   {
    "id": "m13",
    "type": "passfail",
    "label": "MEP sleeve, groove and cut-out position and dimension checked by MEP department and signed",
    "required": true,
    "weight": 1,
    "help": "±5 mm"
   },
   {
    "id": "m14",
    "type": "passfail",
    "label": "All columns and shear walls checked for plumb",
    "required": true,
    "weight": 2
   },
   {
    "id": "m15",
    "type": "passfail",
    "label": "Right angle of corners checked",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m16",
    "type": "passfail",
    "label": "All columns and walls in line",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m17",
    "type": "passfail",
    "label": "One-metre marking provided by CM team in lift lobby",
    "required": true,
    "weight": 1
   },
   {
    "id": "m18",
    "type": "passfail",
    "label": "All door lintel / drop beam levels as per architectural drawing",
    "required": true,
    "weight": 1,
    "help": "±5 mm"
   },
   {
    "id": "m19",
    "type": "passfail",
    "label": "All window dimensions as per architectural drawing (height, width, diagonal)",
    "required": true,
    "weight": 1
   },
   {
    "id": "m20",
    "type": "passfail",
    "label": "Staircase column plumb rectified and ceiling grinding done",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m21",
    "type": "passfail",
    "label": "Staircase riser and tread as per architectural drawing",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m22",
    "type": "passfail",
    "label": "Slab undulations verified randomly (level sheet)",
    "required": true,
    "weight": 1,
    "help": "±2 mm"
   },
   {
    "id": "m23",
    "type": "passfail",
    "label": "Window chajja drip mould repaired properly",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m24",
    "type": "passfail",
    "label": "Sunken level as per drawing verified",
    "required": true,
    "weight": 2,
    "help": "Min. 65 mm"
   },
   {
    "id": "m25",
    "type": "passfail",
    "label": "Staircase area construction joint rectification done",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m26",
    "type": "passfail",
    "label": "Pin holes in all duct areas rendered, filled and finished properly",
    "required": true,
    "weight": 1,
    "help": "Nil"
   },
   {
    "id": "m27",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "m28",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "m29",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "m30",
    "type": "signature",
    "label": "QC by Lodha CM",
    "required": true
   },
   {
    "id": "m31",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   },
   {
    "id": "m32",
    "type": "signature",
    "label": "Project Finishing Dept.",
    "required": true
   },
   {
    "id": "m33",
    "type": "signature",
    "label": "MEP Department",
    "required": true
   }
  ]
 },
 {
  "id": "cl-material-approval-submittal-mas",
  "source": "Material Approval Submittal(MAS)",
  "name": "Material Approval Submittal (MAS)",
  "description": "Captures a contractor's material submittal (one item per form) with references, manufacturer and delivery details, and records Lodha/consultant review and approval status code.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/DF-005 Rev-0",
  "fields": [
   {
    "id": "ma1",
    "type": "text",
    "label": "Contract Ref."
   },
   {
    "id": "ma2",
    "type": "text",
    "label": "MAS No.",
    "required": true
   },
   {
    "id": "ma3",
    "type": "text",
    "label": "Contractor",
    "required": true
   },
   {
    "id": "ma4",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "ma5",
    "type": "select",
    "label": "Discipline",
    "required": true,
    "options": [
     "Architectural",
     "Structural",
     "HVAC",
     "Electrical",
     "Plumbing",
     "Facade",
     "Others"
    ]
   },
   {
    "id": "ma6",
    "type": "section",
    "label": "Material Details (one item only per form)"
   },
   {
    "id": "ma7",
    "type": "textarea",
    "label": "Item description",
    "required": true
   },
   {
    "id": "ma8",
    "type": "text",
    "label": "Name of material",
    "required": true
   },
   {
    "id": "ma9",
    "type": "select",
    "label": "Submission type",
    "required": true,
    "options": [
     "As per specifications",
     "Alternate submission"
    ]
   },
   {
    "id": "ma10",
    "type": "yesno",
    "label": "Relevant technical literature, current test certificates and samples attached",
    "required": true
   },
   {
    "id": "ma11",
    "type": "textarea",
    "label": "Elements of contractual non-compliance in this submittal",
    "help": "Highlight any non-compliance"
   },
   {
    "id": "ma12",
    "type": "section",
    "label": "References"
   },
   {
    "id": "ma13",
    "type": "text",
    "label": "Drawing Ref."
   },
   {
    "id": "ma14",
    "type": "text",
    "label": "Specification Ref."
   },
   {
    "id": "ma15",
    "type": "text",
    "label": "BOQ Ref."
   },
   {
    "id": "ma16",
    "type": "text",
    "label": "Indian / International Standards Ref."
   },
   {
    "id": "ma17",
    "type": "multiselect",
    "label": "Applicable submittals planned",
    "options": [
     "O & M Manual",
     "Training Manual",
     "Specified / recommended spare parts",
     "Warranties and Guarantees"
    ]
   },
   {
    "id": "ma18",
    "type": "date",
    "label": "Planned date for applicable submittals",
    "required": false
   },
   {
    "id": "ma19",
    "type": "section",
    "label": "Manufacturer / Supplier"
   },
   {
    "id": "ma20",
    "type": "text",
    "label": "Company Name",
    "required": true
   },
   {
    "id": "ma21",
    "type": "textarea",
    "label": "Address"
   },
   {
    "id": "ma22",
    "type": "yesno",
    "label": "Locally manufactured"
   },
   {
    "id": "ma23",
    "type": "text",
    "label": "Production period"
   },
   {
    "id": "ma24",
    "type": "text",
    "label": "Delivery ex-works"
   },
   {
    "id": "ma25",
    "type": "text",
    "label": "Total delivery time"
   },
   {
    "id": "ma26",
    "type": "text",
    "label": "Local agent"
   },
   {
    "id": "ma27",
    "type": "section",
    "label": "Programme"
   },
   {
    "id": "ma28",
    "type": "date",
    "label": "Date required on site",
    "required": false
   },
   {
    "id": "ma29",
    "type": "date",
    "label": "Expected date of arrival on site",
    "required": false
   },
   {
    "id": "ma30",
    "type": "section",
    "label": "Review & Approval"
   },
   {
    "id": "ma31",
    "type": "textarea",
    "label": "Lodha Engineer's comments"
   },
   {
    "id": "ma32",
    "type": "textarea",
    "label": "Consultant's comments"
   },
   {
    "id": "ma33",
    "type": "select",
    "label": "Status code",
    "required": true,
    "options": [
     "Code 1 - Work may proceed",
     "Code 2 - Conditionally approved; work may proceed and resubmit incorporating comments",
     "Code 3 - Revise & resubmit; work may not proceed",
     "Code 4 - For information and records only; work may proceed"
    ]
   },
   {
    "id": "ma34",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "ma35",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "ma36",
    "type": "signature",
    "label": "Contractor's Authorized Signature",
    "required": true
   },
   {
    "id": "ma37",
    "type": "signature",
    "label": "Design",
    "required": false
   },
   {
    "id": "ma38",
    "type": "signature",
    "label": "Construction Mgmt (Civil)",
    "required": false
   },
   {
    "id": "ma39",
    "type": "signature",
    "label": "Construction Mgmt (MEP)",
    "required": false
   },
   {
    "id": "ma40",
    "type": "signature",
    "label": "Construction Mgmt (Facade)",
    "required": false
   },
   {
    "id": "ma41",
    "type": "signature",
    "label": "QA/QC",
    "required": true
   },
   {
    "id": "ma42",
    "type": "signature",
    "label": "Co-ordination - QE",
    "required": false
   },
   {
    "id": "ma43",
    "type": "signature",
    "label": "Co-ordination - CM",
    "required": false
   },
   {
    "id": "ma44",
    "type": "signature",
    "label": "Co-ordination - Commercial/Contracts",
    "required": false
   },
   {
    "id": "ma45",
    "type": "signature",
    "label": "Co-ordination - Store",
    "required": false
   },
   {
    "id": "ma46",
    "type": "signature",
    "label": "Consultant - Architect",
    "required": false
   },
   {
    "id": "ma47",
    "type": "signature",
    "label": "Consultant - RCC Consultant",
    "required": false
   },
   {
    "id": "ma48",
    "type": "signature",
    "label": "Vice President",
    "required": true
   }
  ]
 },
 {
  "id": "cl-material-inspection-request-mir",
  "source": "Material Inspection Request (MIR)",
  "name": "Material Inspection Request (MIR)",
  "description": "Request for inspection and approval of materials/equipment delivered to site, with Lodha and consultant review and a status code.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/DF-010 Rev-0",
  "fields": [
   {
    "id": "r1",
    "type": "section",
    "label": "Request details"
   },
   {
    "id": "r2",
    "type": "text",
    "label": "Contract ref."
   },
   {
    "id": "r3",
    "type": "text",
    "label": "MIR no.",
    "required": true
   },
   {
    "id": "r4",
    "type": "text",
    "label": "Contractor",
    "required": true
   },
   {
    "id": "r5",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "r6",
    "type": "select",
    "label": "Discipline",
    "options": [
     "Architectural",
     "Structural",
     "HVAC",
     "Electrical",
     "Plumbing",
     "Facade",
     "Others"
    ],
    "required": true
   },
   {
    "id": "r7",
    "type": "textarea",
    "label": "Material description",
    "required": true
   },
   {
    "id": "r8",
    "type": "text",
    "label": "Material / equipment",
    "required": true
   },
   {
    "id": "r9",
    "type": "text",
    "label": "Material submittal reference",
    "required": true
   },
   {
    "id": "r10",
    "type": "text",
    "label": "Manufacturer",
    "required": true
   },
   {
    "id": "r11",
    "type": "text",
    "label": "Supplier"
   },
   {
    "id": "r12",
    "type": "text",
    "label": "Storage location"
   },
   {
    "id": "r13",
    "type": "textarea",
    "label": "Relevant documents attached"
   },
   {
    "id": "r14",
    "type": "text",
    "label": "Quantity of material",
    "required": true
   },
   {
    "id": "r15",
    "type": "section",
    "label": "Review"
   },
   {
    "id": "r16",
    "type": "textarea",
    "label": "Lodha engineer's comments"
   },
   {
    "id": "r17",
    "type": "textarea",
    "label": "Consultant's comments (Architect / RCC consultant)"
   },
   {
    "id": "r18",
    "type": "select",
    "label": "Status code",
    "options": [
     "Code 1 - Work may proceed",
     "Code 2 - Conditionally approved; work may proceed, resubmit incorporating comments",
     "Code 3 - Revise & resubmit; work may not proceed",
     "Code 4 - For information and records only; work may proceed"
    ],
    "required": true
   },
   {
    "id": "r19",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "r20",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "r21",
    "type": "signature",
    "label": "Contractor's authorised signatory",
    "required": true
   },
   {
    "id": "r22",
    "type": "signature",
    "label": "Contractor QA/QC Engineer",
    "required": true
   },
   {
    "id": "r23",
    "type": "signature",
    "label": "Lodha Con. Mgmt.",
    "required": true
   },
   {
    "id": "r24",
    "type": "signature",
    "label": "Lodha QA/QC",
    "required": true
   }
  ]
 },
 {
  "id": "cl-work-inspection-request-wir",
  "source": "Work Inspection Request (WIR)",
  "name": "Work Inspection Request (WIR)",
  "description": "Raises a contractor request for inspection of completed work and records the Lodha/consultant response and approval status code.",
  "category": "Requests & Approvals",
  "formatNo": "CLS/QE/DF-001 Rev-0",
  "fields": [
   {
    "id": "wi1",
    "type": "text",
    "label": "Project Name",
    "required": true
   },
   {
    "id": "wi2",
    "type": "text",
    "label": "WIR No.",
    "help": "WIR/CLS/...",
    "required": true
   },
   {
    "id": "wi3",
    "type": "text",
    "label": "Contractor Name",
    "required": true
   },
   {
    "id": "wi4",
    "type": "date",
    "label": "Date",
    "required": true
   },
   {
    "id": "wi5",
    "type": "text",
    "label": "Time"
   },
   {
    "id": "wi6",
    "type": "select",
    "label": "Category of works",
    "required": true,
    "options": [
     "Civil",
     "Finishing",
     "HVAC",
     "Electrical",
     "Plumbing",
     "Others"
    ]
   },
   {
    "id": "wi7",
    "type": "date",
    "label": "Inspection request submitted on",
    "required": true
   },
   {
    "id": "wi8",
    "type": "date",
    "label": "Work ready for inspection at site on",
    "required": true
   },
   {
    "id": "wi9",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "wi10",
    "type": "text",
    "label": "Approx. quantity"
   },
   {
    "id": "wi11",
    "type": "text",
    "label": "Drawing Ref. No."
   },
   {
    "id": "wi12",
    "type": "textarea",
    "label": "Job description",
    "required": true
   },
   {
    "id": "wi13",
    "type": "text",
    "label": "Work checked by (on part of contractor)",
    "required": true
   },
   {
    "id": "wi14",
    "type": "multiselect",
    "label": "Attached documents",
    "options": [
     "Method Statement",
     "Drawing",
     "QC Cards / Checklist",
     "Consultant Checking Report",
     "Other"
    ]
   },
   {
    "id": "wi15",
    "type": "section",
    "label": "Review"
   },
   {
    "id": "wi16",
    "type": "textarea",
    "label": "Lodha Engineer's / Consultant's comments"
   },
   {
    "id": "wi17",
    "type": "select",
    "label": "Status code",
    "required": true,
    "options": [
     "Code 1 - Work may proceed",
     "Code 2 - Conditionally approved; work may proceed after rectifying observations",
     "Code 3 - Revise & resubmit; work may not proceed",
     "Code 4 - For information and records only; work may proceed"
    ]
   },
   {
    "id": "wi18",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "wi19",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "wi20",
    "type": "signature",
    "label": "Submitted by (Contractor)",
    "required": true
   },
   {
    "id": "wi21",
    "type": "signature",
    "label": "Site Engineer",
    "required": true
   },
   {
    "id": "wi22",
    "type": "signature",
    "label": "QE Engineer",
    "required": true
   },
   {
    "id": "wi23",
    "type": "signature",
    "label": "Project In-charge",
    "required": true
   },
   {
    "id": "wi24",
    "type": "signature",
    "label": "Received by (Contractor)",
    "required": true
   }
  ]
 },
 {
  "id": "cl-permit-to-strike-formwork-de-shuttering",
  "source": "De-shuttering format",
  "name": "Permit to Strike Formwork (De-shuttering)",
  "description": "Verifies concrete age, achieved strength and propping criteria before formwork is stripped.",
  "category": "Structure",
  "formatNo": "CLS/QE/QF-006 R1",
  "fields": [
   {
    "id": "d1",
    "type": "text",
    "label": "Inspection request no."
   },
   {
    "id": "d2",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "d3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "d4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "d5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "d6",
    "type": "text",
    "label": "Zone"
   },
   {
    "id": "d7",
    "type": "text",
    "label": "Source of concrete",
    "required": true
   },
   {
    "id": "d8",
    "type": "text",
    "label": "Grade of concrete",
    "required": true
   },
   {
    "id": "d9",
    "type": "text",
    "label": "Quantity (cum)"
   },
   {
    "id": "d10",
    "type": "date",
    "label": "Date of casting",
    "required": true
   },
   {
    "id": "d11",
    "type": "text",
    "label": "Time of casting",
    "required": true
   },
   {
    "id": "d12",
    "type": "text",
    "label": "Structural member",
    "required": true
   },
   {
    "id": "d13",
    "type": "select",
    "label": "Floor stage being stripped",
    "required": true,
    "options": [
     "Floor-0: 100% props with prop head",
     "Floor-1: 100% props with prop head till 10 days",
     "Floor-2: back props with MS props as per drawing",
     "Floor-3: back props with MS props as per drawing"
    ]
   },
   {
    "id": "d14",
    "type": "section",
    "label": "Strength verification"
   },
   {
    "id": "d15",
    "type": "date",
    "label": "Date of testing",
    "required": true
   },
   {
    "id": "d16",
    "type": "number",
    "label": "Age of concrete (days)",
    "required": true
   },
   {
    "id": "d17",
    "type": "number",
    "label": "Average compressive strength (N/mm²)",
    "required": true
   },
   {
    "id": "d18",
    "type": "number",
    "label": "% strength achieved",
    "required": true
   },
   {
    "id": "d19",
    "type": "section",
    "label": "Stripping criteria"
   },
   {
    "id": "d20",
    "type": "passfail",
    "label": "Props retained / back-propping provided as per stage and design drawing",
    "help": "Floor-0/1: 100% props with prop head (Floor-1 till 10 days); Floor-2/3: back props with MS props as per drawing (11 nos.)",
    "required": true,
    "weight": 3
   },
   {
    "id": "d21",
    "type": "passfail",
    "label": "Back props removed only after 100% strength achieved or 17 days, whichever is later",
    "help": "100% strength or 17 days, whichever later",
    "required": true,
    "weight": 3
   },
   {
    "id": "d22",
    "type": "passfail",
    "label": "Panel removal timing complied with",
    "help": "External side panels and lift/staircase internal panels after 18 hrs from completion of pour; internal panels after 48 hrs from COP unless extra props provided per design drawing",
    "required": true,
    "weight": 2
   },
   {
    "id": "d23",
    "type": "passfail",
    "label": "De-shuttering done as per design team drawing and agreed by site team",
    "required": true,
    "weight": 2
   },
   {
    "id": "d24",
    "type": "passfail",
    "label": "Stripping carried out under supervision of a qualified supervisor",
    "required": true,
    "weight": 1
   },
   {
    "id": "d25",
    "type": "passfail",
    "label": "De-shuttering activity monitored by Lodha CM team as per approval",
    "required": true,
    "weight": 1
   },
   {
    "id": "d26",
    "type": "text",
    "label": "Time of formwork removal (AM/PM)",
    "required": true
   },
   {
    "id": "d27",
    "type": "date",
    "label": "Date of formwork removal",
    "required": true
   },
   {
    "id": "d28",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "d29",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "d30",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "d31",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "d32",
    "type": "signature",
    "label": "QA by Quality Dept.",
    "required": true
   },
   {
    "id": "d33",
    "type": "signature",
    "label": "CM (L2)",
    "required": true
   }
  ]
 },
 {
  "id": "cl-cementitious-waterproofing-post-ponding",
  "source": "11. Waterproofing-Cementitious-Application and Post Ponding Test",
  "name": "Cementitious Waterproofing & Post-Ponding Test Checklist",
  "description": "Checks surface preparation, two-coat cementitious waterproofing, protection screed and the 72-hour post-ponding test in wet areas.",
  "category": "Waterproofing",
  "formatNo": "CO-LOD-GENE-QU-CN-CLT-011 Rev-01",
  "fields": [
   {
    "id": "w1",
    "type": "text",
    "label": "Project name",
    "required": true
   },
   {
    "id": "w2",
    "type": "text",
    "label": "WIR ref. for CLT"
   },
   {
    "id": "w3",
    "type": "text",
    "label": "Client / Employer"
   },
   {
    "id": "w4",
    "type": "text",
    "label": "Revision no."
   },
   {
    "id": "w5",
    "type": "text",
    "label": "PMC"
   },
   {
    "id": "w6",
    "type": "text",
    "label": "Cluster reference"
   },
   {
    "id": "w7",
    "type": "text",
    "label": "Contractor",
    "required": true
   },
   {
    "id": "w8",
    "type": "text",
    "label": "Location - Tower / Area ref",
    "required": true
   },
   {
    "id": "w9",
    "type": "text",
    "label": "Floor ref",
    "required": true
   },
   {
    "id": "w10",
    "type": "text",
    "label": "Member / Grid / Flat ref",
    "required": true
   },
   {
    "id": "w11",
    "type": "select",
    "label": "Area",
    "required": true,
    "options": [
     "WC / Bath",
     "Balcony",
     "Kitchen sunk",
     "Refuge area"
    ]
   },
   {
    "id": "w12",
    "type": "date",
    "label": "Date inspection requested",
    "required": false
   },
   {
    "id": "w13",
    "type": "date",
    "label": "Date inspection conducted",
    "required": true
   },
   {
    "id": "w14",
    "type": "section",
    "label": "Surface preparation"
   },
   {
    "id": "w15",
    "type": "passfail",
    "label": "Surface is dry; loose material, dust and laitance removed; all conduit, plumbing pipelines, outlet pipes and chasing works completed prior to start of waterproofing",
    "required": true,
    "weight": 2
   },
   {
    "id": "w16",
    "type": "passfail",
    "label": "Sleeves in tie-rod / wall-tie holes removed and grouted with approved filling material; concealed plumbing pipes installed with clips and packed with cement mortar",
    "required": true,
    "weight": 2
   },
   {
    "id": "w17",
    "type": "passfail",
    "label": "All wall sleeves grouted on both sides prior to waterproofing; coating around sleeve grouting applied first and required curing time allowed",
    "required": true,
    "weight": 2
   },
   {
    "id": "w18",
    "type": "section",
    "label": "Waterproofing application"
   },
   {
    "id": "w19",
    "type": "passfail",
    "label": "First coat of approved waterproof coating applied to required thickness on floor and wall as per manufacturer recommendation, with required drying time",
    "help": "As per MDS/TDS",
    "required": true,
    "weight": 2
   },
   {
    "id": "w20",
    "type": "passfail",
    "label": "Second coat applied to required thickness on floor and wall after the specified interval between coats",
    "help": "As per MDS/TDS",
    "required": true,
    "weight": 2
   },
   {
    "id": "w21",
    "type": "passfail",
    "label": "Bathroom wall waterproofing done as per drawing and WO",
    "help": "1 m all around; C-shape in shower area for entire wall height",
    "required": true,
    "weight": 2
   },
   {
    "id": "w22",
    "type": "passfail",
    "label": "25-30 mm screed on floor and dash coat done, followed by 12-15 mm protection plaster on walls (ready-mix or 1:4 mix with integral waterproofing compound)",
    "help": "Floor screed 25-30 mm; wall protection plaster 12-15 mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "w23",
    "type": "section",
    "label": "Post-ponding test"
   },
   {
    "id": "w24",
    "type": "passfail",
    "label": "Temporary cement mortar bund created outside threshold / band area and post-ponding test conducted",
    "help": "72 hrs with min. 50-75 mm water depth at highest point",
    "required": true,
    "weight": 3
   },
   {
    "id": "w25",
    "type": "number",
    "label": "Ponding water depth at highest point (mm)",
    "help": "Min. 50-75 mm",
    "required": true
   },
   {
    "id": "w26",
    "type": "number",
    "label": "Ponding duration (hrs)",
    "help": "Min. 72 hrs",
    "required": true
   },
   {
    "id": "w27",
    "type": "passfail",
    "label": "No leakage observed; if leaks found, protection screed removed and whole process repeated until no leak in 50-75 mm / 72 hr ponding test",
    "help": "No leak",
    "required": true,
    "weight": 3
   },
   {
    "id": "w28",
    "type": "passfail",
    "label": "Balcony / kitchen sunk / refuge area: drain pipes installed and tested above protection screed; sunk filled with brickbats / lightweight blocks with break joints and finished with IPS flooring as per drawing / WO",
    "required": true,
    "weight": 1
   },
   {
    "id": "w29",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "w30",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "w31",
    "type": "signature",
    "label": "Contractor - CM",
    "required": true
   },
   {
    "id": "w32",
    "type": "signature",
    "label": "Contractor - QA",
    "required": true
   },
   {
    "id": "w33",
    "type": "signature",
    "label": "Lodha - CM",
    "required": true
   },
   {
    "id": "w34",
    "type": "signature",
    "label": "Lodha - QA",
    "required": true
   }
  ]
 },
 {
  "id": "cl-cementitious-waterproofing-surface-prep",
  "source": "10. Waterproofing- Cementitious- Surface Prep & Pre-ponding Test",
  "name": "Cementitious Waterproofing - Surface Prep & Pre-Ponding Test",
  "description": "Checks surface preparation, civil/MEP readiness, sleeve sealing, fillets, PU treatment at pipes and the 48-hour pre-ponding test before cementitious waterproofing of WC/bath, kitchen sunk and refuge areas.",
  "category": "Waterproofing",
  "formatNo": "CO-LOD-GENE-QU-CN-CLT-010 Rev-01",
  "fields": [
   {
    "id": "w1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "w2",
    "type": "text",
    "label": "Project name",
    "required": true
   },
   {
    "id": "w3",
    "type": "text",
    "label": "WIR ref. for checklist"
   },
   {
    "id": "w4",
    "type": "text",
    "label": "Client / Employer"
   },
   {
    "id": "w5",
    "type": "text",
    "label": "Revision no."
   },
   {
    "id": "w6",
    "type": "text",
    "label": "PMC"
   },
   {
    "id": "w7",
    "type": "text",
    "label": "Cluster reference"
   },
   {
    "id": "w8",
    "type": "text",
    "label": "Contractor",
    "required": true
   },
   {
    "id": "w9",
    "type": "text",
    "label": "Location - Tower / Area ref.",
    "required": true
   },
   {
    "id": "w10",
    "type": "date",
    "label": "Date inspection requested"
   },
   {
    "id": "w11",
    "type": "text",
    "label": "Floor ref.",
    "required": true
   },
   {
    "id": "w12",
    "type": "date",
    "label": "Date inspection conducted",
    "required": true
   },
   {
    "id": "w13",
    "type": "text",
    "label": "Member / Grid / Flat ref.",
    "required": true
   },
   {
    "id": "w14",
    "type": "select",
    "label": "Area type",
    "options": [
     "WC / Bath",
     "Kitchen sunk",
     "Refuge area"
    ],
    "required": true
   },
   {
    "id": "w15",
    "type": "section",
    "label": "Surface preparation & readiness"
   },
   {
    "id": "w16",
    "type": "passfail",
    "label": "Surface dry; visible cracks and cold joints repaired; loose material, oil, dust and laitance removed; tie-rod holes / wall-tie sleeves removed and grouted with approved filler; PVC sleeves in slab removed",
    "required": true,
    "weight": 1
   },
   {
    "id": "w17",
    "type": "passfail",
    "label": "Civil: toilet area plaster done on WC and wash-basin wall surfaces leaving 1 m from FFL; tiling: tile finish level pads done on walls",
    "required": true,
    "weight": 1
   },
   {
    "id": "w18",
    "type": "passfail",
    "label": "MEP: all conduit, plumbing, outlet and other chasing on both sides of walls completed and plumbing pressure testing completed before waterproofing",
    "required": true,
    "weight": 2
   },
   {
    "id": "w19",
    "type": "passfail",
    "label": "Before sleeve installation, epoxy application and sand broadcasting done on waste and soil PVC vertical pipes by WP vendor / double-side tape used around middle of sleeve",
    "required": true,
    "weight": 2
   },
   {
    "id": "w20",
    "type": "passfail",
    "label": "MEP: vertical pipes to drainage / waste connections under slung pipes (sleeve to shaft) completed and tested before grouting sleeve with micro concrete",
    "required": true,
    "weight": 2
   },
   {
    "id": "w21",
    "type": "passfail",
    "label": "Civil & MEP clearance secured",
    "required": true,
    "weight": 1
   },
   {
    "id": "w22",
    "type": "section",
    "label": "Base preparation & detailing"
   },
   {
    "id": "w23",
    "type": "passfail",
    "label": "Tile finished floor level marking done and checked; hacking done at threshold / band location and cast with micro concrete; sleeves cast with micro concrete",
    "required": true,
    "weight": 2,
    "help": "Threshold / band micro concrete thickness 35 mm, + level to accommodate tile finishing level"
   },
   {
    "id": "w24",
    "type": "passfail",
    "label": "Angle fillet with polymer modified mortar provided",
    "required": true,
    "weight": 1,
    "help": "25/50 mm fillet"
   },
   {
    "id": "w25",
    "type": "passfail",
    "label": "PU primer + 2 coats of PU applied on pipe and slab surface",
    "required": true,
    "weight": 2,
    "help": "125 mm height on pipe and 100 mm on either side of pipe on slab surface"
   },
   {
    "id": "w26",
    "type": "section",
    "label": "Pre-ponding test"
   },
   {
    "id": "w27",
    "type": "passfail",
    "label": "Temporary cement mortar bund made outside threshold / band area (if required) and pre-ponding test conducted to verify water tightness",
    "required": true,
    "weight": 3,
    "help": "48 hrs, min. 50-75 mm depth at highest point"
   },
   {
    "id": "w28",
    "type": "number",
    "label": "Ponding depth at highest point (mm)",
    "required": true,
    "help": "Min. 50-75 mm"
   },
   {
    "id": "w29",
    "type": "number",
    "label": "Ponding duration (hrs)",
    "required": true,
    "help": "Min. 48 hrs"
   },
   {
    "id": "w30",
    "type": "yesno",
    "label": "Any leakage observed?",
    "required": true
   },
   {
    "id": "w31",
    "type": "passfail",
    "label": "If leaks noted: cracks opened in V-groove, filled with polymer modified mortar, cementitious injection grouting done and pre-ponding test repeated until no leak",
    "required": true,
    "weight": 3
   },
   {
    "id": "w32",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "w33",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "w34",
    "type": "signature",
    "label": "Contractor - CM",
    "required": true
   },
   {
    "id": "w35",
    "type": "signature",
    "label": "Contractor - QA",
    "required": true
   },
   {
    "id": "w36",
    "type": "signature",
    "label": "Lodha - CM",
    "required": true
   },
   {
    "id": "w37",
    "type": "signature",
    "label": "Lodha - QA",
    "required": true
   }
  ]
 },
 {
  "id": "cl-internal-waterproofing-tracker",
  "source": "Waterproofing tracker",
  "name": "Internal Waterproofing Tracker",
  "description": "Tracks each stage of internal waterproofing per wet area - cleaning, ponding, injection grouting, chemical coats, base coat, filling and final coat.",
  "category": "Waterproofing",
  "formatNo": "CLS/QE/QF-012 R0",
  "fields": [
   {
    "id": "k1",
    "type": "section",
    "label": "Location"
   },
   {
    "id": "k2",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "k3",
    "type": "text",
    "label": "Flat / Unit"
   },
   {
    "id": "k4",
    "type": "select",
    "label": "Area",
    "options": [
     "Main toilet",
     "Master toilet",
     "Kitchen sunk",
     "Dry balcony"
    ],
    "required": true
   },
   {
    "id": "k5",
    "type": "section",
    "label": "Preparation & initial ponding"
   },
   {
    "id": "k6",
    "type": "passfail",
    "label": "Cleaning done",
    "required": true,
    "weight": 1
   },
   {
    "id": "k7",
    "type": "passfail",
    "label": "Ponding done",
    "required": true,
    "weight": 3
   },
   {
    "id": "k8",
    "type": "yesno",
    "label": "Leakages observed in ponding?",
    "required": true
   },
   {
    "id": "k9",
    "type": "passfail",
    "label": "Injection grouting done (if leakages)",
    "required": true,
    "weight": 2
   },
   {
    "id": "k10",
    "type": "passfail",
    "label": "Ponding after grouting done",
    "required": true,
    "weight": 3
   },
   {
    "id": "k11",
    "type": "yesno",
    "label": "Leakages observed after grouting?"
   },
   {
    "id": "k12",
    "type": "passfail",
    "label": "Regrouting and ponding done (if leakages)",
    "required": true,
    "weight": 2
   },
   {
    "id": "k13",
    "type": "section",
    "label": "Waterproofing coats"
   },
   {
    "id": "k14",
    "type": "passfail",
    "label": "Chemical coat - 1st done",
    "required": true,
    "weight": 2
   },
   {
    "id": "k15",
    "type": "passfail",
    "label": "Chemical coat - 2nd done",
    "required": true,
    "weight": 2
   },
   {
    "id": "k16",
    "type": "passfail",
    "label": "Curing - 2 days done",
    "required": true,
    "weight": 1
   },
   {
    "id": "k17",
    "type": "passfail",
    "label": "Base coat done",
    "required": true,
    "weight": 1
   },
   {
    "id": "k18",
    "type": "section",
    "label": "Filling & final coat"
   },
   {
    "id": "k19",
    "type": "passfail",
    "label": "Brickbat / lightweight block filling - 1st layer done",
    "required": true,
    "weight": 1
   },
   {
    "id": "k20",
    "type": "passfail",
    "label": "Brickbat / lightweight block filling - 2nd layer done",
    "required": true,
    "weight": 1
   },
   {
    "id": "k21",
    "type": "passfail",
    "label": "Curing / ponding done",
    "required": true,
    "weight": 2
   },
   {
    "id": "k22",
    "type": "passfail",
    "label": "Cleaning of mortar and final coat done",
    "required": true,
    "weight": 1
   },
   {
    "id": "k23",
    "type": "passfail",
    "label": "Final curing / ponding done",
    "required": true,
    "weight": 2
   },
   {
    "id": "k24",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "k25",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "k26",
    "type": "signature",
    "label": "Contractor Representative",
    "required": true
   },
   {
    "id": "k27",
    "type": "signature",
    "label": "CM Representative",
    "required": true
   },
   {
    "id": "k28",
    "type": "signature",
    "label": "QE Representative",
    "required": true
   }
  ]
 },
 {
  "id": "cl-pu-coating-waterproofing-podium-terrace",
  "source": "PU Coating Waterproofing-Terrace",
  "name": "PU Coating Waterproofing - Podium & Terrace",
  "description": "Checks surface preparation, PU coat application and thickness on horizontal and vertical surfaces, protection layers and terminations for podium/terrace PU waterproofing.",
  "category": "Waterproofing",
  "formatNo": "CLS/QE/QF-036 R0",
  "fields": [
   {
    "id": "pu1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "pu2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "pu3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "pu4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "pu5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "pu6",
    "type": "text",
    "label": "Area"
   },
   {
    "id": "pu7",
    "type": "date",
    "label": "Date of Application",
    "required": true
   },
   {
    "id": "pu8",
    "type": "section",
    "label": "Pre Installation Checks - Horizontal Surfaces: Surface Preparation"
   },
   {
    "id": "pu9",
    "type": "passfail",
    "label": "Dust & dirt removed using high pressure water jet",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu10",
    "type": "passfail",
    "label": "Sound & solid surface ensured",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu11",
    "type": "passfail",
    "label": "Angular / sharp substances / nails that can damage membrane removed",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu12",
    "type": "passfail",
    "label": "Embedded wooden pieces removed completely",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu13",
    "type": "passfail",
    "label": "PVC outlet pipe removed before starting work",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu14",
    "type": "passfail",
    "label": "Construction joint & junction treatment done as per method statement",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu15",
    "type": "passfail",
    "label": "Annular gap around pipe periphery and core cuts within waterproofing area treated from internal side as per method statement",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu16",
    "type": "passfail",
    "label": "Ponding done as per methodology",
    "help": "Nil",
    "required": true,
    "weight": 3
   },
   {
    "id": "pu17",
    "type": "passfail",
    "label": "Leakage arresting: grouting with cement slurry admixed with Dr. Fixit Pidilite AM and sealing with NI-O-PL / Dr. Fixit Pidicrete URP (cement sand ratio 1:10:30 PBW)",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu18",
    "type": "section",
    "label": "During Installation Checks - Horizontal Surfaces"
   },
   {
    "id": "pu19",
    "type": "passfail",
    "label": "All materials, MTC & batch sheets checked against material data sheet before starting",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu20",
    "type": "passfail",
    "label": "2 coats of 1.3-1.5mm thick Dr. Fixit PU 270 applied on 200mm wide strip by roller / brush over one coat of solvent-free primer, coverage 1.6-1.75 kg/sqm; additional coat if thickness < 1.3mm",
    "help": "1.3-1.5mm; 1.6-1.75 kg/sqm",
    "required": true,
    "weight": 3
   },
   {
    "id": "pu21",
    "type": "number",
    "label": "PU coat thickness - horizontal (mm)",
    "help": "1.3-1.5mm; additional coat if less than 1.3mm",
    "required": true
   },
   {
    "id": "pu22",
    "type": "passfail",
    "label": "1 coat of Kanfloor / Dr. Fixit Pidipoxy / Powerflex water-based epoxy / solvent-based primer applied, coverage 0.1-0.15 kg/sqm",
    "help": "0.1-0.15 kg/sqm",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu23",
    "type": "passfail",
    "label": "First coat of Dr. Fixit PU 270 over solvent-free primer, coverage 0.8-0.875 kg/sqm, at interval of 12-18 hrs but not more than 24 hrs",
    "help": "0.8-0.875 kg/sqm; 12-18 hrs (max 24 hrs)",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu24",
    "type": "passfail",
    "label": "Overlap on vertical sides min. 300mm",
    "help": "Min. 300mm",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu25",
    "type": "passfail",
    "label": "Membrane terminated above top edge in 20mm x 20mm groove and sealed with epoxy putty",
    "help": "20 x 20mm groove",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu26",
    "type": "passfail",
    "label": "Surface allowed to self-cure for 7 days for water tightness",
    "help": "7 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu27",
    "type": "passfail",
    "label": "Post-application ponding test & leakage arresting done as per method statement",
    "help": "Nil",
    "required": true,
    "weight": 3
   },
   {
    "id": "pu28",
    "type": "passfail",
    "label": "Separation & protective layer of 200 GSM non-woven polypropylene / polyester laid with 50mm lap sealed by cementitious sealant",
    "help": "50mm lap",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu29",
    "type": "passfail",
    "label": "M20 RMC with 100% virgin polypropylene fibres @ 0.9 kg/cum laid at 1:120 slope; contraction joints in 2m x 2m grid treated with cold bitumen / PU sealant at 28 days",
    "help": "Slope 1:120; grid 2m x 2m",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu30",
    "type": "passfail",
    "label": "For planters / softscape deeper than 1.2m: anti-root bituminous primer (Dr. Fixit Torchshield, 4-6 sqm/litre) followed by Dr. Fixit Samshield P1500 SBS self-adhesive anti-root membrane with PP fleece; ponding min. 3 days",
    "help": "Ponding min. 3 days",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu31",
    "type": "passfail",
    "label": "Aluminium termination bar installed with non-corrosive fasteners @ 4 nos./rmt at min. 100mm above soil filling and sealed with Dr. Fixit sealant",
    "help": "4 nos./rmt; min. 100mm above soil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu32",
    "type": "passfail",
    "label": "Soil filter cum drainage system (Tikidan Delta Terraxx) installed for landscape / planter areas as per method statement",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu33",
    "type": "section",
    "label": "During Installation Checks - Vertical Surfaces"
   },
   {
    "id": "pu34",
    "type": "passfail",
    "label": "All materials, MTC & batch sheets checked against material data sheet before starting",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu35",
    "type": "passfail",
    "label": "2 coats of 1.2mm thick Dr. Fixit PU 270 applied by roller / brush over one coat of solvent-free primer, coverage 1.3-1.4 kg/sqm",
    "help": "1.2mm; 1.3-1.4 kg/sqm",
    "required": true,
    "weight": 3
   },
   {
    "id": "pu36",
    "type": "number",
    "label": "PU coat thickness - vertical (mm)",
    "help": "1.2mm",
    "required": true
   },
   {
    "id": "pu37",
    "type": "passfail",
    "label": "1 coat of Kanfloor / Dr. Fixit Pidipoxy / Powerflex water-based epoxy / solvent-based primer applied, coverage 0.1-0.15 kg/sqm",
    "help": "0.1-0.15 kg/sqm",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu38",
    "type": "passfail",
    "label": "First coat of Dr. Fixit PU 270 over solvent-free primer, coverage 0.65-0.7 kg/sqm, at interval of 12-18 hrs but not more than 24 hrs",
    "help": "0.65-0.7 kg/sqm; 12-18 hrs (max 24 hrs)",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu39",
    "type": "passfail",
    "label": "Damages rectified by marking, cutting, cleaning & filling by spray application of Dr. Fixit PU 270 with min. 75mm overlap",
    "help": "Min. 75mm overlap",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu40",
    "type": "passfail",
    "label": "Protective vertical PU coating: one coat of Dr. Fixit / Huntsman or equivalent polymer / epoxy bond coat, 0.1-0.2 kg/sqm, followed by quartz sand sprinkling",
    "help": "0.1-0.2 kg/sqm",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu41",
    "type": "passfail",
    "label": "10mm thick 1:4 CM protective plaster with Dr. Fixit Pidiproof LW+ @ 200ml per bag of cement; curing min. 3 days",
    "help": "10mm; 1:4; min. 3 days curing",
    "required": true,
    "weight": 1
   },
   {
    "id": "pu42",
    "type": "section",
    "label": "Post Installation Checks"
   },
   {
    "id": "pu43",
    "type": "passfail",
    "label": "Protection checked before backfilling",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu44",
    "type": "passfail",
    "label": "Termination of waterproofing membrane and bitumen board checked",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "pu45",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "pu46",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "pu47",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "pu48",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "pu49",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-pu-waterproofing-application-post-pondin",
  "source": "13. Waterproofing-PU-Application and Post Ponding Test",
  "name": "PU Waterproofing - Application & Post-Ponding Test",
  "description": "Checks PU primer and coating application, film thickness, protection screed, 72-hour post-ponding test and final finishes on terraces, external podiums and slab areas.",
  "category": "Waterproofing",
  "formatNo": "CO-LOD-GENE-QU-CN-CLT-013 Rev-01",
  "fields": [
   {
    "id": "p1",
    "type": "section",
    "label": "Inspection details"
   },
   {
    "id": "p2",
    "type": "text",
    "label": "Project name",
    "required": true
   },
   {
    "id": "p3",
    "type": "text",
    "label": "WIR ref. for checklist"
   },
   {
    "id": "p4",
    "type": "text",
    "label": "Client / Employer"
   },
   {
    "id": "p5",
    "type": "text",
    "label": "Revision no."
   },
   {
    "id": "p6",
    "type": "text",
    "label": "PMC"
   },
   {
    "id": "p7",
    "type": "text",
    "label": "Cluster reference"
   },
   {
    "id": "p8",
    "type": "text",
    "label": "Contractor",
    "required": true
   },
   {
    "id": "p9",
    "type": "text",
    "label": "Location - Tower / Area ref.",
    "required": true
   },
   {
    "id": "p10",
    "type": "date",
    "label": "Date inspection requested"
   },
   {
    "id": "p11",
    "type": "text",
    "label": "Floor ref.",
    "required": true
   },
   {
    "id": "p12",
    "type": "date",
    "label": "Date inspection conducted",
    "required": true
   },
   {
    "id": "p13",
    "type": "text",
    "label": "Member / Grid / Flat ref.",
    "required": true
   },
   {
    "id": "p14",
    "type": "select",
    "label": "Area type",
    "options": [
     "Terrace",
     "External podium",
     "Slab area"
    ],
    "required": true
   },
   {
    "id": "p15",
    "type": "section",
    "label": "Surface & material readiness"
   },
   {
    "id": "p16",
    "type": "passfail",
    "label": "Surface moisture checked before application of PU primer",
    "required": true,
    "weight": 2,
    "help": "< 5% / as per TDS"
   },
   {
    "id": "p17",
    "type": "number",
    "label": "Surface moisture before PU primer (%)",
    "required": true,
    "help": "< 5% or as per TDS"
   },
   {
    "id": "p18",
    "type": "passfail",
    "label": "PU quantity calculated from consumption so required material is available to achieve required DFT",
    "required": true,
    "weight": 1,
    "help": "As per WO / TDS"
   },
   {
    "id": "p19",
    "type": "section",
    "label": "PU application"
   },
   {
    "id": "p20",
    "type": "passfail",
    "label": "Surface cleaned and one coat of PU primer applied all over; allowed to dry",
    "required": true,
    "weight": 1,
    "help": "Drying time 8-16 hrs (as per TDS) depending on weather"
   },
   {
    "id": "p21",
    "type": "passfail",
    "label": "1st coat of PU applied over entire surface incl. vertical surface; at bund / expansion-joint slab area PU continued till bund / slab top",
    "required": true,
    "weight": 2,
    "help": "Min. 300 mm on vertical surface; drying time 8-24 hrs (as per TDS)"
   },
   {
    "id": "p22",
    "type": "passfail",
    "label": "2nd coat of PU applied perpendicular to 1st coat and air cured",
    "required": true,
    "weight": 2,
    "help": "3 days air cure (as per TDS)"
   },
   {
    "id": "p23",
    "type": "passfail",
    "label": "WFT of PU checked to ensure correct thickness; PU primer and coating redone on WFT-checked area with proper overlap",
    "required": true,
    "weight": 2
   },
   {
    "id": "p24",
    "type": "number",
    "label": "WFT of PU (microns)",
    "help": "As per WO / TDS"
   },
   {
    "id": "p25",
    "type": "passfail",
    "label": "PU coating received rain-free period for setting after application",
    "required": true,
    "weight": 1,
    "help": "Min. 8 hrs no rain"
   },
   {
    "id": "p26",
    "type": "section",
    "label": "Protection & post-ponding test"
   },
   {
    "id": "p27",
    "type": "passfail",
    "label": "200 GSM geotextile sheet laid; cement and crushed sand screed (1:6) laid",
    "required": true,
    "weight": 1,
    "help": "Screed 50 mm thick"
   },
   {
    "id": "p28",
    "type": "number",
    "label": "Protection screed thickness (mm)",
    "help": "50 mm"
   },
   {
    "id": "p29",
    "type": "passfail",
    "label": "Final / post-ponding test done and no leaks noted",
    "required": true,
    "weight": 3,
    "help": "72 hours"
   },
   {
    "id": "p30",
    "type": "number",
    "label": "Post-ponding duration (hrs)",
    "required": true,
    "help": "Min. 72 hrs"
   },
   {
    "id": "p31",
    "type": "yesno",
    "label": "Any leakage observed?",
    "required": true
   },
   {
    "id": "p32",
    "type": "section",
    "label": "Filling & finishes"
   },
   {
    "id": "p33",
    "type": "passfail",
    "label": "Brick bat / lightweight filling done to drawing slope with cement-crushed sand mortar / screed and cured; top finished with IPS flooring with RMP and cured; MEP service bund made",
    "required": true,
    "weight": 1,
    "help": "Curing 3 days"
   },
   {
    "id": "p34",
    "type": "passfail",
    "label": "Final floor finishing done with china chips using RMP on slab and on parapet / external / shaft walls with groove / drip mould termination",
    "required": true,
    "weight": 1,
    "help": "Min. 300 mm height on walls"
   },
   {
    "id": "p35",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "p36",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "p37",
    "type": "signature",
    "label": "Contractor - CM",
    "required": true
   },
   {
    "id": "p38",
    "type": "signature",
    "label": "Contractor - QA",
    "required": true
   },
   {
    "id": "p39",
    "type": "signature",
    "label": "Lodha - CM",
    "required": true
   },
   {
    "id": "p40",
    "type": "signature",
    "label": "Lodha - QA",
    "required": true
   }
  ]
 },
 {
  "id": "cl-pu-waterproofing-surface-prep-pre-pondin",
  "source": "12. Waterproofing - PU- Surface Prep & Pre-Ponding Test",
  "name": "PU Waterproofing Surface Prep & Pre-Ponding Test",
  "description": "Checks surface preparation, MEP readiness, angle fillets and the 48-hour pre-ponding test before PU waterproofing of terrace, podium and external floor slabs.",
  "category": "Waterproofing",
  "formatNo": "CO-LOD-GENE-QU-CN-CLT-012 Rev-01",
  "fields": [
   {
    "id": "pp1",
    "type": "text",
    "label": "Project Name",
    "required": true
   },
   {
    "id": "pp2",
    "type": "text",
    "label": "WIR Ref. for CLT"
   },
   {
    "id": "pp3",
    "type": "text",
    "label": "Client / Employer"
   },
   {
    "id": "pp4",
    "type": "text",
    "label": "PMC"
   },
   {
    "id": "pp5",
    "type": "text",
    "label": "Cluster Reference"
   },
   {
    "id": "pp6",
    "type": "text",
    "label": "Contractor",
    "required": true
   },
   {
    "id": "pp7",
    "type": "select",
    "label": "Area Type",
    "required": true,
    "options": [
     "Terrace",
     "Podium",
     "External Floor Slab"
    ]
   },
   {
    "id": "pp8",
    "type": "text",
    "label": "Location - Tower / Area Ref",
    "required": true
   },
   {
    "id": "pp9",
    "type": "text",
    "label": "Floor Ref",
    "required": true
   },
   {
    "id": "pp10",
    "type": "text",
    "label": "Member / Grid / Flat Ref"
   },
   {
    "id": "pp11",
    "type": "date",
    "label": "Date Inspection Requested",
    "required": true
   },
   {
    "id": "pp12",
    "type": "date",
    "label": "Date Inspection Conducted",
    "required": true
   },
   {
    "id": "pp13",
    "type": "section",
    "label": "Surface Preparation & Pre-Ponding Checks"
   },
   {
    "id": "pp14",
    "type": "passfail",
    "label": "Surface preparation: surface dry; visible cracks and cold joints repaired; loose material, oil, dust and laitance removed; tie rod holes / wall tie sleeves removed and grouted with approved filling material; PVC sleeves in slab removed",
    "required": true,
    "weight": 2
   },
   {
    "id": "pp15",
    "type": "passfail",
    "label": "25mm offset provided at 450mm from SFL in parapet wall vertical line (rectified if required); all duct / lift shaft openings have 450mm high bund wall",
    "help": "Offset 25mm at 450mm from SFL; bund wall height 450mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "pp16",
    "type": "passfail",
    "label": "MEP: all conduit, plumbing pipe and outlet pipe chasing completed on both sides of walls and plumbing pressure testing completed before waterproofing",
    "required": true,
    "weight": 2
   },
   {
    "id": "pp17",
    "type": "passfail",
    "label": "Epoxy application and sand broadcasting done on PVC vertical pipes before sleeve installation / double-side tape used around sleeve by WP vendor; rain water pipe grouted and PU flashing done",
    "required": true,
    "weight": 2
   },
   {
    "id": "pp18",
    "type": "passfail",
    "label": "Surface ground by polish machine to smooth finish and certified by QA engineer prior to ponding",
    "required": true,
    "weight": 1
   },
   {
    "id": "pp19",
    "type": "passfail",
    "label": "Civil & MEP clearance secured",
    "required": true,
    "weight": 1
   },
   {
    "id": "pp20",
    "type": "passfail",
    "label": "Angle fillet 25/50mm with polymer modified mortar provided at all floor and wall junctions",
    "help": "Fillet 25/50mm",
    "required": true,
    "weight": 1
   },
   {
    "id": "pp21",
    "type": "passfail",
    "label": "Temporary cement mortar bund created and pre-ponding test conducted for 48 hrs at min. 50-75mm depth at highest point to verify water tightness",
    "help": "Min. 48 hrs; 50-75mm depth at highest point",
    "required": true,
    "weight": 3
   },
   {
    "id": "pp22",
    "type": "number",
    "label": "Pre-ponding depth at highest point (mm)",
    "help": "Min. 50-75mm",
    "required": true
   },
   {
    "id": "pp23",
    "type": "number",
    "label": "Pre-ponding duration (hrs)",
    "help": "Min. 48 hrs",
    "required": true
   },
   {
    "id": "pp24",
    "type": "passfail",
    "label": "Leaks (if any) opened in V-groove, filled with polymer modified mortar and cementitious injection grouted; pre-ponding redone until no leak",
    "required": true,
    "weight": 3
   },
   {
    "id": "pp25",
    "type": "passfail",
    "label": "Initial ponding ITR raised and certified by QA dept.",
    "required": true,
    "weight": 2
   },
   {
    "id": "pp26",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "pp27",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "pp28",
    "type": "signature",
    "label": "Contractor - CM",
    "required": true
   },
   {
    "id": "pp29",
    "type": "signature",
    "label": "Contractor - QA",
    "required": true
   },
   {
    "id": "pp30",
    "type": "signature",
    "label": "Lodha - CM",
    "required": true
   },
   {
    "id": "pp31",
    "type": "signature",
    "label": "Lodha - QA",
    "required": true
   }
  ]
 },
 {
  "id": "cl-terrace-waterproofing-checklist",
  "source": "Terrace Waterproofing",
  "name": "Terrace Waterproofing Checklist",
  "description": "Checks preparation, elastomeric coating, base coat, brick bat coba, final coat, curing/ponding and leakage for conventional terrace waterproofing.",
  "category": "Waterproofing",
  "formatNo": "CLS/QE/QF-031 R0",
  "fields": [
   {
    "id": "tw1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "tw2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "tw3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "tw4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "tw5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "tw6",
    "type": "text",
    "label": "Area"
   },
   {
    "id": "tw7",
    "type": "date",
    "label": "Date of Application",
    "required": true
   },
   {
    "id": "tw8",
    "type": "section",
    "label": "Pre Installation Checks"
   },
   {
    "id": "tw9",
    "type": "passfail",
    "label": "Slab surface cleaned",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw10",
    "type": "passfail",
    "label": "Openings left for drain pipes / soil pipes / rain water pipes as required",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw11",
    "type": "passfail",
    "label": "Ponding done as per methodology",
    "help": "Nil",
    "required": true,
    "weight": 3
   },
   {
    "id": "tw12",
    "type": "passfail",
    "label": "Injection grouting done wherever required",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw13",
    "type": "passfail",
    "label": "PVC outlet pipe removed before starting work",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw14",
    "type": "passfail",
    "label": "All level / ridge lines marked and checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw15",
    "type": "passfail",
    "label": "Chemical waterproofing coat, if specified, done before conventional waterproofing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw16",
    "type": "passfail",
    "label": "All tie patti holes filled with CNS-50 and checked for leakage",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw17",
    "type": "passfail",
    "label": "All necessary repair work completed and no leakage observed",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw18",
    "type": "section",
    "label": "During Installation Checks"
   },
   {
    "id": "tw19",
    "type": "passfail",
    "label": "PVC pipe position as per drawing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw20",
    "type": "passfail",
    "label": "Bathseal tape provided around PVC pipes",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw21",
    "type": "passfail",
    "label": "Grout proportion and w/c ratio correct; mixing done by mechanical means",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw22",
    "type": "passfail",
    "label": "Polyurethane sealant application proper and verified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw23",
    "type": "passfail",
    "label": "45° cavity wata checked for specified proportion with 20mm washed aggregate punched in",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw24",
    "type": "passfail",
    "label": "Primer applied as per methodology (1:1 mixed with water & chemical)",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw25",
    "type": "passfail",
    "label": "Elastomeric coating 1st coat applied horizontally and verified",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw26",
    "type": "passfail",
    "label": "Elastomeric coating 2nd coat applied vertically after 4-6 hrs drying time and verified",
    "help": "4-6 hrs drying",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw27",
    "type": "passfail",
    "label": "Elastomeric coating moist cured with water for 3 days",
    "help": "3 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw28",
    "type": "passfail",
    "label": "Thickness of horizontal protection layer & slope in base coat checked",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw29",
    "type": "passfail",
    "label": "Mortar mixed with recommended waterproof compound at proper dosage",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw30",
    "type": "passfail",
    "label": "Mortar used within 90 minutes of preparation",
    "help": "Within 90 min",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw31",
    "type": "passfail",
    "label": "Base coat cured for 3 days by ponding",
    "help": "3 days",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw32",
    "type": "passfail",
    "label": "Brickbats / lightweight blocks soaked for min. 15 minutes",
    "help": "Min. 15 min",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw33",
    "type": "passfail",
    "label": "Mortar proportion in brick bat coba checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw34",
    "type": "passfail",
    "label": "Base coat surface cleaned prior to brick bat layer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw35",
    "type": "passfail",
    "label": "Bricks fixed in radial pattern with break joints and specified thickness",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw36",
    "type": "passfail",
    "label": "Brick bat layer cured for 3 days",
    "help": "3 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw37",
    "type": "passfail",
    "label": "Triyyas of final coat checked for slope and thickness as specified",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw38",
    "type": "passfail",
    "label": "Final coat laid as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw39",
    "type": "passfail",
    "label": "Final coat cured by ponding for 7 days and checked for leakage",
    "help": "7 days",
    "required": true,
    "weight": 3
   },
   {
    "id": "tw40",
    "type": "number",
    "label": "Final coat ponding duration (days)",
    "help": "Min. 7 days",
    "required": true
   },
   {
    "id": "tw41",
    "type": "passfail",
    "label": "China chips application done properly",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw42",
    "type": "passfail",
    "label": "Top portion cured or protected with damp cloth against direct sunlight",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw43",
    "type": "section",
    "label": "Post Installation Checks"
   },
   {
    "id": "tw44",
    "type": "passfail",
    "label": "Date of final coat displayed to monitor curing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "tw45",
    "type": "passfail",
    "label": "Final coat finish satisfactory with sufficient slope towards outlet as specified",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "tw46",
    "type": "passfail",
    "label": "No leakage, dampness or water stagnation over surface",
    "help": "Nil",
    "required": true,
    "weight": 3
   },
   {
    "id": "tw47",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "tw48",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "tw49",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "tw50",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "tw51",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-toilet-concrete-bund-checklist",
  "source": "Toilet concrete bund",
  "name": "Toilet Concrete Bund Checklist",
  "description": "Checks preparation, casting, curing, coating and leak test of concrete bunds in toilets.",
  "category": "Waterproofing",
  "formatNo": "CLS/QE/QF-038 R0",
  "fields": [
   {
    "id": "b1",
    "type": "text",
    "label": "Building name",
    "required": true
   },
   {
    "id": "b2",
    "type": "text",
    "label": "Floor of building",
    "required": true
   },
   {
    "id": "b3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "b4",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "b5",
    "type": "date",
    "label": "Date of bund casting - from",
    "required": true
   },
   {
    "id": "b6",
    "type": "date",
    "label": "Date of bund casting - to",
    "required": false
   },
   {
    "id": "b7",
    "type": "section",
    "label": "Bund checks"
   },
   {
    "id": "b8",
    "type": "passfail",
    "label": "Surface preparation done properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "b9",
    "type": "passfail",
    "label": "Hacking done before fixing shuttering",
    "required": true,
    "weight": 1
   },
   {
    "id": "b10",
    "type": "passfail",
    "label": "Shutter fixed as per drawing and position",
    "required": true,
    "weight": 1
   },
   {
    "id": "b11",
    "type": "passfail",
    "label": "Tile level / dhada finalised and checked",
    "help": "35 mm or below",
    "required": true,
    "weight": 1
   },
   {
    "id": "b12",
    "type": "passfail",
    "label": "Bund thickness checked",
    "help": "35 mm or below",
    "required": true,
    "weight": 1
   },
   {
    "id": "b13",
    "type": "number",
    "label": "Bund thickness (mm)",
    "help": "35 mm or below",
    "required": true
   },
   {
    "id": "b14",
    "type": "passfail",
    "label": "Concrete mixing tray available",
    "required": true,
    "weight": 1
   },
   {
    "id": "b15",
    "type": "passfail",
    "label": "Concrete mix 1:2:4 (cement : sand : 10 mm down aggregate)",
    "help": "1:2:4",
    "required": true,
    "weight": 1
   },
   {
    "id": "b16",
    "type": "passfail",
    "label": "Pinholes repaired properly",
    "required": true,
    "weight": 1
   },
   {
    "id": "b17",
    "type": "passfail",
    "label": "Curing done for minimum 3 days",
    "help": "Min. 3 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "b18",
    "type": "passfail",
    "label": "1st coat of Polyalk coating mixed with cement applied",
    "help": "1 part chemical : 1.25 part cement",
    "required": true,
    "weight": 2
   },
   {
    "id": "b19",
    "type": "passfail",
    "label": "2nd coat applied after 1st coat cure",
    "help": "5-6 hrs after 1st coat",
    "required": true,
    "weight": 2
   },
   {
    "id": "b20",
    "type": "passfail",
    "label": "Leakage check accepted",
    "required": true,
    "weight": 3
   },
   {
    "id": "b21",
    "type": "passfail",
    "label": "Sand provided inside bund for coating protection",
    "required": true,
    "weight": 1
   },
   {
    "id": "b22",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "b23",
    "type": "photo",
    "label": "Photo evidence",
    "required": true
   },
   {
    "id": "b24",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "b25",
    "type": "signature",
    "label": "QC by Lodha CM",
    "required": true
   },
   {
    "id": "b26",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 },
 {
  "id": "cl-waterproofing-wc-bath-kitchen-sunk-refug",
  "source": "Waterproofing (WC Bath Kitchen Refuge area)",
  "name": "Waterproofing - WC/Bath, Kitchen Sunk & Refuge Area",
  "description": "Checks preparation, acrylic cementitious coating, base coat, brick bat coba, final coat, curing/ponding and leakage for wet-area and refuge-area waterproofing.",
  "category": "Waterproofing",
  "formatNo": "CLS/QE/QF-011 R0",
  "fields": [
   {
    "id": "ww1",
    "type": "text",
    "label": "Building Name",
    "required": true
   },
   {
    "id": "ww2",
    "type": "text",
    "label": "Inspection Request No."
   },
   {
    "id": "ww3",
    "type": "text",
    "label": "Structure",
    "required": true
   },
   {
    "id": "ww4",
    "type": "text",
    "label": "Level / Floor",
    "required": true
   },
   {
    "id": "ww5",
    "type": "text",
    "label": "Location",
    "required": true
   },
   {
    "id": "ww6",
    "type": "date",
    "label": "Date of Application",
    "required": true
   },
   {
    "id": "ww7",
    "type": "select",
    "label": "Area",
    "required": true,
    "options": [
     "WC / Bath",
     "Kitchen Sunk",
     "Refuge Area"
    ]
   },
   {
    "id": "ww8",
    "type": "section",
    "label": "Pre Installation Checks"
   },
   {
    "id": "ww9",
    "type": "passfail",
    "label": "Slab surface cleaned",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww10",
    "type": "passfail",
    "label": "Openings left for drain pipes / soil pipes / rain water pipes as required",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww11",
    "type": "passfail",
    "label": "Ponding done as per methodology",
    "help": "Nil",
    "required": true,
    "weight": 3
   },
   {
    "id": "ww12",
    "type": "passfail",
    "label": "Injection grouting done wherever required",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww13",
    "type": "passfail",
    "label": "PVC outlet pipe removed before starting work",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww14",
    "type": "passfail",
    "label": "All level / ridge lines marked and checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww15",
    "type": "passfail",
    "label": "Chemical waterproofing coat, if specified, done before conventional waterproofing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww16",
    "type": "passfail",
    "label": "All tie patti holes filled with CNS-50 and checked for leakage",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww17",
    "type": "passfail",
    "label": "All necessary repair work completed and no leakage observed",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww18",
    "type": "section",
    "label": "During Installation Checks"
   },
   {
    "id": "ww19",
    "type": "passfail",
    "label": "PVC pipe position as per drawing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww20",
    "type": "passfail",
    "label": "Grout proportion and w/c ratio correct; mixing done by mechanical means",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww21",
    "type": "passfail",
    "label": "Polyurethane sealant application proper and verified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww22",
    "type": "passfail",
    "label": "45° cavity wata checked for specified proportion with 20mm washed aggregate punched in",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww23",
    "type": "passfail",
    "label": "Acrylic cementitious coating 1st coat applied horizontally and verified",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww24",
    "type": "passfail",
    "label": "Acrylic cementitious coating 2nd coat applied vertically after 6-8 hrs drying time and verified",
    "help": "6-8 hrs drying",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww25",
    "type": "passfail",
    "label": "Acrylic coating moist cured with water for 2 days",
    "help": "2 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww26",
    "type": "passfail",
    "label": "Thickness of horizontal protection layer & slope in base coat checked",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww27",
    "type": "passfail",
    "label": "Mortar mixed with recommended waterproof compound at proper dosage",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww28",
    "type": "passfail",
    "label": "Mortar used within 90 minutes of preparation",
    "help": "Within 90 min",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww29",
    "type": "passfail",
    "label": "Base coat height on walls 1m from FFL (toilet) and 300mm in kitchen sunk",
    "help": "1m from FFL (toilet); 300mm (kitchen sunk)",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww30",
    "type": "passfail",
    "label": "Base coat cured for 3 days by ponding",
    "help": "3 days",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww31",
    "type": "passfail",
    "label": "Internal drain lines erected",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww32",
    "type": "passfail",
    "label": "Brickbats / lightweight blocks soaked for min. 15 minutes",
    "help": "Min. 15 min",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww33",
    "type": "passfail",
    "label": "Mortar proportion in brick bat coba checked",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww34",
    "type": "passfail",
    "label": "Base coat surface cleaned prior to brick bat layer",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww35",
    "type": "passfail",
    "label": "Bricks fixed in radial pattern with break joints and specified thickness",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww36",
    "type": "passfail",
    "label": "Brick bat layer cured for 3 days",
    "help": "3 days",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww37",
    "type": "passfail",
    "label": "Triyyas of final coat checked for slope and thickness as specified",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww38",
    "type": "passfail",
    "label": "Final coat laid as specified",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww39",
    "type": "passfail",
    "label": "Final coat cured by ponding for 7 days and checked for leakage",
    "help": "7 days",
    "required": true,
    "weight": 3
   },
   {
    "id": "ww40",
    "type": "number",
    "label": "Final coat ponding duration (days)",
    "help": "Min. 7 days",
    "required": true
   },
   {
    "id": "ww41",
    "type": "section",
    "label": "Post Installation Checks"
   },
   {
    "id": "ww42",
    "type": "passfail",
    "label": "Date of final coat displayed to monitor curing",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww43",
    "type": "passfail",
    "label": "Offset of final coat with respect to slab kept proper (toilet)",
    "help": "Nil",
    "required": true,
    "weight": 1
   },
   {
    "id": "ww44",
    "type": "passfail",
    "label": "Final coat finish satisfactory with sufficient slope towards outlet as specified",
    "help": "Nil",
    "required": true,
    "weight": 2
   },
   {
    "id": "ww45",
    "type": "passfail",
    "label": "No leakage, dampness or water stagnation over surface",
    "help": "Nil",
    "required": true,
    "weight": 3
   },
   {
    "id": "ww46",
    "type": "textarea",
    "label": "Observations / remarks"
   },
   {
    "id": "ww47",
    "type": "photo",
    "label": "Photo evidence"
   },
   {
    "id": "ww48",
    "type": "signature",
    "label": "QC by Contractor",
    "required": true
   },
   {
    "id": "ww49",
    "type": "signature",
    "label": "QC by Project Execution",
    "required": true
   },
   {
    "id": "ww50",
    "type": "signature",
    "label": "QE by Quality Dept.",
    "required": true
   }
  ]
 }
]

export const checklistTemplates: FormTemplate[] = defs.map(({ source, ...d }, i) => ({
  ...d, version: 1, status: 'published', approvalFlowId: 'f1', updatedAt: daysFromNow(-5 - (i % 25)),
  referenceUrl: checklistPdfs[source]?.url,
}))
