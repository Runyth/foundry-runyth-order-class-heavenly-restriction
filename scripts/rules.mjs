// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import { FEATURE_LEVELS } from "./constants.mjs";

export function calculateProficiencyBonus(level) {
  const safeLevel = Math.min(20, Math.max(1, Number(level) || 1));
  return 2 + Math.floor((safeLevel - 1) / 4);
}

export function computeArcaneInterferenceDc(proficiencyBonus, abilityModifier) {
  return 8 + Number(proficiencyBonus) + Number(abilityModifier);
}

export function createResourceState(proficiencyBonus, fighterLevel = 20) {
  const max = Math.max(2, Math.min(6, Number(proficiencyBonus) || 2));
  const level = Number(fighterLevel) || 0;
  const arcaneInterferenceMax = level >= FEATURE_LEVELS["arcane-interference"] ? max : 0;
  const perfectParryMax = level >= FEATURE_LEVELS["perfect-parry"] ? max : 0;
  const absoluteRestrictionMax = level >= FEATURE_LEVELS["absolute-restriction"] ? 1 : 0;
  return {
    arcaneInterference: { value: arcaneInterferenceMax, max: arcaneInterferenceMax },
    perfectParry: { value: perfectParryMax, max: perfectParryMax },
    absoluteRestriction: { value: absoluteRestrictionMax, max: absoluteRestrictionMax }
  };
}

export function synchroniseResourceState(resourceState, proficiencyBonus, fighterLevel) {
  const target = createResourceState(proficiencyBonus, fighterLevel);
  const current = structuredClone(resourceState ?? {});
  for (const [key, next] of Object.entries(target)) {
    const previous = current[key] ?? { value: 0, max: 0 };
    const spent = Math.max(0, Number(previous.max) - Number(previous.value));
    current[key] = {
      max: next.max,
      value: Math.max(0, next.max - spent)
    };
  }
  return current;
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
