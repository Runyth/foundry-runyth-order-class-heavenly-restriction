// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import {
  FEATURE_LEVELS,
  MODULE_ID,
  MODULE_TITLE,
  MODULE_VERSION,
  PROVIDER_ID,
  SOURCE_SCHEMA_VERSION
} from "./constants.mjs";

const SOURCE = Object.freeze({
  custom: "Runyth Order Homebrew",
  rules: "2024",
  revision: 1,
  license: "CC BY-SA 4.0",
  book: "Runyth Order"
});

const commonFlags = (contentId, minimumLevel) => ({
  "runyth-order": {
    source: {
      moduleId: MODULE_ID,
      providerId: PROVIDER_ID,
      version: MODULE_VERSION,
      schemaVersion: SOURCE_SCHEMA_VERSION,
      contentId
    }
  },
  [MODULE_ID]: {
    contentId,
    minimumLevel
  }
});

const feature = ({ id, name, level, description, img, activation = "", uses = null, effects = [] }) => ({
  id,
  name,
  level,
  description,
  img,
  activation,
  uses,
  effects
});

export const CONTENT_PACKAGE = Object.freeze({
  schemaVersion: SOURCE_SCHEMA_VERSION,
  module: Object.freeze({
    id: MODULE_ID,
    title: MODULE_TITLE,
    version: MODULE_VERSION
  }),
  subclass: Object.freeze({
    id: "heavenly-restriction",
    name: "Heavenly Restriction",
    classIdentifier: "fighter",
    rules: "2024",
    img: "icons/magic/control/silhouette-hold-change-blue.webp",
    description: `<p>Those born with a Heavenly Restriction possess no connection to the arcane. They can never cast spells, channel magical energy, or manipulate the Weave. Instead, their bodies compensate for this absence by reaching impossible physical potential. Their reflexes become unmatched. Their senses surpass ordinary perception. Their movements transcend natural limitations. Against ordinary warriors, they are overwhelming martial combatants. Against spellcasters, they become living anomalies: Souls so empty that magic itself struggles to exist around them.</p>`,
    features: Object.freeze([
      feature({
        id: "arcane-void",
        name: "Arcane Void",
        level: 3,
        img: "icons/magic/defensive/shield-barrier-deflect-teal.webp",
        description: `<p>Your soul is forever closed to magic.</p><p>You permanently gain the following limitations:</p><ul><li>You cannot cast spells by any means.</li><li>You cannot use Spell Scrolls.</li><li>You cannot benefit from any feature or magic item that requires you to be a Spellcaster.</li></ul><p>You may still attune to and use magic items that do not require Spellcasting.</p>`
      }),
      feature({
        id: "superhuman-physique",
        name: "Superhuman Physique",
        level: 3,
        img: "icons/skills/movement/figure-running-gray.webp",
        description: `<p>Your body develops beyond mortal limitations.</p><p>You gain the following benefits:</p><ul><li>Your walking speed increases by 10 feet.</li><li>You have Advantage on Athletics and Acrobatics ability checks.</li><li>Your Long Jump and High Jump distances are doubled.</li><li>You no longer require a running start to perform Long Jumps or High Jumps.</li></ul>`,
        effects: [
          {
            name: "Superhuman Physique",
            img: "icons/skills/movement/figure-running-gray.webp",
            transfer: true,
            disabled: false,
            changes: [
              { key: "system.attributes.movement.walk", mode: 2, value: "10", priority: 20 },
              { key: "flags.dnd5e.advantage.skill.ath", mode: 5, value: "true", priority: 20 },
              { key: "flags.dnd5e.advantage.skill.acr", mode: 5, value: "true", priority: 20 }
            ],
            flags: commonFlags("superhuman-physique-effect", 3)
          }
        ]
      }),
      feature({
        id: "arcane-interference",
        name: "Arcane Interference",
        level: 3,
        img: "icons/magic/control/debuff-energy-hold-blue-yellow.webp",
        activation: "reaction",
        uses: "@prof",
        description: `<p>The emptiness of your soul disrupts nearby spellcasting.</p><p>When a creature you can see within 30 feet casts a spell whose level is equal to or lower than your current Proficiency Bonus, you may use your Reaction to interfere with its casting.</p><p>The caster must make a Constitution Saving Throw.</p><p><strong>Spell Save DC = 8 + your Proficiency Bonus + your Strength or Dexterity modifier (chosen when you gain this subclass).</strong></p><p>On a failed save: The spell fails. The spell slot is still expended. You may use this feature a number of times equal to your Proficiency Bonus, regaining all expended uses after a Long Rest.</p>`
      }),
      feature({
        id: "arcane-rejection",
        name: "Arcane Rejection",
        level: 7,
        img: "icons/magic/defensive/armor-shield-barrier-steel.webp",
        description: `<p>Your body instinctively rejects supernatural influence.</p><p>You gain the following benefits:</p><ul><li>You gain Resistance to damage from spells.</li><li>Whenever you succeed on a Saving Throw against a spell, you may immediately move up to 10 feet without provoking Opportunity Attacks.</li></ul>`
      }),
      feature({
        id: "perfect-parry",
        name: "Perfect Parry",
        level: 10,
        img: "icons/skills/melee/swords-parry-block-blue.webp",
        activation: "reaction",
        uses: "@prof",
        description: `<p>Your reflexes have reached superhuman levels.</p><p>When you are hit by a melee weapon attack, you may use your Reaction to reduce the damage by: <strong>1d10 + your Proficiency Bonus + your Strength modifier.</strong></p><p>If this reduces the damage to 0, you may immediately make one melee weapon attack against the attacker as part of the same Reaction.</p><p>You may use this feature a number of times equal to your Proficiency Bonus, regaining all expended uses after a Long Rest.</p>`
      }),
      feature({
        id: "heavenly-awareness",
        name: "Heavenly Awareness",
        level: 15,
        img: "icons/magic/perception/eye-ringed-glow-angry-teal.webp",
        description: `<p>Your senses have evolved beyond those of ordinary mortals.</p><p>You gain the following benefits:</p><ul><li>You gain Blindsight out to 10 feet.</li><li>You have Advantage on Wisdom (Perception) checks.</li><li>Invisible creatures within your Blindsight gain no benefit from being Invisible against you.</li><li>You automatically recognize purely magical illusions after observing them, provided they possess no physical substance.</li><li>You cannot be Surprised while conscious.</li></ul>`,
        effects: [
          {
            name: "Heavenly Awareness",
            img: "icons/magic/perception/eye-ringed-glow-angry-teal.webp",
            transfer: true,
            disabled: false,
            changes: [
              { key: "system.attributes.senses.blindsight", mode: 4, value: "10", priority: 20 },
              { key: "flags.dnd5e.advantage.skill.prc", mode: 5, value: "true", priority: 20 }
            ],
            flags: commonFlags("heavenly-awareness-effect", 15)
          }
        ]
      }),
      feature({
        id: "absolute-restriction",
        name: "Absolute Restriction",
        level: 18,
        img: "icons/magic/control/buff-strength-muscle-damage-orange.webp",
        activation: "bonus",
        uses: "1",
        description: `<p>As a Bonus Action, you may release the full potential of your Heavenly Restriction for 1 minute. Once you use this feature, you cannot use it again until you finish a Long Rest.</p><p>While this feature is active:</p><ul><li>Your movement speed is doubled.</li><li>You gain one additional Reaction every round.</li><li>You ignore Difficult Terrain.</li><li>You can move across vertical surfaces and liquids without falling, provided you do not end your movement there.</li><li>Your Opportunity Attacks are made with Advantage.</li><li>Whenever you use Action Surge, you gain Resistance to all damage until the start of your next turn.</li></ul>`
      })
    ])
  })
});

