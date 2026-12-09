# Référentiels CLTOOLS

Les données du jeu (bâtiments, extensions, véhicules, prix, formations) sont rassemblées ici, **une seule fois**,
au lieu d'être recopiées dans chaque script. CLTOOLS et chaque script séparé les lisent avec `chargeur.js`.

## Fichiers

Chaque fichier a la même forme : `{ "meta": { version, generated, description }, "data": … }`.

| Fichier | Contenu de `data` | Clé |
|---|---|---|
| `buildings.json` | nom, groupe d'extensions, groupe de véhicules, école qui forme le personnel, activation manuelle | type de bâtiment (`building_type`) |
| `extensions.json` | libellé, types de bâtiments concernés, extensions `{ caption, price }` | groupe (`centre_secours`, `hopital`…) |
| `vehicles.json` | nom du jeu, libellé long, **prix**, effectifs min/max, groupes de bâtiments, extension requise, formations, tracteurs (remorques) | type de véhicule (`vehicle_type`) |
| `vehicle-groups.json` | véhicules achetables par groupe de bâtiments, dans l'ordre d'affichage | groupe |
| `educations.json` | `schools` : formations par école `{ key, idx, label }` ; `labels` : libellés longs | type de l'école |

Exemple (`vehicles.json`) :

```json
"25": { "caption": "VSAV", "label": null, "price": 5000, "personnel": { "min": 3, "max": 3 },
        "buildingGroups": ["centre_secours"],
        "requiredExtension": { "centre_secours": "Service de Santé et de Secours Médical" },
        "educations": [], "tractors": null }
```

## Utilisation dans un script

1. Copier `chargeur.js` dans le script (avec `@grant GM.getValue` et `@grant GM.setValue`).
2. Lire un référentiel : `const vehicles = await cltData('vehicles');` puis `vehicles[25].price`.

Le chargeur lit le fichier **au plus une fois par jour** et garde la dernière copie : si le fichier est
inaccessible, le script continue avec la copie précédente.

## Mise à jour

- Ces fichiers **font foi** : un prix ou un nom qui change se corrige ici, et tous les scripts en profitent
  le lendemain (ou tout de suite après « Rafraîchir les données »).
- Augmenter `meta.version` quand la **forme** d'un fichier change (champ renommé ou supprimé).
- `tools/extraire-referentiels.js` a servi à la première extraction depuis les tables de `cltools.js`.
  Ne le relancer que pour repartir de ces tables : il écrase les fichiers.
- `CONTROLE.md` liste les écarts trouvés à l'extraction (noms différents, prix manquants) : à vérifier dans le jeu.
