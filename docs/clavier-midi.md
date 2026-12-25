# Jouer SodorPiano depuis un vrai clavier

Marche à suivre pour le Yamaha P-225, valable aussi pour un clavier MIDI comme le M-Audio Oxygen Pro 61.

La prise en charge MIDI a été testée avec des claviers simulés, dans Chromium et Firefox. **L'essai avec un vrai clavier reste à faire.**

## 1. Brancher le clavier

1. Relier la prise **[USB TO HOST]** du P-225 (USB type B) à l'ordinateur, directement, sans hub. Yamaha demande un câble de moins de 3 m, et pas un câble USB 3.0.
2. Allumer le piano.

Sous Windows, Yamaha demande d'installer le [Yamaha Steinberg USB Driver](https://usa.yamaha.com/products/musical_instruments/pianos/p_series/p-225/downloads.html) pour l'audio par USB. Son manuel ne dit pas s'il le faut aussi pour le MIDI : essayer d'abord sans, et l'installer si le piano n'est pas détecté.

## 2. Ouvrir SodorPiano

Utiliser **Chrome, Edge ou Firefox** (Safari ne gère pas le MIDI).

- **Sur le site** : la page doit être en HTTPS, et la copie du dépôt que sert le site doit être à jour (`git pull`).
- **En local**, depuis WSL :

  ```bash
  npm install
  npm run dev
  ```

  puis ouvrir <http://localhost:5173/SodorPiano/index.src.html>.

## 3. Connecter

1. Cliquer sur **Connect MIDI** et accepter la demande d'accès.
2. Le nom du clavier s'affiche en bas de la page.
3. Attendre que « (loading sounds…) » disparaisse : avant cela, des notes peuvent manquer ou arriver en retard.

## 4. Couper le son propre du piano

Sans ce réglage, on entend à la fois le P-225 et SodorPiano.

Maintenir **[METRONOME]** et **[RHYTHM]**, et appuyer sur le **si au-dessus du do central**. Refaire la même chose pour rétablir le son.

Le manuel Yamaha appelle cette touche **B3**, mais SodorPiano l'affiche **B4** : Yamaha numérote les octaves un cran plus bas.

## 5. Ce qu'il faut essayer

- [ ] Une note seule : la bonne touche s'allume, et reste allumée tant qu'on la tient.
- [ ] Le retard entre la touche et le son est acceptable.
- [ ] Jouer doucement puis fort : le son change (Sodor Grand seulement ; les autres sons ont un niveau fixe).
- [ ] La pédale prolonge les notes, et les coupe quand on la relâche, sauf celles des touches encore tenues.
- [ ] De grands accords avec la pédale, sans craquements.
- [ ] Débrancher puis rebrancher le câble : le piano est reconnu sans recharger la page.

## 6. Enregistrer ce qu'on joue

1. Cliquer sur **Record**, puis choisir le tempo et la mesure (2/4, 3/4, 4/4 ou 6/8).
2. Cliquer sur **Start recording**. Le métronome compte une mesure, puis continue.
3. Jouer en suivant les battements. Rien ne presse : les mesures vides du début sont retirées, et une levée jouée pendant le décompte est gardée.
4. Cliquer sur **Stop recording**, puis enregistrer :
   - **Save MusicXML** : une partition, à ouvrir dans MuseScore. Le rythme est arrondi à la double croche et au triolet de croches.
   - **Save MIDI** : le jeu exact, avec les nuances et la pédale.

**Play Song** fait réentendre ce qui a été joué, et non la partition arrondie. Pour voir la partition gravée, cliquer sur **Simple staff**, qui devient **Full score**.

La partition est un brouillon. À vérifier dans MuseScore : la main qui joue chaque note, les voix, la tonalité, et les passages plus rapides que la double croche (trilles, ornements), que l'arrondi écrase.

Pour jouer librement, sans métronome, décocher **Click while playing** et garder le fichier MIDI : le rythme de la partition n'aurait pas de sens.

L'enregistrement n'existe que dans la page : le sauvegarder avant de la fermer.

## En cas de problème

| Ce qui se passe | Que faire |
|---|---|
| `MIDI: plug in a keyboard` | Vérifier le câble (certains ne servent qu'à la charge) et que le piano est allumé. Sous Windows, installer le pilote Yamaha. |
| `MIDI blocked: allow it in the site settings` | Autoriser le MIDI dans les réglages du site (icône à gauche de l'adresse), puis recharger. |
| `MIDI keyboard used by another program` | Fermer les autres logiciels de musique, puis recliquer sur **Connect MIDI**. |
| `MIDI needs Chrome, Edge or Firefox, over HTTPS` | Changer de navigateur, ou ouvrir la page en HTTPS ou sur `localhost`. |
| Chaque note s'entend deux fois | Couper le son propre du piano (étape 4). |
| Le nom du clavier s'affiche, mais aucun son | Vérifier le volume et la sortie audio de l'ordinateur : le P-225 est aussi une sortie audio USB, que le système a pu choisir. |
| Le son arrive en retard | Éviter un casque ou une enceinte Bluetooth. |
| La partition enregistrée est décalée ou pleine de doubles croches | Jouer plus près des battements, ou à un tempo plus lent. |
| Le piano s'éteint tout seul | C'est son extinction automatique, après environ 15 minutes sans jouer. Pour la désactiver, l'allumer en tenant la touche la plus grave. |

La pédale est soit enfoncée, soit relâchée : la demi-pédale n'est pas prise en charge.

## Mettre une nouvelle version en ligne

Le site sert les fichiers construits et enregistrés dans le dépôt. Après une modification du code :

```bash
npm test
npm run deploy
git add index.html assets
git commit
git push
```

Puis faire un `git pull` dans la copie du dépôt que sert le site, si elle ne se met pas à jour toute seule.

Pour revenir aux fichiers servis précédents sans toucher au code source, annuler le dernier commit de construction (son titre commence par `build:`) :

```bash
git log --oneline -3 -- index.html    # le premier de la liste
git revert <commit>
git push
```

## Source

Réglages du piano : [manuel de référence P-225/P-223](https://usa.yamaha.com/files/download/other_assets/4/2145734/P-225_P-223_Reference_Manual_En_C0.pdf) (en anglais), pages 8, 46 et 52.
