# Manual Foundry Smoke Test

Run this checklist in a cloned Foundry VTT 13.351 world using D&D 5e 5.3.3 and Runyth Order 1.0.4.

## Foundation and startup

- [ ] Enable Runyth Order and this module, reload the world, and confirm no `provider.coreApi must be an object` error identifies this module.
- [ ] Confirm the Runyth Order provider list contains **Runyth Order: Class Heavenly Restriction** once.
- [ ] Confirm the dashboard still opens if provider registration is deliberately unavailable in a development test.

## Default selector regression

- [ ] Leave **Hierarchical Actor Picker** disabled.
- [ ] Open the dashboard and verify the simple searchable Actor select remains the default.
- [ ] Verify pure Fighters, multiclass Fighters, non-Fighters, and custom-class Actors show correct class summaries, total levels, and Fighter levels.
- [ ] Resize continuously from each edge and corner; confirm pointer tracking remains fluid.
- [ ] Close and reopen the dashboard; confirm saved geometry is restored and another launcher invocation focuses the existing window without visible rerendering.

## Hierarchical picker performance regression

- [ ] Create or use a large Actor hierarchy, including a target folder with nested familiar folders.
- [ ] Enable **Hierarchical Actor Picker**.
- [ ] Select the target Actor folder and disable recursive inclusion.
- [ ] Open the dashboard and immediately resize it before opening the picker; confirm there is no initial lag spike.
- [ ] Confirm the picker tree is not populated until the hierarchy control is opened.
- [ ] Open the picker and verify the loading message is replaced progressively without freezing window movement or resizing.
- [ ] Type rapidly into the picker search and confirm results update smoothly.
- [ ] Confirm Actors in subfolders are excluded while recursion is disabled.
- [ ] Re-enable recursion and confirm nested Actors appear.
- [ ] Apply a valid regex and confirm only matching Actors appear.
- [ ] Apply an invalid regex and confirm a warning appears without a dashboard crash.
- [ ] Delete the configured folder and confirm selection fails closed instead of broadening to all Actors.

## Content and Actor workflows

- [ ] Import content into an empty cloned world and confirm one subclass plus seven features are created.
- [ ] Run import again and confirm no duplicates are created.
- [ ] Modify one managed world Item, run update, and confirm it is updated.
- [ ] Install the subclass on a Fighter level 3 or higher and confirm the selected Strength/Dexterity choice is stored.
- [ ] Synchronise at levels 3, 7, 10, 15, and 18 and confirm only unlocked features are present.
- [ ] Complete a long rest and confirm resources reset.
- [ ] Uninstall and confirm only module-managed embedded Items, effects, flags, and resources are removed.

## Console attribution

- [ ] Review the browser console with all normal world modules enabled.
- [ ] Attribute each warning to its detected package before treating it as a Heavenly Restriction issue.
- [ ] Confirm no V1 Application, global FilePicker, global loadTemplates, private API, or provider descriptor warning identifies this module.
