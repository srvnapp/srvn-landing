# Store listings

[Website overview and release workflow](../README.md)

Draft text for App Store Connect and Google Play Console. **The French needs the reviewer's approval.** The English is a new draft too: the text now in the stores isn't kept in this repository, so compare them before replacing anything.

Add French as **French (Canada)** in both stores. Publish it with the French release, not before.

## App Store

| Field | Limit | English | French (Canada) |
| --- | --- | --- | --- |
| Name | 30 | SRVN: Restaurants & Dishes | SRVN : restos et plats |
| Subtitle | 30 | Find your next great meal | Trouvez où bien manger |
| Promotional text | 170 | Tell SRVN what you feel like eating, explore restaurants near you, and share the dishes worth trying. | Dites à SRVN ce que vous avez envie de manger, explorez les restaurants près de vous et partagez les plats qui valent le détour. |
| Keywords | 100 | food,dining,reviews,nearby,eat,foodie,menu,cuisine,brunch,lunch,dinner,cafe,takeout,local,friends | resto,bouffe,avis,manger,cuisine,brunch,souper,diner,dejeuner,cafe,menu,quartier,sorties,amis |
| Support URL | | https://srvnapp.com/support | https://srvnapp.com/support/fr |
| Marketing URL | | https://srvnapp.com | https://srvnapp.com/fr |
| Privacy policy URL | | https://srvnapp.com/privacy | https://srvnapp.com/privacy/fr |

## Google Play

| Field | Limit | English | French (Canada) |
| --- | --- | --- | --- |
| App name | 30 | SRVN: Restaurants & Dishes | SRVN : restos et plats |
| Short description | 80 | Find restaurants near you, discover dishes and share what’s worth trying. | Trouvez des restos, découvrez des plats et partagez vos coups de cœur. |

## Full description (both stores, limit 4000)

### English

```text
Find your next great meal with SRVN.

ASK FOR WHAT YOU FEEL LIKE
Tell Discovery what you’re in the mood for, in your own words, and get restaurant suggestions that fit.

EXPLORE NEARBY
Browse restaurants around you or in another city, on a list or a map. Save the ones you want to try.

DISCOVER THE DISHES
See which dishes people recommend, with their photos and reviews.

SHARE YOUR FINDS
Review the places you visit, add photos and videos, and rate the dishes you ordered.

FOLLOW PEOPLE WITH GOOD TASTE
Follow friends and food lovers, and see what they’re eating in your feed.

Questions or feedback? Write to support@srvnapp.com.
```

### French (Canada)

```text
Trouvez votre prochain coup de cœur avec SRVN.

DEMANDEZ CE DONT VOUS AVEZ ENVIE
Dites à Découverte ce qui vous tente, dans vos propres mots, et recevez des suggestions de restaurants qui vous conviennent.

EXPLOREZ LES ENVIRONS
Parcourez les restaurants près de vous ou dans une autre ville, en liste ou sur une carte. Enregistrez ceux que vous voulez essayer.

DÉCOUVREZ LES PLATS
Voyez quels plats sont recommandés, avec des photos et des avis.

PARTAGEZ VOS TROUVAILLES
Donnez votre avis sur les endroits que vous visitez, ajoutez des photos et des vidéos, et notez les plats que vous avez commandés.

SUIVEZ DES GENS QUI ONT BON GOÛT
Suivez vos amis et d’autres passionnés, et voyez ce qu’ils mangent dans votre fil.

Des questions ou des commentaires? Écrivez à support@srvnapp.com.
```

## Screenshots

French screenshots can't be made yet: the app has no French screens until stories 2.1 to 2.5 are done. Then capture the same four screens for each store, and replace the English images on `/fr` (`public/app-preview`).

| Screen | English caption | French caption |
| --- | --- | --- |
| Discovery | AI Discovery | Découverte par IA |
| Nearby | Explore nearby | Explorez les environs |
| Restaurant | Discover the dishes | Découvrez les plats |
| Feed | Share your finds | Partagez vos trouvailles |

## For the reviewer

- The website and listings use **vous**, like the French terms. Change them if the app settles on **tu**.
- These words should match the app's: avis (review), plat (dish), fil (feed), Découverte (Discovery), soutien (support).
- The support page gives the path **Profil → Paramètres → Supprimer le compte**. It must match the app's French labels.
