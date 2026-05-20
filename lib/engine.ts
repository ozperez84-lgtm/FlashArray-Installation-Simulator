import { Step, steps, phases, getStep } from '../data/workflow';

export type HealthKey = 'overall' | 'readiness' | 'hardware' | 'controllers' | 'identity' | 'network' | 'dns' | 'ntp' | 'pure1' | 'fusion' | 'file' | 'replication' | 'cloud';
export type HealthStatus = 'healthy' | 'warning' | 'critical' | 'pending';

export type SimState = {
  completed: Record<string, boolean>;
  activeStepId: string;
  events: string[];
  commandHistory: string[];
  health: Record<HealthKey, HealthStatus>;
  score: number;
  mode: 'guided' | 'assisted' | 'challenge';
};

export const initialHealth: Record<HealthKey, HealthStatus> = {
  overall: 'pending',
  readiness: 'pending',
  hardware: 'pending',
  controllers: 'pending',
  identity: 'pending',
  network: 'pending',
  dns: 'pending',
  ntp: 'pending',
  pure1: 'pending',
  fusion: 'pending',
  file: 'pending',
  replication: 'pending',
  cloud: 'pending'
};

export const initialState: SimState = {
  completed: {},
  activeStepId: 'site-survey',
  events: ['Lab initialized: ACME Healthcare FlashArray deployment opened.'],
  commandHistory: [],
  health: initialHealth,
  score: 0,
  mode: 'guided'
};

export function currentStep(state: SimState): Step {
  return getStep(state.activeStepId) || steps[0];
}

export function canComplete(step: Step, state: SimState): { ok: boolean; missing: string[] } {
  const missing = (step.dependsOn || []).filter(id => !state.completed[id]);
  return { ok: missing.length === 0, missing };
}

export function completeStep(state: SimState, stepId?: string): SimState {
  const step = getStep(stepId || state.activeStepId);
  if (!step) return state;
  const check = canComplete(step, state);
  if (!check.ok) {
    return {
      ...state,
      events: [`Blocked: ${step.title}. Missing prerequisites: ${check.missing.join(', ')}`, ...state.events].slice(0, 20)
    };
  }

  const completed = { ...state.completed, [step.id]: true };
  const health = { ...state.health, ...(step.healthEffects || {}) };
  const next = steps.find(s => !completed[s.id] && canComplete(s, { ...state, completed }).ok);
  const activeStepId = next?.id || step.id;
  const allDone = steps.every(s => completed[s.id] || s.id === step.id);
  if (allDone) health.overall = 'healthy';
  else if (health.overall === 'pending') health.overall = 'warning';

  return {
    ...state,
    completed,
    activeStepId,
    health,
    score: state.completed[step.id] ? state.score : state.score + 10,
    events: [step.successEvent, ...state.events].slice(0, 20)
  };
}

export function runCommand(input: string, state: SimState): { state: SimState; output: string; ok: boolean } {
  const command = input.trim();
  const step = currentStep(state);
  const history = [...state.commandHistory, command].slice(-100);

  if (!command) return { state, output: '', ok: true };

  if (command === 'help') {
    return {
      state: { ...state, commandHistory: history },
      ok: true,
      output: 'Commands: help, history, purearray monitor --health, puresystem status, topology show, current step, or the guided command shown in the Install Coach.'
    };
  }

  if (command === 'history') {
    return {
      state: { ...state, commandHistory: history },
      ok: true,
      output: state.commandHistory.map((h, i) => `${i + 1}  ${h}`).join('\n') || 'No history yet.'
    };
  }

  if (command === 'current step') {
    return { state: { ...state, commandHistory: history }, ok: true, output: `${step.title}\n${step.outcome}` };
  }

  if (command === 'topology show') {
    return {
      state: { ...state, commandHistory: history },
      ok: true,
      output: 'Topology: ACME Chicago DC1 FA-X50R4-CHI01 -> Dallas DR FA-DR01 -> AWS us-east-1 / Azure eastus'
    };
  }

  if (command === 'puresystem status' || command === 'purearray monitor --health') {
    const lines = Object.entries(state.health).map(([k, v]) => `${k.padEnd(12)} ${v}`);
    return { state: { ...state, commandHistory: history }, ok: true, output: ['Purity Health Summary', '---------------------', ...lines].join('\n') };
  }

  if (step.command && normalize(command) === normalize(step.command)) {
    const newState = completeStep({ ...state, commandHistory: history }, step.id);
    return {
      state: newState,
      ok: true,
      output: [
        `Executing: ${step.command}`,
        '',
        'Validation:',
        ...step.validate.map(v => `✓ ${v}`),
        '',
        step.successEvent
      ].join('\n')
    };
  }

  return {
    state: {
      ...state,
      commandHistory: history,
      events: [`Command did not match current workflow step: ${command}`, ...state.events].slice(0, 20),
      score: Math.max(0, state.score - 2)
    },
    ok: false,
    output: `Command accepted by shell, but it does not complete the active install step.\nActive step: ${step.title}\nExpected: ${step.command || 'Complete the field action from the Install Coach.'}`
  };
}

export function normalize(s: string) {
  return s.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function autocomplete(input: string, state: SimState) {
  const step = currentStep(state);
  const catalog = ['help', 'history', 'current step', 'topology show', 'puresystem status', 'purearray monitor --health', ...(step.command ? [step.command] : [])];
  const matches = catalog.filter(c => normalize(c).startsWith(normalize(input)));
  return matches.length === 1 ? matches[0] : input;
}

export function progress(state: SimState) {
  return Math.round((steps.filter(s => state.completed[s.id]).length / steps.length) * 100);
}

export function activePhaseIndex(state: SimState) {
  const step = currentStep(state);
  return phases.findIndex(p => p.id === step.phase);
}