export function createFeatureSource(featureData) {
  return {
    name: featureData.name,
    type: "feat",
    img: featureData.img,
    system: {
      description: { value: featureData.description, chat: "" },
      source: { ...SOURCE },
      identifier: featureData.id,
      type: { value: "class", subtype: "" },
      prerequisites: { level: featureData.level, repeatable: false },
      properties: [],
      requirements: `Fighter ${featureData.level} (Heavenly Restriction)`,
      uses: {
        spent: 0,
        max: featureData.uses ?? "",
        recovery: featureData.uses ? [{ period: "lr", type: "recoverAll" }] : []
      },
      activities: {},
      enchant: {}
    },
    effects: structuredClone(featureData.effects),
    flags: commonFlags(featureData.id, featureData.level)
  };
}

function createAdvancement(features, itemUuidByContentId) {
  const levels = [...new Set(features.map((entry) => entry.level))].sort((a, b) => a - b);
  return levels.map((level) => ({
    _id: `hrgrantlevel${String(level).padStart(2, "0")}xx`,
    type: "ItemGrant",
    configuration: {
      items: features
        .filter((entry) => entry.level === level)
        .map((entry) => ({ uuid: itemUuidByContentId[entry.id], optional: false })),
      optional: false,
      spell: null
    },
    value: {},
    level,
    title: "Subclass Features"
  }));
}

export function createSubclassSource(contentPackage, itemUuidByContentId) {
  const subclass = contentPackage.subclass;
  return {
    name: subclass.name,
    type: "subclass",
    img: subclass.img,
    system: {
      description: { value: subclass.description, chat: "" },
      source: { ...SOURCE },
      identifier: subclass.id,
      classIdentifier: subclass.classIdentifier,
      advancement: createAdvancement(subclass.features, itemUuidByContentId),
      spellcasting: { progression: "none", ability: "", preparation: { formula: "" } }
    },
    effects: [],
    flags: commonFlags(subclass.id, 3)
  };
}

export function createWorldItemSources(contentPackage, itemUuidByContentId) {
  const featureSources = contentPackage.subclass.features.map(createFeatureSource);
  return [...featureSources, createSubclassSource(contentPackage, itemUuidByContentId)];
}

export function validateContentPackage(contentPackage) {
  const errors = [];
  if (contentPackage?.schemaVersion !== SOURCE_SCHEMA_VERSION) errors.push("Unsupported schemaVersion.");
  if (contentPackage?.module?.id !== MODULE_ID) errors.push("Unexpected module ID.");
  if (contentPackage?.subclass?.classIdentifier !== "fighter") errors.push("Subclass must target Fighter.");
  const features = contentPackage?.subclass?.features;
  if (!Array.isArray(features) || features.length !== 7) errors.push("Exactly seven feature records are required.");
  if (Array.isArray(features)) {
    const ids = new Set();
    for (const entry of features) {
      if (!entry.id || !entry.name || !entry.description) errors.push("Feature records require id, name, and description.");
      if (FEATURE_LEVELS[entry.id] !== entry.level) errors.push(`Unexpected level for ${entry.id}.`);
      if (ids.has(entry.id)) errors.push(`Duplicate feature ID: ${entry.id}.`);
      ids.add(entry.id);
    }
  }
  return { valid: errors.length === 0, errors };
}
