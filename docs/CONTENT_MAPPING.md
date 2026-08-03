# Content Mapping

This report maps every supplied subclass rule to its module representation. “Manual” means the rule remains present and visible but is not approximated with unreliable automation.

| Feature | Rule | Implementation |
|---|---|---|
| Arcane Void | Cannot cast spells | D&D 5e `preUseActivity` prevention for spell Items |
| Arcane Void | Cannot use Spell Scrolls | Activity prevention for consumables with scroll type |
| Arcane Void | Cannot benefit from Spellcaster-required features or magic items | Prevention for activities whose structured requirements identify a Spellcaster prerequisite; passive or unstructured benefits remain a GM audit responsibility |
| Arcane Void | May use magic items not requiring Spellcasting | No blanket magic-item prohibition |
| Superhuman Physique | Walking speed +10 feet | Transfer Active Effect, additive movement change |
| Superhuman Physique | Advantage on Athletics and Acrobatics | Transfer Active Effect using D&D 5e skill-advantage flags |
| Superhuman Physique | Double Long and High Jump | Manual; canonical text retained |
| Superhuman Physique | No running start required | Manual; canonical text retained |
| Arcane Interference | Visible caster within 30 feet | Manual trigger qualification |
| Arcane Interference | Spell level no higher than proficiency bonus | Chat card states current threshold |
| Arcane Interference | Reaction | Feature Item and workflow activation metadata |
| Arcane Interference | Constitution save | Chat card instruction |
| Arcane Interference | DC formula | Deterministic calculation using selected Strength or Dexterity |
| Arcane Interference | Spell fails and slot is expended | Manual result application; text retained |
| Arcane Interference | Proficiency-bonus uses, long-rest recovery | Module resource state and long-rest hook |
| Arcane Rejection | Resistance to spell damage | Manual because v13 D&D 5e lacks a safe general damage-provenance rule for this exact clause |
| Arcane Rejection | Move 10 feet after succeeding against a spell | Manual trigger and movement; text retained |
| Perfect Parry | Triggered by melee weapon hit | Manual trigger qualification |
| Perfect Parry | Reduction formula | Public Foundry Roll API |
| Perfect Parry | Counterattack if damage becomes zero | Manual result-dependent attack |
| Perfect Parry | Proficiency-bonus uses, long-rest recovery | Module resource state and long-rest hook |
| Heavenly Awareness | Blindsight 10 feet | Transfer Active Effect with upgrade mode |
| Heavenly Awareness | Perception advantage | Transfer Active Effect |
| Heavenly Awareness | Invisible creature clause | Manual system adjudication; text retained |
| Heavenly Awareness | Recognise nonphysical magical illusions | Manual observation adjudication |
| Heavenly Awareness | Cannot be Surprised while conscious | Manual because consciousness and surprise state require encounter context |
| Absolute Restriction | Bonus Action, one minute, once per long rest | Feature metadata, module resource, 60-second/10-round effect |
| Absolute Restriction | Movement doubled | Timed Active Effect for configured movement modes |
| Absolute Restriction | Additional Reaction | Manual; chat reminder |
| Absolute Restriction | Ignore Difficult Terrain | Manual; chat reminder |
| Absolute Restriction | Move across vertical surfaces and liquids | Manual; chat reminder |
| Absolute Restriction | Opportunity Attacks with Advantage | Manual; chat reminder |
| Absolute Restriction | Action Surge grants all-damage resistance | Manual conditional timing; chat reminder |

The module intentionally does not simulate missing context by applying broader permanent effects that would change the supplied rules.
