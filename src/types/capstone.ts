export type ImplementationStatus = 'Proposed' | 'In Progress' | 'Implemented';

export type FeatureCategory = 'AI-Powered' | 'Hybrid (AI + Rule Logic)' | 'Standard Application Logic';

export interface StudentMetadata {
  studentName: string;
  rollNumber: string;
  studentEmail: string;
  institutionName: string;
  departmentDegree: string;
  academicYear: string;
  batchCohort: string;
  mentorName: string;
  submissionDate: string;
  githubRepoUrl: string;
  liveDemoUrl: string;
  repositoryBranch: string;
  licenseType: string;
}

export interface ScreenshotSlotData {
  id: string;
  figureNumber: string;
  title: string;
  caption: string;
  guidance: string;
  recommendedViewport: string;
  capturedDate: string;
  imageDataUrl: string | null;
  fileName: string | null;
}

export interface FeatureItem {
  id: string;
  number: string;
  name: string;
  category: FeatureCategory;
  shortDescription: string;
  aiRole: string;
  inputsAndOutputs: string;
  sdgContribution: string;
  defaultStatus: ImplementationStatus;
}

export interface TechStackItem {
  id: string;
  layer: string;
  technology: string;
  purpose: string;
  rationale: string;
  defaultStatus: ImplementationStatus;
}

export interface SdgAlignmentRow {
  target: string;
  focus: string;
  ghumoMechanism: string;
  expectedOutcome: string;
}

export interface ProblemMatrixRow {
  challenge: string;
  whereObserved: string;
  affectedGroup: string;
  consequence: string;
}

export interface PersonaProfile {
  persona: string;
  travelContext: string;
  primaryPainPoint: string;
  ghumoValue: string;
}

export interface ApiEndpointDoc {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  category: 'Auth' | 'Trips' | 'AI' | 'Expenses' | 'Destinations';
  description: string;
  authRequired: string;
}

export interface RoadmapPhase {
  phase: string;
  timeline: string;
  focus: string;
  deliverables: string;
}

export interface CapstoneState {
  metadata: StudentMetadata;
  featureStatuses: Record<string, ImplementationStatus>;
  techStatuses: Record<string, ImplementationStatus>;
  screenshots: ScreenshotSlotData[];
  checklist: Record<string, boolean>;
}
