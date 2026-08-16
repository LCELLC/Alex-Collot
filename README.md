# Alexandre Collot — Chef exécutif & chef privé

Site vitrine statique, orienté restauration et prestations de chef privé.
Aucune dépendance, aucun build : il suffit d'ouvrir `index.html` ou de servir le dossier tel quel.

## Structure

```
index.html              page unique, contenu FR (langue par défaut)
assets/css/style.css    styles
assets/js/main.js       bascule FR/EN, menu mobile, apparitions au scroll, galerie
assets/img/             photos des assiettes (.webp + .jpg de repli) + image de partage
```

## Bilingue FR / EN

Le contenu français est écrit directement dans le HTML — la page reste lisible
même sans JavaScript. La traduction anglaise vit dans un attribut `data-en` :

```html
<h3 data-en="Kitchen direction">Direction de cuisine</h3>
```

Pour un attribut (texte alternatif d'image, `aria-label`), on utilise `data-en-attr`,
au format `nom|valeur`, plusieurs paires séparées par `;` :

```html
<img alt="Bouillabaisse servie en salle" data-en-attr="alt|Bouillabaisse served in the dining room">
```

Le choix de langue est mémorisé dans le navigateur (`localStorage`). À la première
visite, la langue suit celle du navigateur.

## Modifier le contenu

- **Textes** : tout est dans `index.html`, section par section (`#services`,
  `#signature`, `#apropos`, `#parcours`, `#expertise`, `#formation`, `#contact`).
  Penser à mettre à jour la version anglaise dans le `data-en` correspondant.
- **Coordonnées** : e-mail et WhatsApp apparaissent dans le menu mobile, la section
  contact, le pied de page et le bloc `application/ld+json` en bas de page.
- **Photos** : remplacer les fichiers dans `assets/img/` en gardant les mêmes noms,
  ou ajouter une assiette en dupliquant un bloc `<button class="plate ...">` dans
  la galerie. Les images sont servies en WebP avec repli JPEG :

  ```html
  <picture>
    <source srcset="assets/img/nom.webp" type="image/webp">
    <img src="assets/img/nom.jpg" loading="lazy" width="1170" height="1532" alt="…">
  </picture>
  ```

  Les classes `plate--a` … `plate--e` définissent la place dans la grille.

## Mise en ligne

Le site est déployé sur Vercel (projet `alex-collot`, équipe `lce1`) depuis la
branche `main` du dépôt GitHub : https://alex-collot.vercel.app
Chaque `git push` sur `main` déclenche un nouveau déploiement de production.

- `og:url` et `og:image` pointent vers `alex-collot.vercel.app`. En cas de
  branchement d'un domaine personnalisé, mettre ces deux balises à jour.
- Les polices (Cormorant Garamond, DM Sans) sont chargées depuis Google Fonts.
  Pour un site totalement autonome, les héberger dans `assets/fonts/`.
