import { describe, expect, it } from 'vitest';
import { evaluateDmpRepReadiness } from '../src/v2-rep-dmp-guard.js';

describe('dsh-dmp v2 REP readiness and sync-mount warning', () => {
  it('warns on OneDrive path and validates required DMP fields', () => {
    const res = evaluateDmpRepReadiness({
      storagePath: 'C:\\Users\\u\\OneDrive\\dmp',
      retentionYears: 5,
      hasAccessControlPlan: true,
    });
    expect(res.ok).toBe(true);
    expect(res.warnings).toContain('cloud_sync_or_smb_lock_risk');
  });
});
