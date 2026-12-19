const SYNC_MOUNT_RE = /(?:onedrive|dropbox|icloud|\\\\[^\\]+\\|\/mnt\/smb)/i;

export interface DmpRepContractCheck {
  schema: 'rep-v1';
  ok: boolean;
  warnings: string[];
  errors: string[];
}

/**
 * Validates DMP export against REP v1 contract and warns when storage path sits on OneDrive/SMB.
 */
export function evaluateDmpRepReadiness(input: {
  storagePath: string;
  retentionYears: number;
  hasAccessControlPlan: boolean;
}): DmpRepContractCheck {
  const warnings: string[] = [];
  const errors: string[] = [];
  if (SYNC_MOUNT_RE.test(input.storagePath)) {
    warnings.push('cloud_sync_or_smb_lock_risk');
  }
  if (!Number.isFinite(input.retentionYears) || input.retentionYears < 1) {
    errors.push('invalid_retention_years');
  }
  if (!input.hasAccessControlPlan) {
    errors.push('missing_access_control_plan');
  }
  return { schema: 'rep-v1', ok: errors.length === 0, warnings, errors };
}
