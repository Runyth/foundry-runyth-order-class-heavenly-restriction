// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
function toArray(collection) {
  if (!collection) return [];
  if (Array.isArray(collection)) return collection;
  return Array.from(collection);
}

function normaliseIdentifier(value) {
  return String(value ?? "")
    .trim()
    .toLocaleLowerCase("en")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function folderId(document) {
  const folder = document?.folder ?? null;
  if (!folder) return null;
  return typeof folder === "string" ? folder : folder.id ?? null;
}

function sortByName(entries, locale = "en") {
  return [...entries].sort((a, b) => String(a.name).localeCompare(String(b.name), locale));
}

function createActorFolderIndex(folders) {
  const actorFolders = [];
  const byId = new Map();
  const childrenByParent = new Map();

  for (const folder of toArray(folders)) {
    if (folder?.type !== "Actor") continue;
    actorFolders.push(folder);
    byId.set(folder.id, folder);
    const parentId = folderId(folder);
    const children = childrenByParent.get(parentId) ?? [];
    children.push(folder);
    childrenByParent.set(parentId, children);
  }

  return { actorFolders, byId, childrenByParent };
}

export function getClassIdentifier(item) {
  if (!item || item.type !== "class") return "";
  let publicIdentifier = "";
  try {
    publicIdentifier = item.identifier;
  } catch {
    publicIdentifier = "";
  }
  return normaliseIdentifier(publicIdentifier)
    || normaliseIdentifier(item.system?.identifier)
    || normaliseIdentifier(item.name);
}

export function getClassLevel(item) {
  const level = Number(item?.system?.levels ?? item?.system?.level ?? item?.levels ?? 0);
  return Number.isFinite(level) && level > 0 ? level : 0;
}

export function getActorClassProfile(actor) {
  const classes = toArray(actor?.items)
    .filter((item) => item?.type === "class")
    .map((item) => ({
      identifier: getClassIdentifier(item),
      name: String(item.name ?? "").trim() || getClassIdentifier(item),
      level: getClassLevel(item)
    }))
    .filter((entry) => entry.identifier || entry.name)
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  const summedLevel = classes.reduce((total, entry) => total + entry.level, 0);
  const preparedLevel = Number(actor?.system?.details?.level?.value ?? actor?.system?.details?.level);
  const totalLevel = Number.isFinite(preparedLevel) && preparedLevel >= 0 ? preparedLevel : summedLevel;
  const fighterLevel = classes.find((entry) => entry.identifier === "fighter")?.level ?? 0;

  return {
    classes,
    classSummary: classes.map((entry) => `${entry.name} ${entry.level}`).join(" / "),
    fighterLevel,
    totalLevel
  };
}

function collectDescendantFolderIds(childrenByParent, rootFolderId) {
  const descendants = new Set([rootFolderId]);
  const pending = [rootFolderId];
  while (pending.length) {
    const current = pending.pop();
    for (const child of childrenByParent.get(current) ?? []) {
      if (descendants.has(child.id)) continue;
      descendants.add(child.id);
      pending.push(child.id);
    }
  }
  return descendants;
}

export function getDescendantFolderIds(folders, rootFolderId) {
  return collectDescendantFolderIds(createActorFolderIndex(folders).childrenByParent, rootFolderId);
}

export function filterActorsForPicker(actors, folders, options = {}) {
  const folderIdFilter = String(options.folderId ?? "").trim();
  const recursive = options.recursive !== false;
  const nameRegex = String(options.nameRegex ?? "").trim();
  const folderIndex = createActorFolderIndex(folders);
  let allowedFolderIds = null;
  let folderMissing = false;

  if (folderIdFilter) {
    if (!folderIndex.byId.has(folderIdFilter)) {
      allowedFolderIds = new Set();
      folderMissing = true;
    } else {
      allowedFolderIds = recursive
        ? collectDescendantFolderIds(folderIndex.childrenByParent, folderIdFilter)
        : new Set([folderIdFilter]);
    }
  }

  let regex = null;
  let regexError = null;
  if (nameRegex) {
    try {
      regex = new RegExp(nameRegex, "i");
    } catch (error) {
      regexError = error.message ?? String(error);
    }
  }

  const filtered = toArray(actors).filter((actor) => {
    if (actor?.type !== "character") return false;
    if (allowedFolderIds && !allowedFolderIds.has(folderId(actor))) return false;
    if (regex && !regex.test(String(actor.name ?? ""))) return false;
    return true;
  });

  return {
    actors: sortByName(filtered, options.locale),
    folderMissing,
    regexError
  };
}

export function buildActorPickerRows(actors, folders, options = {}) {
  const locale = options.locale ?? "en";
  const rootFolderId = String(options.rootFolderId ?? "").trim();
  const { byId, childrenByParent } = createActorFolderIndex(folders);
  const visibleActors = toArray(actors);
  const actorsByFolder = new Map();

  for (const actor of visibleActors) {
    const id = folderId(actor);
    const entries = actorsByFolder.get(id) ?? [];
    entries.push(actor);
    actorsByFolder.set(id, entries);
  }

  const visibleFolderIds = new Set();
  for (const actor of visibleActors) {
    let currentId = folderId(actor);
    const visited = new Set();
    while (currentId && !visited.has(currentId)) {
      visited.add(currentId);
      visibleFolderIds.add(currentId);
      currentId = folderId(byId.get(currentId));
    }
  }

  const rows = [];
  const actorProfiles = options.actorProfiles;
  const actorRow = (actor, depth) => ({
    type: "actor",
    id: actor.id,
    name: actor.name,
    depth,
    ...(actorProfiles?.get(actor.id) ?? getActorClassProfile(actor))
  });

  const appendFolderTree = (rootFolder, initialDepth) => {
    const stack = [{ folder: rootFolder, depth: initialDepth, stage: 0 }];
    while (stack.length) {
      const current = stack.pop();
      if (current.stage === 0) {
        if (!visibleFolderIds.has(current.folder.id)) continue;
        rows.push({
          type: "folder",
          id: current.folder.id,
          name: current.folder.name,
          depth: current.depth
        });
        for (const actor of sortByName(actorsByFolder.get(current.folder.id) ?? [], locale)) {
          rows.push(actorRow(actor, current.depth + 1));
        }
        const children = sortByName(childrenByParent.get(current.folder.id) ?? [], locale);
        for (let index = children.length - 1; index >= 0; index -= 1) {
          stack.push({ folder: children[index], depth: current.depth + 1, stage: 0 });
        }
      }
    }
  };

  if (rootFolderId) {
    const rootFolder = byId.get(rootFolderId);
    if (rootFolder) appendFolderTree(rootFolder, 0);
    return rows;
  }

  for (const actor of sortByName(actorsByFolder.get(null) ?? [], locale)) rows.push(actorRow(actor, 0));
  for (const folder of sortByName(childrenByParent.get(null) ?? [], locale)) appendFolderTree(folder, 0);
  return rows;
}

export function createActorFolderChoices(folders, allFoldersLabel = "All Actor Folders") {
  const { actorFolders, byId } = createActorFolderIndex(folders);
  const pathCache = new Map();
  const depthCache = new Map();

  const describe = (folder) => {
    if (pathCache.has(folder.id)) {
      return { path: pathCache.get(folder.id), depth: depthCache.get(folder.id) };
    }

    const lineage = [];
    const visited = new Set();
    let current = folder;
    while (current && !visited.has(current.id) && !pathCache.has(current.id)) {
      visited.add(current.id);
      lineage.push(current);
      current = byId.get(folderId(current));
    }

    let names = [];
    let depth = 0;
    if (current && pathCache.has(current.id)) {
      names = pathCache.get(current.id).split(" / ");
      depth = depthCache.get(current.id) + 1;
    }

    for (let index = lineage.length - 1; index >= 0; index -= 1) {
      const entry = lineage[index];
      names = [...names, entry.name];
      pathCache.set(entry.id, names.join(" / "));
      depthCache.set(entry.id, depth);
      depth += 1;
    }

    return { path: pathCache.get(folder.id), depth: depthCache.get(folder.id) };
  };

  const described = actorFolders.map((folder) => ({ folder, ...describe(folder) }));
  described.sort((a, b) => a.path.localeCompare(b.path, "en"));

  const choices = { "": allFoldersLabel };
  for (const { folder, depth } of described) {
    choices[folder.id] = `${"— ".repeat(depth)}${folder.name}`;
  }
  return choices;
}
