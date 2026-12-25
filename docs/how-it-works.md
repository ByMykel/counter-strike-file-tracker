---
title: How it works
description: How the files get from the game to this repo.
---

## New versions {#new-versions}

A [workflow](https://github.com/ByMykel/counter-strike-file-tracker/blob/main/.github/workflows/update.yml) asks Steam for the manifest ID of the game, which changes with every version. If it's the same as the one in [`manifestId.txt`](https://github.com/ByMykel/counter-strike-file-tracker/blob/main/static/manifestId.txt), it stops there. If it's new, only the files that changed are downloaded.

> [!NOTE]
> It's scheduled every 15 minutes during Valve's working hours, but GitHub skips most of those runs and it ends up running a few times a day. It can take some hours to get a new version.

## Downloading the files {#downloading}

The game files are split into hundreds of `pak01_XXX.vpk` archives. `pak01_dir.vpk` is the index that says which archive has each file, so [`steam-game-files`](https://github.com/ByMykel/steam-game-files) downloads it first, and then only the parts of the archives with the files that [`download-files.ts`](https://github.com/ByMykel/counter-strike-file-tracker/blob/main/download-files.ts) asks for:

```txt Game files
resource/csgo_{language}.txt
scripts/items/items_game.txt
```

## Parsing them {#parsing}

They're in Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format, and `steam-game-files` converts them to JSON:

```txt items_game.txt
"1200"
{
    "name"             "Name Tag"
    "prefab"           "valve csgo_tool"
    "item_name"        "#CSGO_Tool_Name_Tag"
    "image_inventory"  "econ/tools/tag"
}
```

```json items_game.json
"1200": {
    "name": "Name Tag",
    "prefab": "valve csgo_tool",
    "item_name": "#CSGO_Tool_Name_Tag",
    "image_inventory": "econ/tools/tag"
}
```

Numbers are converted too, so `"007"` is `7`. If a section is repeated, it's merged into one.

After that, the workflow saves the files in [`static`](https://github.com/ByMykel/counter-strike-file-tracker/tree/main/static) and commits them as `chore: update game files (manifest <id>)`.

## Other repos {#other-repos}

A new version also starts the update of the other repos:

1. [counter-strike-image-tracker](https://bymykel.com/counter-strike-image-tracker/) gets the new item images
2. [CSGO-API](https://bymykel.com/CSGO-API/) updates the item data with both
