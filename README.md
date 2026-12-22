<div align="center">

# Counter-Strike File Tracker

Counter-Strike 2 game files, parsed to JSON.

[Docs](https://bymykel.github.io/counter-strike-file-tracker/) · [Report an issue](https://github.com/ByMykel/counter-strike-file-tracker/issues)

</div>

## items_game.json

The data of every item in the game. It's around 12 MB.

```
https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/items_game.json
```

## Languages

The texts of the game, with one file per language. Each one is between 5 and 9 MB.

```
https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_{language}.json
```

| | | | |
| --- | --- | --- | --- |
| [Bulgarian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_bulgarian.json) | [Chinese (Simplified)](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_schinese.json) | [Chinese (Traditional)](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_tchinese.json) | [Czech](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_czech.json) |
| [Danish](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_danish.json) | [Dutch](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_dutch.json) | [English](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_english.json) | [Finnish](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_finnish.json) |
| [French](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_french.json) | [German](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_german.json) | [Greek](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_greek.json) | [Hungarian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_hungarian.json) |
| [Italian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_italian.json) | [Japanese](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_japanese.json) | [Korean](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_koreana.json) | [Norwegian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_norwegian.json) |
| [Polish](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_polish.json) | [Portuguese](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_portuguese.json) | [Portuguese (Brazil)](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_brazilian.json) | [Romanian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_romanian.json) |
| [Russian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_russian.json) | [Spanish](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_spanish.json) | [Spanish (Latin America)](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_latam.json) | [Swedish](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_swedish.json) |
| [Thai](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_thai.json) | [Turkish](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_turkish.json) | [Ukrainian](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_ukrainian.json) | [Vietnamese](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_vietnamese.json) |

There is also [csgo_schinese_pw.json](https://raw.githubusercontent.com/ByMykel/counter-strike-file-tracker/main/static/csgo_schinese_pw.json), with the texts that are different in the Chinese version of the game (Perfect World).

## How it works

When there is a new version of the game, a workflow downloads the files from Steam with [`steam-user`](https://github.com/DoctorMcKay/node-steam-user), extracts them with [`vpk`](https://www.npmjs.com/package/vpk) and converts them from Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format to JSON with [`@node-steam/vdf`](https://www.npmjs.com/package/@node-steam/vdf).

[How it works](https://bymykel.github.io/counter-strike-file-tracker/how-it-works.html) explains the whole process. The script is based on [csfloat/cs-files](https://github.com/csfloat/cs-files).

## License

[MIT](LICENSE). Not affiliated with Valve. Counter-Strike is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners.
