// At most one turbine may be selected. Keep these keys independent of model order.
export const TURBINE_KEYS = Object.freeze(["pelton", "crossFlow", "kaplan", "francis"]);
export const NO_TURBINE_ON = Object.freeze(Object.fromEntries(TURBINE_KEYS.map((key) => [key, false])));

// Missing/invalid telemetry is unknown, never evidence that a valve is closed.
export function turbineFlag(value) {
  if (typeof value === "boolean") return value;
  if ((typeof value !== "number" && typeof value !== "string") || String(value).trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number > 0 : null;
}

export const activeTurbineKeys = (state = {}) => TURBINE_KEYS.filter((key) => turbineFlag(state[key]) === true);

export function canToggleTurbine(state, key, { pending = false, known = true } = {}) {
  if (!TURBINE_KEYS.includes(key) || pending || !known) return false;
  // In conflicting telemetry, existing open valves may still be turned off.
  return turbineFlag(state[key]) === true || activeTurbineKeys(state).length === 0;
}

export function toggleSimulationTurbine(state, key) {
  if (!canToggleTurbine(state, key)) return state;
  return { ...state, [key]: turbineFlag(state[key]) !== true };
}

export function turbineRequestConfirmed(request, device) {
  return !!request && device.turbinesKnown && turbineFlag(device.turbines[request.key]) === request.expected;
}
