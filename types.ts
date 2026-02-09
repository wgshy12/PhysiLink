
export type Verdict = 'CRITICAL' | 'CAUTION' | 'CERTIFIED';

export interface AuditParams {
  total_mass_kg: number;
  max_reach_m: number;
  duty_cycle_percent: number;
  peak_acceleration_ms2: number;
}

export interface AuditResult {
  logic_type: 'advanced_robotics_audit';
  params: AuditParams;
  safety_requirements: string[];
  dynamic_surge_factor: number;
  hidden_trap_analysis: string;
  deterministic_verdict: Verdict;
}

// Added types to fix compilation errors in unused components
export type LogicType = 'torque_validation' | 'power_validation' | 'tension_validation';

export interface AnalysisParams {
  mass: number;
  length: number;
  velocity?: number;
  safety_factor: number;
}

export interface AnalysisMetrics {
  logic_type: LogicType;
  intent: string;
  params: AnalysisParams;
}

export interface MaterialMechanicsResult {
    analysis_type: 'material_mechanics';
    material_name: string;
    youngs_modulus_gpa: number;
    max_stress_mpa: number;
    estimated_deflection_mm: number;
    warning: string;
}

export interface CoGShiftResult {
    analysis_type: 'cog_shift';
    shift_magnitude_mm: number;
    warning: string;
}

export interface AerodynamicsResult {
    analysis_type: 'aerodynamics';
    porosity_percentage: number;
    estimated_drag_coefficient: number;
    aerodynamic_force_n: number;
    warning: string;
}

export type AdvancedAnalysis = MaterialMechanicsResult | CoGShiftResult | AerodynamicsResult;

export interface AnalysisResult {
  metrics: AnalysisMetrics;
  analysis: string;
  advanced_analysis?: AdvancedAnalysis;
  thermal_warning: string;
}
