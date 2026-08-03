import { FEATURE_LEVELS } from "./constants.mjs";

export function calculateProficiencyBonus(level) {
  const safeLevel = Math.min(20, Math.max(1, Number(level) || 1));
  return 2 + Math.floor((safeLevel - 1) / 4);
}

export function computeArcaneInterferenceDc(proficiencyBonus, abilityModifier) {
  return 8 + Number(proficiencyBonus) + Number(abilityModifier);
}

export function createResourceState(proficiencyBonus) {
  const max = Math.max(2, Math.min(6, Number(proficiencyBonus) || 2));
  return {
    arcaneInterference: { value: max, max },
    perfectParry: { value: max, max },
    absoluteRestriction: { value: 1, max: 1 }
  };
}

export function getUnlockedFeatureIds(fighterLevel) {
  const level = Number(fighterLevel) || 0;
  return Object.entries(FEATURE_LEVELS)
    .filter(([, minimumLevel]) => level >= minimumLevel)
    .map(([id]) => id);
}

export function consumeResource(resourceState, resourceKey) {
  const current = structuredClone(resourceState);
  const resource = current[resourceKey];
  if (!resource) throw new Error(`Unknown resource: ${resourceKey}`);
  if (resource.value <= 0) return { consumed: false, state: current };
  resource.value -= 1;
  return { consumed: true, state: current };
}
