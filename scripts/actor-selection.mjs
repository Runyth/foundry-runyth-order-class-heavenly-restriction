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
  const folder = document?.folder ?? document?._source?.folder ?? null;
  if (!folder) return null;
  return typeof folder === "string" ? folder : folder.id ?? null;
}

function sortByName(entries, locale = "en") {
  return [...entries].sort((a, b) => String(a.name).localeCompare(String(b.name), locale));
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

export function getDescendantFolderIds(folders, rootFolderId) {
  const actorFolders = toArray(folders).filter((folder) => folder?.type === "Actor");
  const descendants = new Set([rootFolderId]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const folder of actorFolders) {
      if (descendants.has(folder.id)) continue;
      if (descendants.has(folderId(folder))) {
        descendants.add(folder.id);
        changed = true;
      }
    }
  }
  return descendants;
}

export function filterActorsForPicker(actors, folders, options = {}) {
  const folderIdFilter = String(options.folderId ?? "").trim();
  const recursive = options.recursive !== false;
  const nameRegex = String(options.nameRegex ?? "").trim();
  const actorFolders = toArray(folders).filter((folder) => folder?.type === "Actor");
  let allowedFolderIds = null;
  let folderMissing = false;

  if (folderIdFilter) {
    const selectedFolderExists = actorFolders.some((folder) => folder.id === folderIdFilter);
    if (!selectedFolderExists) {
      allowedFolderIds = new Set();
      folderMissing = true;
    } else {
      allowedFolderIds = recursive
        ? getDescendantFolderIds(actorFolders, folderIdFilter)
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
  const actorFolders = toArray(folders).filter((folder) => folder?.type === "Actor");
  const visibleActors = toArray(actors);
  const actorsByFolder = new Map();
  for (const actor of visibleActors) {
    const id = folderId(actor);
    const entries = actorsByFolder.get(id) ?? [];
    entries.push(actor);
    actorsByFolder.set(id, entries);
  }

  const childrenByFolder = new Map();
  for (const folder of actorFolders) {
    const parentId = folderId(folder);
    const entries = childrenByFolder.get(parentId) ?? [];
    entries.push(folder);
    childrenByFolder.set(parentId, entries);
  }

  const visibleFolderIds = new Set();
  for (const actor of visibleActors) {
    let currentId = folderId(actor);
    const visited = new Set();
    while (currentId && !visited.has(currentId)) {
      visited.add(currentId);
      visibleFolderIds.add(currentId);
      currentId = folderId(actorFolders.find((folder) => folder.id === currentId));
    }
  }

  const rows = [];
  const appendActor = (actor, depth) => {
    const profile = getActorClassProfile(actor);
    rows.push({
      type: "actor",
      id: actor.id,
      name: actor.name,
      depth,
      ...profile
    });
  };
  const appendFolder = (folder, depth) => {
    if (!visibleFolderIds.has(folder.id)) return;
    rows.push({ type: "folder", id: folder.id, name: folder.name, depth });
    for (const actor of sortByName(actorsByFolder.get(folder.id) ?? [], locale)) appendActor(actor, depth + 1);
    for (const child of sortByName(childrenByFolder.get(folder.id) ?? [], locale)) appendFolder(child, depth + 1);
  };

  if (rootFolderId) {
    const rootFolder = actorFolders.find((folder) => folder.id === rootFolderId);
    if (rootFolder) appendFolder(rootFolder, 0);
    return rows;
  }

  for (const actor of sortByName(actorsByFolder.get(null) ?? [], locale)) appendActor(actor, 0);
  for (const folder of sortByName(childrenByFolder.get(null) ?? [], locale)) appendFolder(folder, 0);
  return rows;
}

export function createActorFolderChoices(folders, allFoldersLabel = "All Actor Folders") {
  const actorFolders = toArray(folders).filter((folder) => folder?.type === "Actor");
  const byId = new Map(actorFolders.map((folder) => [folder.id, folder]));
  const depthFor = (folder) => {
    let depth = 0;
    let parentId = folderId(folder);
    const visited = new Set();
    while (parentId && byId.has(parentId) && !visited.has(parentId)) {
      visited.add(parentId);
      depth += 1;
      parentId = folderId(byId.get(parentId));
    }
    return depth;
  };
  const choices = { "": allFoldersLabel };
  const pathFor = (folder) => {
    const names = [folder.name];
    let parentId = folderId(folder);
    const visited = new Set();
    while (parentId && byId.has(parentId) && !visited.has(parentId)) {
      visited.add(parentId);
      const parent = byId.get(parentId);
      names.unshift(parent.name);
      parentId = folderId(parent);
    }
    return names.join(" / ");
  };
  for (const folder of [...actorFolders].sort((a, b) => pathFor(a).localeCompare(pathFor(b), "en"))) {
    choices[folder.id] = `${"— ".repeat(depthFor(folder))}${folder.name}`;
  }
  return choices;
}
