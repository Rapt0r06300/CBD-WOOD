/* ===========================================================
   WOOD — cbd claude · app.js (V1) — multi-pages
   Données fleurs RÉELLES (prix proprio). Profils = goût, jamais d'effet.
   =========================================================== */

const IMGV = "?v=31"; /* cache-buster images (bump si régénération) — v6 le 25/11 : charlotte.webp remplacé (visuel IA de démo → vrai pochon) ; v7 le 26/11 : charlotte + venom au pochon à paillettes ; v8 le 26/11 : nimbus-3000 (vrai pochon à paillettes) ; v9 le 26/11 : transylvania-kush ; v10 le 26/11 : purple ; v11 le 26/11 : euphoria ; v12 le 26/11 : pastraweed ; v13 le 26/11 : ivory ; v14 le 26/11 : cbn-cream ; v15 le 26/11 : stoned ; v16 le 26/11 : ketama ; v17 le 26/11 : snow + ketama re-détourée ; v18 le 27/11 : uranus ; v19 le 27/11 : trim ; v20 le 27/11 : cherry-pie ; v21 le 27/11 : bloody-mary ; v22 le 29/11 : katmandou ; v23 le 29/11 : green-skunk ; v24 le 29/11 : small-bud ; v25 le 29/11 : small-bud fond marbre noir veiné d’or ; v26 le 29/11 : small-bud fond tableau des arrivées ; v27 le 29/11 : green-skunk fond horloge ancienne ; v28 le 29/11 : jelly-high ; v29 le 30/11 : venom fond marbre noir veiné de blanc ; v30 le 06/12 : super-dry ; v31 le 06/12 : golden-high ; (le 27/11 une autre session a aussi poussé v18 pour cbn-cream re-rendue : v22 couvre tout) */

/* L'API est-elle branchée ? Si api.js n'a pas chargé, on ne plante pas :
   le site garde son comportement hors-ligne. */
function apiActif(){ try{ return typeof WoodAPI!=="undefined" && WoodAPI.actif(); }catch(e){ return false; } }
/* Catalogue RÉEL (récupération Shopify WOOD) — descriptions/prix/photos certifiés, jamais inventé. Prix par 1/3/5/10 g. */
const FLEURS = [
  /* ------------------------------------------------------------------
     CATALOGUE = LA CARTE DE LA BOUTIQUE, et rien d'autre.
     Photographiee le 13/11/2026 (afd97ffd-image.jpg / ebf9e65f-image.jpg) :
     « WOOD · LE MENU · FLEURS & RESINES · EDITION HALLOWEEN ».
     13 fleurs + 10 resines. Decision de Florent : on les met SANS PHOTO
     pour l'instant. Ana (13/11) : « t'as plein de varietes qui sont meme
     pas disponibles aux shops » -> tout ce qui n'est pas sur la carte sort.
     Intensites reprises de la carte (STRONG / MEDIUM / HYPER STRONG).
     Descriptions : mots d'Ana quand elle en a donne, sinon l'emoji de la
     carte. Rien d'invente.
     ------------------------------------------------------------------ */

  /* --- FLEURS CBD (carte : 1G 3G 5G 10G 25G) --- */
  { slug:"nimbus-3000", nom:"Nimbus 3.0", tier:"boostes", desc:"Boisée & terreuse 🪵 · ultra forte 🔥 · premium 💎", c:["#cfd8e3","#2e3a4a"], p:[15,42,70,130], g25:260 , emo:"🧙", int:"STRONG"},
  { slug:"ivory", nom:"Ivory", tier:"boostes", desc:"Kush intense & authentique 🌲 · boostée 🔥 · ultra premium 💎", c:["#e8e3d4","#6b6453"], p:[15,42,70,130], g25:260 , emo:"🌷", int:"STRONG"},  /* 26/11 : sa fiche (n° 08) ; 3 emojis : saveur 🌲 (Kush) · intensité 🔥 · premium 💎 (Florent : « elle est vraiment ultra premium ») */
  /* 26/11/2026 — VENOM, nouvelle variété (Florent : « au même prix que l'ivory », Boostée · HYPER STRONG).
     Prix = Ivory : son message, pas la carte imprimée (comparer_menu.py le sait). */
  { slug:"venom", nom:"Venom", tier:"boostes", desc:"Boisée · terreuse · hyper forte 🐍", c:["#ddd3e6","#3d2f4c"], p:[15,42,70,130], g25:260 , emo:"🐍", int:"HYPER STRONG"},
  /* 26/11 : TRANSYLVANIA KUSH, nouvelle variété (fleurs une par une, n° 04) — sa fiche : Premium Boostée, Indoor,
     édition limitée, 15 €/g (mêmes paliers que les autres boostées à 15 €/g). Accroche : 🍬 saveur · 🔥 boostée ·
     💎 premium. PAS d'intensité « int » : sa fiche n'en donne pas (le conseiller ne l'invente pas). */
  { slug:"transylvania-kush", nom:"Transylvania Kush", tier:"boostes", desc:"Sucrée & gourmande 🍬 · boostée 🔥 · premium 💎", c:["#e3c9c9","#4a1f24"], p:[15,42,70,130], g25:260 , emo:"🍬"},
  { slug:"velvet-kush", nom:"Velvet Kush", tier:"boostes", desc:"Forte 💋", c:["#e3b4c4","#6b2e42"], p:[12,34,55,100], g25:200 , emo:"💋", int:"STRONG"},
  { slug:"pastraweed", nom:"Pastraweed", tier:"boostes", desc:"Terreuse & brute 🌰 · boostée 🔥 · signature WOOD 🎬", c:["#cfe39a","#8a7a2e"], p:[12,34,55,100], g25:200 , emo:"🌰", int:"STRONG"},  /* 26/11 : sa fiche (n° 07) ; 3 emojis : saveur 🌰 (terreuse, famille Kush) · intensité 🔥 · signature 🎬 (son nom vient du cinéma ; pas Premium) */
  { slug:"euphoria", nom:"Euphoria", tier:"boostes", desc:"Fruitée & gourmande 🌺 · boostée 🔥 · best-seller 🏆", c:["#f3c7d4","#a53a5a"], p:[12,34,55,100], g25:200 , emo:"🌺", int:"STRONG"},  /* 26/11 : sa fiche (n° 06) ; 3 emojis : saveur 🌺 (Pink Paradise) · intensité 🔥 · best-seller 🏆 (pas Premium) */
  /* 14/11 — « Molécule, mais Light » -> « Light ». Florent : « Ne marque
     aucune molécule sur les fleurs ». La phrase entière d'Ana est conservée
     dans [[ana_ses_mots_verbatim]] : « Et tu as la Purple qui est molécule,
     mais Light ». On garde SON mot (Light), on retire l'étiquette.
     ⚠️ LE 10 g A 100 € EST VOULU — NE PAS LE « CORRIGER » A 90.
     C'est la SEULE case des 115 ou la carte sort de sa propre regle, et
     elle y sort deux fois :
       · le palier 11 €/g de la carte elle-meme — Golden High, Jelly High,
         Frost' — fait 30 / 50 / 90 / 180 ;
       · et partout ailleurs 25 g = 2 × 10 g, or le 25 g de Purple est a 180.
     Les deux ardoises des boutiques affichent 90 €.
     J'etais passe a 90 € le 14/11 sur ces indices. Florent a tranche le
     jour meme : « **Cette carte fait foi et tu as tous les prix et toutes
     les varietes fleurs et resines** ». Retour a 100 €, qui est bien ce que
     la carte imprimee affiche.
     C'est une DECISION, pas un oubli : la ligne 8 de test-site-carte-prix.js
     connait cette exception, la nomme, et continue de refuser toute AUTRE
     rupture de palier. Si Ana confirme un jour 90 €, trois endroits a
     changer : ici, la migration SQL, et l'exception de la suite. */
  { slug:"purple", nom:"Purple", tier:"boostes", desc:"Boisée & poivrée 🌶️ · modérée ☯️ · pourpre 💜", c:["#b89adf","#4a2e6b"], p:[11,30,50,100], g25:180 , emo:"💜", int:"MÉDIUM"},  /* 26/11 : sa fiche (n° 05) ; 3 emojis : saveur 🌶️ · intensité modérée ☯️ · couleur 💜 (pas Premium) */
  { slug:"bloody-mary", nom:"Bloody Mary", tier:"classique", desc:"Agrumes & boisée 🍊 · naturelle 🌱 · élite premium 💎", c:["#e8a39a","#7a2a2a"], p:[10,28,45,80], g25:160 , emo:"🍊"},  /* 27/11 : sa fiche (Orange Blood Diesel · Indoor Élite · Premium) ; prix 10 €/g = fiche, inchangé ; 3 emojis : saveur 🍊 · naturelle 🌱 · élite premium 💎 */
  /* 14/11 — « CBD + CBG · » retiré (même consigne). Ana, verbatim : « j'ai
     même une fleur Cbd plus CBG donc la cosmique qui peut correspondre à
     quelqu'un qui veut quelque chose d'intense, mais Light ». On garde la
     FIN de sa phrase, qui est son positionnement, pas l'énumération.
     ⚠️ Le nom du produit contient « CBG » : c'est son nom, pas une
     étiquette posée dessus. On ne renomme pas la carte d'Ana. */
  { slug:"cosmic-cbg", nom:"Cosmic CBG", tier:"classique", desc:"Intense, mais Light 🪐", c:["#a9c4e8","#2e3a6b"], p:[10,28,45,80], g25:160 , emo:"🪐"},
  { slug:"green-skunk", nom:"Green Skunk", tier:"classique", desc:"Bubble Gum & gourmande 🍬 · naturelle 🌱 · depuis 2020 🏅", c:["#d4e8b8","#3e5a2a"], p:[9,25,40,70], g25:140 , emo:"🍬"},  /* 29/11 : NOUVELLE fiche (Green Skunk · Collection Naturelle | Indoor | Signature historique WOOD). Prix 1 g = 9 €/g (fiche). 3 g / 5 g / 10 g / 25 g = la grille 9 €/g de la carte d'Ana (celle de la CBN Cream : 25 · 40 · 70 · 140) — Florent le 29/11 : « si tu as les infos mets les ». 3 emojis : saveur Bubble Gum 🍬 · naturelle 🌱 · référence historique depuis 2020 🏅 (pas Premium) */
  { slug:"charlotte", nom:"Charlotte", tier:"classique", desc:"CBD élite premium 🍓", c:["#f0d9c4","#8a5a3a"], p:[10,28,45,80], g25:160 , emo:"🍓"},
  { slug:"small-bud", nom:"La Small Bud du moment", tier:"classique", desc:"Arômes du moment 🔄 · naturelle 🌱 · qualité-prix 💰", c:["#d9e0b0","#4a5a2a"], p:[7,20,30,50], g25:100 , emo:"✨"},  /* 29/11 : NOUVELLE fiche (La Small Bud du moment · Collection CBD | Indoor | Sélection évolutive). Prix 1 g = 7 €/g (fiche). 3 g / 5 g / 10 g / 25 g = la grille 7 €/g de la carte d'Ana (celle des anciennes Orange Bud et Plutonium : 20 · 30 · 50 · 100) — Florent le 29/11 : 7 €/g, « si tu as les infos mets les ». Florent le 29/11 : c'est « l'arrivage du moment », n'importe quelle fleur de la boutique ; on ne fait plus de fiches Orange Bud ni Plutonium (retirées, leurs anciens liens mènent ici). 3 emojis : arômes qui changent selon l'arrivage 🔄 · naturelle 🌱 · rapport qualité-prix 💰 (pas Premium) */
  { slug:"fanta-hazy", nom:"Fanta Hazy", tier:"classique", desc:"Acidulée · sucrée 🥤", c:["#f3d49a","#c98a3a"], p:[6,16,25,40], g25:80 , emo:"🥤"},

  /* --- RESINES CBD (carte : 1G 3G 5G 10G 25G) ---
     14/11/2026 — LES 20 PRIX QUI MANQUAIENT. Jusqu'a aujourd'hui le 10 g
     valait `null` et le 25 g n'existait meme pas : la colonne etait COUPEE
     sur la premiere photo. Dix resines sur dix etaient donc invendables
     au-dela de 5 g, alors que la boutique les vend.
     Florent est retourne en boutique — « je t'ai mieux pris la carte en
     photo » — et a rapporte TROIS sources :
       A. la carte imprimee « EDITION HALLOWEEN »        (d5cd2971 / 30261f4a)
       B. l'ardoise « Menu @ WOOD.CBDSHOP »               (bd2bf4eb)
       C. l'ardoise « EDITION HALLOWEEN Dracula »         (229867fc)
     A, B et C concordent sur 9 resines sur 10. Rien n'est devine ici :
     chaque 10 g et chaque 25 g est LU sur la carte A, puis CONFIRME par au
     moins une ardoise. La seule exception est signalee a sa ligne. */
  { slug:"katmandou", nom:"Katmandou", tier:"classique", type:"resine", desc:"Authentique & savoureux 🌿 · sans boost 🍃 · référence WOOD 🏅", c:["#c4a98a","#5a4432"], p:[8,22,35,60], g25:120 },  /* 29/11 : sa fiche (pollen pressé · Malabar Soap · Collection Naturelle) ; prix 8 €/g = fiche, inchangé ; 3 emojis : saveur authentique 🌿 · sans boost 🍃 · référence WOOD depuis 6 ans 🏅 (pas Premium) */
  /* 14/11 — « CBN · » retiré : c'était la molécule répétée juste sous le nom
     du produit, qui la porte déjà. La texture reste : c'est un goût. */
  { slug:"cbn-cream", nom:"CBN Cream", tier:"classique", type:"resine", desc:"Épicée & authentique 🌶️ · classique 🌿 · old school 📼", c:["#e3d4b4","#6b5a3a"], p:[9,25,40,70], g25:140 },  /* 26/11 : sa fiche (résine n° 01) ; 3 emojis : saveur 🌶️ · gamme naturelle 🌿 · old school 📼 (pas Premium) */
  { slug:"super-dry", nom:"Superdry", tier:"classique", type:"resine", desc:"Intense & authentique 🌾 · sans boost 🍃 · artisanal français 🇫🇷", c:["#d4c4a9","#5a4a32"], p:[10,28,45,80], g25:160 },  /* 06/12 : sa fiche (Frozen CBD · Collection Naturelle · fabrication artisanale française) ; nom « Superdry » comme la fiche ; prix 10 €/g = fiche = grille d’Ana ; 3 emojis : arômes intenses et authentiques 🌾 · sans boost 🍃 · Made in France 🇫🇷 */
  { slug:"golden-high", nom:"Golden High", tier:"boostes", type:"resine", desc:"Prononcé & authentique 🌿 · boostée 🔥 · signature historique 🏆", c:["#e8c97a","#8a6b1d"], p:[11,30,50,90], g25:180 , int:"STRONG"},  /* 06/12 : sa fiche (pollen enrichi · Amnesia · Collection Boostée · Signature historique) ; prix 11 €/g = fiche = grille d’Ana, inchangé ; 3 emojis : arômes prononcés et authentiques 🌿 · boostée 🔥 · première référence boostée de WOOD 🏆 */
  { slug:"jelly-high", nom:"Jelly High", tier:"boostes", type:"resine", desc:"Caramel & résineuse 🍮 · boostée 🔥 · signature WOOD ⭐", c:["#e8b47a","#8a4a1d"], p:[11,30,50,90], g25:180 , int:"STRONG"},  /* 29/11 : sa fiche (Collection Boostée | Signature WOOD, Caramelo Piatella) ; prix 11 €/g = fiche, inchangé ; 3 emojis : saveur caramel 🍮 · boostée 🔥 · signature WOOD ⭐ (pas Premium) */
  { slug:"frost", nom:"Frost'", tier:"boostes", type:"resine", desc:"Forte ❄️", c:["#d4e3ef","#3a5a7a"], p:[11,30,50,90], g25:180 , int:"STRONG"},
  { slug:"stoned", nom:"Stoned", tier:"boostes", type:"resine", desc:"Triple filtré · intense 🌰 · boosté 🔥 · best-seller 🏆", c:["#c0b0a0","#4a3a2a"], p:[12,34,55,100], g25:200 , int:"STRONG"},  /* 26/11 : sa fiche (résine n° 02) ; 3 emojis : profil brun noisette 🌰 · intensité 🔥 · best-seller 🏆 (pas Premium) */
  { slug:"uranus", nom:"Uranus", tier:"boostes", type:"resine", desc:"Végétale & résineuse 🌿 · boostée 🔥 · cosmique 🪐", c:["#b4c4e3","#3a3a6b"], p:[12,34,55,100], g25:200 , int:"STRONG"},  /* 27/11 : sa fiche (n° 05 des résines) ; prix = carte imprimée (12 · 34 · 55 · 100 · 200) ; 3 emojis : profil 🌿 · intensité 🔥 · cosmique 🪐 (pas Premium) */
  /* LA MOUSSE — TRANCHE. Les ardoises des boutiques affichent 12 €/g
     (12 / 34 / 55 / 100 / 200), la carte imprimee affiche 15 €/g. Les deux
     sont des paliers valides de la carte, donc aucune incoherence interne
     ne permettait de departager : c'etait une vraie question ouverte.
     Florent l'a close le 14/11 : « Cette carte fait foi et tu as tous les
     prix et toutes les varietes fleurs et resines ». -> 15 €/g.
     Ce n'est donc plus une question pour Ana, et on ne la rouvre pas. */
  { slug:"la-mousse", nom:"La Mousse", tier:"boostes", type:"resine", desc:"Forte 🟢", c:["#c4d9b4","#4a6b3a"], p:[15,42,70,130], g25:260 , int:"STRONG"},
  /* 26/11 : KETAMA, nouvelle résine (résines une par une, n° 03) — sa fiche : Boostée, Signature WOOD, 15 €/g (mêmes
     paliers que La Mousse à 15 €/g). Intensité HYPER STRONG : dans les notes d'Ana, « Résines FORT++ : Snow, le K
     (Ketama le King) » — le même rang que la Snow. 3 emojis : profil 🟤 · intensité 🔥 · le King 👑 (pas Premium). */
  { slug:"ketama", nom:"Ketama", tier:"boostes", type:"resine", desc:"Intense & authentique 🟤 · boostée 🔥 · le King 👑", c:["#e3cf9a","#5a4a2a"], p:[15,42,70,130], g25:260 , int:"HYPER STRONG"},
  /* 26/11 : sa fiche (résine n° 04). PRIX = la carte imprimée d'Ana (photo envoyée par Florent : SNOW HYPER STRONG
     20 € · 58 € · 95 € · 180 € · 25 g 360 €) — le produit le plus cher de WOOD. 3 emojis : saveur 🍓 (fraise-banane) · intensité ⚡ (« ultra puissant », Florent) · le froid ❄️ (extraction à froid, pas Premium). */
  { slug:"snow", nom:"Snow", tier:"boostes", type:"resine", desc:"Fraise & banane 🍓 · ultra puissant ⚡ · extraction à froid ❄️", c:["#eef3f7","#5a6b7a"], p:[20,58,95,180], g25:360 , int:"HYPER STRONG"},

  /* --- LA FLEUR MYSTERE N'EST PLUS ICI (14/11/2026) ---
     Elle a ete DEPLACEE dans BOUTIQUE, categorie « promos », juste en
     dessous. Florent : « Je t'avais dit pourtant de garder seulement les
     fleurs et les resines sur la carte que je t'avais envoyee. Ensuite,
     pour la fleur mystere, ca, c'est une promo. »
     Le commentaire en tete de FLEURS le disait deja — « CATALOGUE = LA CARTE
     DE LA BOUTIQUE, et rien d'autre : 13 fleurs + 10 resines » — et l'ancien
     commentaire de cette ligne l'admettait meme explicitement (« ce n'est pas
     une fleur de la carte, c'est une des cinq offres d'Ana »)… avant de
     conclure « elle reste ». C'etait la contradiction.
     Consequence : FLEURS contient exactement les 23 produits de la carte. --- */

];
/* Boutique — produits à prix unique / variantes (accessoires, merch, bonbons, carte-cadeau + fleurs/résines spéciales). Données réelles Shopify. */
const BOUTIQUE = [
  /* Le catalogue = LA CARTE (fleurs & resines) + LES OFFRES d'Ana.
     13/11/2026 : tout le reste est retire sur demande de Florent —
     accessoires, merch, carte-cadeau, Pink Panther, et les bonbons
     qui sont de toute facon interdits a la vente depuis le 15/05/2026. */
  { slug:"trim", nom:"Trim CBD", kind:"simple", cat:"promos", opts:[["10 g",15],["50 g",62.5],["100 g",100]], img:"trim.webp", /* 27/11/2026 : sa fiche (Trim CBD · Collection CBD | Greenhouse) + son visuel « vrai pochon WOOD » (vraie photo d'Ana : la pelle de trim). Tarifs = fiche : 10 g 15 € · 50 g 62,50 € · 100 g 100 € (l'ancien 25 g 30 € n'y figure plus). Historique : img retirée le 25/11 (image générique, pas la leur) — le fichier trim.webp est maintenant LEUR visuel. */ c:["#cfe0a0","#5a6a2e"], desc:"Végétal & frais 🌿 · naturelle 🌱 · format économique 💰", /* ⚠️ 14/11/2026, AUDIT — « Parfait pour vos INFUSIONS ou à consommer
       seul ! » a ete retire de cette phrase.
       C'etait le texte Shopify d'origine, donc les mots de la boutique, et
       on ne touche pas aux mots d'Ana sans raison. Il y en avait une :
       depuis le 15/05/2026 les INFUSIONS DE SOMMITES FLORALES sont
       interdites a la vente (Novel Food (UE) 2015/2283, confirme par la
       DGAL le 15/04/2026) -> [[wood_ingerables_interdits]]. Ecrire
       « parfait pour vos infusions », ce n'est pas decrire le produit :
       c'est RECOMMANDER UN USAGE PAR INGESTION, donc le presenter comme
       une denree alimentaire. C'est exactement la famille de risque qui a
       fait sauter le Shopify, et ce que la DDPP controle (Loiret,
       13-14/10/2026 : 24 references non conformes, destruction ordonnee).
       Le produit, lui, RESTE : le trim est un melange de fleurs, pas un
       ingerable. Seule la phrase qui invite a l'ingerer est partie. */
    body:"Trim CBD — Collection CBD | Greenhouse" },
  { slug:"cherry-pie", nom:"Cherry Pie", kind:"simple", cat:"promos", opts:[["10 g",30],["20 g",50]], img:"cherry-pie.webp", /* 27/11/2026 : sa fiche (Cherry Pie · Collection CBD | Greenhouse) + son visuel « vrai pochon WOOD » (vraie photo d'Ana). Tarifs = fiche, « Tarifs promotionnels » : 10 g 30 € · 20 g 50 € — d'où une fiche « simple » à deux tailles dans Les offres, comme le Trim (pas de prix au gramme sur la fiche). */ c:["#f2b8c0","#7a1f2e"], desc:"Fruitée & gourmande 🍒 · naturelle 🌱 · tarif promo 🏷️",
    body:"Cherry Pie — Collection CBD | Greenhouse" },
  /* LA FLEUR MYSTERE — une des cinq offres d'Ana (message du 12/11, photo
     9ec6b8c6), arrivee ici le 14/11 depuis FLEURS, ou elle n'avait rien a
     faire. Elle differe des autres promos sur un seul point : elle se vend
     en CINQ tailles, la ou les autres ont un prix unique. D'ou `opts`, comme
     le Trim — et le garde-fou ajoute dans renderPromoProduct().
     Prix VERBATIM d'Ana : 9 €/g · 3 g 25 € · 5 g 40 € · 10 g 70 € · 25 g 140 €.
     `gros:"?"` : le grand signe du bandeau. Pour les autres offres c'est le
     grammage ; ici le sujet du produit, c'est justement qu'on ne le dit pas.
     Ni photo, ni emoji, ni nom de variete : la variete n'est pas annoncee,
     et un visuel figuratif suggererait une variete precise (art. L121-2). */
  { slug:"fleur-mystere", nom:"Fleur Mystère", kind:"simple", promo:true, mystery:true, cat:"promos",
    opts:[["1 g",9],["3 g",25],["5 g",40],["10 g",70],["25 g",140]],
    gros:"?", unite:"", badge:"Mystère", tournante:true,
    c:["#d9c7f0","#4a2e6b"], desc:"La surprise du moment · on choisit pour toi",
    body:"La fleur que l'équipe a envie de vous faire découvrir en ce moment, au prix de l'offre.\nOn ne dit pas laquelle : c'est tout le principe. Pour savoir ce qu'il y a aujourd'hui, un coup de fil suffit — l'équipe a la fiche du lot sous les yeux.\nGoût : un goût surprenant, une odeur particulière — « la fleur magique »." },

  { slug:"promo-gta-15g", nom:"La promo GTA", kind:"simple", promo:true, cat:"promos",
    price:50, gros:"15", unite:"g", grammes:15, badge:"GTA", variete:"GTA", tournante:true,
    c:["#c8f58f","#4ca72c"], desc:"15 g de la variété du moment",
    body:"Quinze grammes de la variété que l'équipe a choisie en ce moment, à prix d'offre.\nC'est l'une des deux promos qui tournent en continu en boutique : la variété change régulièrement, le prix ne bouge pas." },
  { slug:"promo-10g", nom:"La promo 10 g", kind:"simple", promo:true, cat:"promos",
    price:30, gros:"10", unite:"g", grammes:10, duo:true, tournante:true,
    c:["#f3c27a","#b5651d"], desc:"Une fleur fruitée + une fleur terreuse",
    body:"Dix grammes composés de deux fleurs : une fruitée et une terreuse, pour varier les plaisirs dans la même commande.\nLes deux variétés changent régulièrement, au gré des arrivages." },
  { slug:"promo-20g", nom:"La promo 20 g", kind:"simple", promo:true, cat:"promos",
    price:50, gros:"20", unite:"g", grammes:20, duo:true, tournante:true,
    c:["#e6b36a","#9a5a18"], desc:"La même, en double",
    body:"La grande sœur de la promo 10 g : vingt grammes, toujours une fleur fruitée et une fleur terreuse.\nAna l'écrit comme une seule offre en deux tailles — 10 g pour 30 €, ou 20 g pour 50 €." }

];
const CATLBL={fleurs:"Fleurs",resines:"Résines",promos:"Les offres"};
/* Helpers panier compatibles grammage + produits simples */
function itemBase(x){const pf=byId(x.slug);return pf&&pf.p?pf.p[0]:null;}
function itemSave(x){if(!x.g)return 0;const b=itemBase(x);if(!b)return 0;return Math.round((1-(x.unit/x.g)/b)*100);}
/* ⚠️ 15/11 — « LA PROMO GTA · 0 g » : LE POCHON ANNONÇAIT ZÉRO GRAMME.
   `x.g` n'existe que pour les 5 grammages du catalogue. Les offres ont
   `g:0` et portent leur poids ailleurs : dans le libellé de l'option
   (« 10 g ») ou dans le champ `grammes` (la promo GTA, c'est 15 g).
   Résultat : la ligne affichait « 0 g », le compteur d'en-tête oubliait ces
   grammes (« 7 articles · 28 g » pour un pochon de 78 g), et surtout
   LE MESSAGE DICTÉ À LA BOUTIQUE disait « La promo GTA — 0 g ×1 ».
   C'est le texte le plus important du site : il est lu au téléphone par le
   client et noté par la vendeuse. Un poids se lit au même endroit pour
   tout le monde, donc une seule fonction le donne. */
function ligneGrammes(x){
  if(Number(x.g) > 0) return Number(x.g);
  if(x.opt){ const m = String(x.opt).match(/(\d+(?:[.,]\d+)?)\s*g/i); if(m) return parseFloat(m[1].replace(",",".")); }
  const f = byId(x.slug);
  if(f && Number(f.grammes) > 0) return Number(f.grammes);
  return 0;
}
/* Le poids total d'un pochon — offres comprises. */
function cartGrammes(c){ return (c||cart).reduce((s,x)=>s+ligneGrammes(x)*x.q, 0); }
function itemQty(x){
  if(x.opt) return x.opt;
  const g = ligneGrammes(x);
  return g > 0 ? g+" g" : "";          /* jamais « 0 g » */
}
function itemTot(x){
  const g = ligneGrammes(x);
  if(g > 0) return (g*x.q)+" g";
  return x.q > 1 ? x.q+"×" : "";
}
function simplePrice(f){return f.opts?Math.min.apply(null,f.opts.map(o=>o[1])):f.price;}
/* ---- LE PRIX AFFICHE D'UNE OFFRE : UNE SEULE REGLE, UN SEUL ENDROIT ----
   Une offre a soit un prix unique (`price`, les promos 10/20 g et GTA), soit
   plusieurs tailles (`opts`, la Fleur Mystere et le Trim).
   14/11 : la regle etait recopiee a la main a trois endroits. Le jour ou une
   offre a plusieurs tailles est arrivee, deux de ces copies ont affiche
   « NaN € » — sur les vignettes « Les autres offres » des TROIS fiches que je
   n'avais pas testees. D'ou cette fonction : on ne recopie plus. */
function prixOffreTexte(f){
  if(f && f.price!=null) return euro(f.price);
  const n=simplePrice(f);
  return Number.isFinite(n) ? "dès "+euro(n) : "";
}
/* Le sous-titre d'une vignette d'offre : « 15 g · 50 € » quand il n'y a
   qu'une taille, le prix d'appel sinon (reimprimer « ? · dès 9 € » n'aurait
   aucun sens). */
function sousTitreOffre(f){
  if(f && f.price!=null) return `${f.gros||""} ${f.unite||""} · ${euro(f.price)}`.replace(/\s+/g," ").trim();
  return prixOffreTexte(f);
}
function simpleCardHTML(f,i){
  const d=['d1','d2','d3','d4'][i%4];
  const pre=f.opts&&f.opts.length>1?'dès ':'';
  /* une offre n'a pas de produit à montrer (la variété tourne) : même
     traitement que sur l'accueil — la fresque et le grammage — plutôt que
     la cloche dessinée, qui suggérerait une fleur précise. */
  const media=f.promo
    ? `<span class="card-promo pm-${f.slug.replace('promo-','')}"><span class="cp-q">${f.gros}<i>${f.unite||''}</i></span></span>`
    : (f.img?`<img class="cloche${visu(f.slug)}" src="assets/products/${f.img}${IMGV}" alt="${f.nom}" loading="lazy" onerror="this.outerHTML='<div class=&quot;cloche&quot;>'+window.__cloche('${f.slug}')+'</div>'">`:`<div class="cloche">${clocheSVG(f.c||['#cbf096','#2f9e6b'],f.slug)}</div>`);
  return `<article class="card reveal ${d}">
    <a class="card-media" href="produit.html?f=${f.slug}" aria-label="${f.nom}">
      <div class="halo" style="background:radial-gradient(circle,${(f.c||['#cbf096'])[0]}66,transparent 70%)"></div><div class="shine"></div>
      ${media}
      <span class="card-view">Voir le produit →</span>
    </a>
    <button class="card-fav${isFav(f.slug)?' on':''}" data-fav="${f.slug}" aria-pressed="${isFav(f.slug)}" aria-label="${isFav(f.slug)?`Retirer ${f.nom} de tes coups de cœur`:`Ajouter ${f.nom} à tes coups de cœur`}" title="${isFav(f.slug)?'Retirer des coups de cœur':'Ajouter aux coups de cœur'}">${isFav(f.slug)?'♥':'♡'}</button>
    <div class="card-body">
      <a class="card-name" href="produit.html?f=${f.slug}">${f.nom}</a>
      <div class="card-desc">${f.desc||''}</div>
      <div class="simple-price">${pre}<b>${euro(simplePrice(f))}</b></div>
      <a class="card-add simple-see" href="produit.html?f=${f.slug}">Voir le produit →</a>
    </div>
  </article>`;
}
function simpleBuyBlock(f){
  const sel=f.opts?`<div class="cp-sel-wrap"><select class="cp-select" data-sb-select aria-label="Option">${f.opts.map((o,i)=>`<option value="${i}">${o[0]} · ${euro(o[1])}</option>`).join("")}</select><svg class="cp-sel-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></div>`:`<div class="sb-one">${euro(f.price)}</div>`;
  return `<div class="card-pick" role="group" aria-label="Choisir et ajouter">
    <div class="cp-ctl">${sel}
      <div class="cp-qty" role="group" aria-label="Quantité"><button type="button" data-cp-dec aria-label="Diminuer la quantité">−</button><span class="cp-n">1</span><button type="button" data-cp-inc aria-label="Augmenter la quantité">+</button></div>
    </div>
    <button class="card-add" data-sb-add="${f.slug}">Ajouter au pochon</button>
  </div>`;
}
/* Même verrou que `cartAdd()` : pas de prix, pas de ligne. Les offres d'Ana
   ont toutes un prix aujourd'hui, mais la porte doit être fermée partout —
   sinon le prochain produit sans prix repasse par ici. */
function cartAddSimple(f,unit,opt,qty){
  qty=qty||1;
  if(!Number.isFinite(Number(unit))||Number(unit)<=0){
    if(typeof toast==="function")
      toast("Ce format n'est pas encore en ligne — demande-le en boutique");
    return 0;
  }
  unit=Number(unit);
  const ex=cart.find(x=>x.slug===f.slug&&x.opt===opt);
  if(ex)ex.q+=qty; else cart.push({slug:f.slug,nom:f.nom,g:0,unit:unit,q:qty,opt:opt||null});
  saveCart();updateCartBadges();if(window.__renderCart)window.__renderCart();
  return qty;
}

/* ---- Fiche d'une offre ----------------------------------------------------
   Une offre n'a pas de produit a montrer : la variete qu'elle contient TOURNE.
   Pas de photo, donc, et aucune variete figee annoncee — ce serait un visuel
   trompeur sur une caracteristique essentielle (art. L121-2), que la mention
   « photo non contractuelle » ne couvrirait pas.
   Le sujet de la page est donc le grammage et le prix au gramme, qui est de
   l'arithmetique sur les chiffres d'Ana.
   ⚠ Il y avait ici une echelle comparant ce prix au gramme a celui des fleurs
   « classiques » du catalogue. RETIREE le 13/11/2026 : 19 des 20 fleurs de ce
   calcul sont absentes du menu imprime de la boutique — leurs prix viennent du
   Shopify suspendu et rien ne les confirme. Comparer a ces prix-la revenait a
   fonder un argument de vente sur des donnees non verifiees. Le prix au gramme
   seul suffit, et il est vrai.                                              */
/* 25/11/2026 — petite mention des fiches, la même partout (idée de Florent :
   « en petit, en astérisque » ; « Ne pas fumer · N'abuse pas » : ses mots,
   « ne pas fumer n'abuse pas en petit en asterisque »).
   Historique : une note « * Weed : juste une façon de l'appeler, car ça y
   ressemble » a précédé ; « weed* » a été remplacé le soir même par « Goût du
   vrai » (décision de Florent), la note n'a plus d'objet. */
function pMentions(f){
  return '<p class="p-mentions">* '+"Vente réservée aux +18 ans · Le CBD n'est pas un médicament · Ne pas fumer · N'abuse pas · THC &lt; 0,3 %</p>";
}
function renderPromoProduct(f){
  const root=document.getElementById("product");
  const cle=f.slug.replace("promo-","");
  /* 14/11 — UNE OFFRE PEUT AVOIR PLUSIEURS TAILLES.
     Les quatre premieres promos ont un prix unique (`price` + `grammes`).
     La Fleur Mystere se vend en cinq tailles (`opts`), comme le Trim. Sans
     ces gardes, `euro(f.price)` ecrivait « undefined € » en 4 rem sur le
     bandeau, et `f.price/f.grammes` donnait NaN au gramme. */
  const prixUnique=(f.price!=null);
  const prixTexte=prixOffreTexte(f);   // la regle unique, definie pres de simplePrice()
  const auG=(f.grammes&&prixUnique)?f.price/f.grammes:null;
  /* Le prix au gramme d'une offre a plusieurs tailles : LU dans la taille
     « 1 g », jamais calcule par division. Diviser 140 € par 25 g donnerait
     5,60 €/g — vrai arithmetiquement, mais ce n'est pas le prix qu'Ana
     annonce, et un prix affiche qui n'est pas le sien est exactement ce
     qu'on s'interdit. */
  const unG=Array.isArray(f.opts)?f.opts.find(o=>/^\s*1\s*g\s*$/i.test(o[0])):null;
  const prixUnGramme=(unG&&Number.isFinite(unG[1]))?unG[1]:null;
  const autres=BOUTIQUE.filter(x=>x.promo&&x.slug!==f.slug);
  const dedans=f.mystery
    ? "<b>On ne dit pas laquelle</b> — c'est tout le principe"
    : (f.duo
      ? "Une fleur <b>fruitée</b> et une fleur <b>terreuse</b>, choisies par l'équipe"
      : (f.variete?`En ce moment, c'est de la <b>${f.variete}</b>`:"La variété choisie par l'équipe"));

  root.innerHTML=`
    <a class="breadcrumb" href="promos.html">← Les offres du moment</a>

    <header class="offre-bandeau pm-${cle}">
      <span class="sticker st-top ob-badge">${f.badge||"Offre"}</span>
      <span class="ob-q">${f.gros}<i>${f.unite||""}</i></span>
      <span class="sticker st-top ob-prix">${prixTexte}</span>
    </header>

    <div class="offre-corps">
      <div class="offre-achat">
        <h1>${f.nom}</h1>
        <p class="p-desc">${f.desc||""}</p>
        ${prixUnique
          ? `<div class="offre-chiffre">
          <b>${f.gros} ${f.unite||""}</b><span>pour</span><b>${euro(f.price)}</b>
        </div>`
          : /* Plusieurs tailles : l'enonce de l'offre est le PRIX AU GRAMME —
               c'est le titre d'Ana elle-meme (« Fleur Mystere 9 €/g »). On ne
               reimprime pas l'echelle ici : le selecteur juste en dessous la
               donne deja en entier, et l'afficher deux fois se lit comme un
               bug d'affichage. Si un jour une offre n'a pas de taille « 1 g »,
               le bloc disparait plutot que d'inventer une division. */
            (prixUnGramme!=null
              ? `<div class="offre-chiffre"><b>${euro(prixUnGramme)}</b><span>le gramme</span></div>`
              : "")}
        ${auG?`<p class="offre-aug">soit <b>${euro(Math.round(auG*100)/100)}</b> le gramme</p>`:""}
        <p class="offre-dedans">${dedans}</p>
        ${simpleBuyBlock(f)}
        <div class="p-reassure"><span>🏪 Retrait dans nos 2 boutiques à Nice</span><span>📞 Conseil par téléphone</span><span>🔞 Réservé aux +18 ans</span></div>${pMentions(f)}
      </div>

      <aside class="offre-infos">
        <div class="accordions">
          <details open><summary>L'offre</summary>${(f.body||"").split("\n").filter(Boolean).map(t=>`<p>${t}</p>`).join("")}</details>
          <details open><summary>Pourquoi il n'y a pas de photo</summary>
            <p><b>Parce que la variété change régulièrement.</b> C'est le principe même de cette offre : on vous met ce qu'il y a de bon au moment où vous passez. Une photo ne correspondrait pas à ce que vous repartez avec — on préfère ne pas en mettre.</p>
            <p>Pour savoir ce qu'il y a <b>aujourd'hui</b>, appelez-nous : <a href="tel:+33422163570">04 22 16 35 70</a> (Barla) ou <a href="tel:+33423130305">04 23 13 03 05</a> (Borriglione). L'équipe a la fiche du lot sous les yeux.</p>
          </details>
          <details><summary>Conformité</summary><p>THC &lt; 0,3 %, conforme à la réglementation française. Vente interdite aux mineurs. Le certificat d'analyse du lot est consultable en boutique.</p></details>
        </div>
      </aside>
    </div>

    ${autres.length?`<section class="section" id="promos"><div class="rail-head"><h2 class="serif">Les autres offres</h2></div>
      <div class="promo-strip">${autres.map(x=>promoMiniHTML({
        key:x.slug.replace("promo-",""),badge:x.badge,gros:x.gros,unite:x.unite,
        name:x.nom,desc:x.desc,price:prixOffreTexte(x),sub:sousTitreOffre(x),
        lien:`produit.html?f=${x.slug}`
      })).join("")}</div></section>`:""}`;

  document.querySelectorAll("#product .card-pick").forEach(updatePick);
  document.title=`${f.nom} — WOOD CBD`;
}
function renderSimpleProduct(f){
  if(f.promo){renderPromoProduct(f);return;}
  const root=document.getElementById("product");
  const media=f.img?`<img class="${visu(f.slug).trim()}" src="assets/products/${f.img}${IMGV}" alt="${f.nom}" onerror="this.outerHTML='<div class=&quot;cloche big&quot;>'+window.__cloche('${f.slug}')+'</div>'">`:`<div class="cloche big">${clocheSVG(f.c||['#cbf096','#2f9e6b'],f.slug)}</div>`;
  const body=DESC[f.slug]?descHTML(f):(f.body||f.desc||"").split("\n").filter(Boolean).map(p=>`<p>${p}</p>`).join("");
  /* Vérificateur de solde (carte cadeau) — interroge la base, utilisable en boutique */
  const checker=f.slug==="carte-cadeau"?`
        <div class="gift-check">
          <h4>🔎 Vérifier le solde d'une carte</h4>
          <div class="gc-row"><input id="gcInput" type="text" placeholder="WOOD-XXXX-XXXX" autocomplete="off" aria-label="Code carte cadeau" maxlength="14"><button class="btn btn-ghost" id="gcBtn" type="button">Vérifier</button></div>
          <p class="gc-res" id="gcRes" hidden></p>
        </div>`:"";
  root.innerHTML=`
    <a class="breadcrumb" href="${f.cat==='promos'?'promos.html':'fleurs.html?cat='+f.cat}">← ${CATLBL[f.cat]||'Boutique'}</a>
    <div class="product">
      <div class="product-media"><div class="halo" style="background:radial-gradient(circle,${(f.c||['#cbf096'])[0]}55,transparent 70%)"></div>${media}</div>
      <div class="product-info">
        <span class="badge badge-classic">${CATLBL[f.cat]||'Boutique'}</span>
        <h1>${f.nom}</h1>
        <p class="p-desc">${f.desc||''}</p>
        ${simpleBuyBlock(f)}
        <div class="p-reassure"><span>🏪 Retrait dans nos 2 boutiques à Nice</span><span>📞 Conseil par téléphone</span><span>🔞 Réservé aux +18 ans</span></div>${pMentions(f)}
        <div class="accordions"><details open><summary>Description</summary>${body}</details></div>
        ${checker}
      </div>
    </div>`;
  document.title=`${f.nom} — WOOD CBD`;
  const gcb=document.getElementById("gcBtn");
  if(gcb) gcb.addEventListener("click",async()=>{
    const code=(document.getElementById("gcInput").value||"").trim().toUpperCase();
    const res=document.getElementById("gcRes"); res.hidden=false;
    if(!/^WOOD-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)){res.textContent="Format attendu : WOOD-XXXX-XXXX";res.className="gc-res err";return;}
    res.textContent="Vérification…";res.className="gc-res";
    gcb.disabled=true;                       /* pas deux requêtes pour un clic */
    const gc=await lookupGift(code);
    gcb.disabled=false;
    /* Quatre réponses possibles, quatre phrases vraies. On ne dit JAMAIS
       « introuvable » quand c'est nous qui n'avons pas pu demander. */
    if(gc.etat==="ok"&&gc.utilisable){
      res.textContent=`✅ Carte valide · solde ${gc.solde}`;res.className="gc-res ok";
    }else if(gc.etat==="ok"){
      res.textContent="Cette carte est épuisée.";res.className="gc-res err";
    }else if(gc.etat==="inconnue"){
      res.textContent="Carte introuvable. Vérifie le code — s'il est bien celui-là, appelle-nous : "+GC_TEL;
      res.className="gc-res err";
    }else if(gc.etat==="trop-dessais"){
      res.textContent="Trop d'essais : réessaie dans une minute.";res.className="gc-res err";
    }else{
      res.textContent="On ne peut pas vérifier en ligne pour l'instant. Ta carte reste valable : appelle "+GC_TEL+", on te donne ton solde.";
      res.className="gc-res";
    }
  });
}
/* 14/11 : la gamme « Soft » est retiree — AUCUN produit ne la porte, et
   elle n'est pas sur la carte d'Ana (deux gammes : Classique et Boostes).
   Elle survivait aussi dans la description Google de fleurs.html, qui
   annoncait « Boostes, Soft, Classique » a des gens qui ne trouveraient
   jamais de Soft. Meme famille que les 18 fantomes de MOLEC : une entree
   morte fait croire que la table est a jour. */
const TIER = { boostes:{label:"Boostés",cls:"badge-boost"}, classique:{label:"Classique",cls:"badge-classic"} };

/* LES GRAMMAGES DE LA CARTE : 1 / 3 / 5 / 10 / 25 g.
   ⚠️ LE 25 g MANQUAIT, et c'était un vrai écart. Son prix était pourtant
   dans les données (`g25`), relevé sur la carte d'Ana — mais il ne servait
   QU'À UNE CHOSE : la balise structurée envoyée à Google. Autrement dit, on
   annonçait à Google une offre « 25 g » qu'aucun visiteur ne pouvait choisir,
   et qu'aucun humain ne voyait. C'est à la fois une perte sèche (la carte
   vend du 25 g) et une incohérence entre le balisage et le contenu visible,
   que Google sanctionne.
   Exactement le motif deja rencontre avec la promo 20 g d'Ana : la donnee
   etait la, aucun gabarit ne la rendait.
   Ici on ne devine rien — on affiche un prix deja valide.
   Pour revenir en arriere : retirer 25 de ce tableau suffit, la ligne de
   normalisation ci-dessous redevient inoffensive. */
const GRAMS = [1,3,5,10,25];

/* `p` tenait 4 prix et le 25 g vivait a part, dans `g25`. On le range a sa
   place, en 5e position, pour que TOUS les consommateurs existants — la
   fiche produit, l'apercu rapide, le panier, la balise structuree — le voient
   sans qu'aucun d'eux n'ait besoin de connaitre le cas particulier.
   ⚠️ 14/11 — CE COMMENTAIRE DISAIT « les resines n'ont pas de 25 g sur la
   carte ». C'ETAIT FAUX, et ca ne l'a jamais ete : la carte en a toujours
   eu un, c'est NOTRE PHOTO qui coupait la colonne. Les trois nouvelles
   photos l'ont montre. Les dix resines ont desormais leur 10 g ET leur
   25 g. Un commentaire qui explique une absence finit par la justifier —
   celui-ci a tenu un trou de 20 prix pour une regle metier. */
FLEURS.forEach(f => { if (Array.isArray(f.p) && f.p.length < 5) f.p[4] = (f.g25 == null ? null : f.g25); });
const byId = s => FLEURS.find(f=>f.slug===s) || BOUTIQUE.find(f=>f.slug===s) || null;
/* Un prix ne s'écrit jamais « 11,8 € » : les centimes se notent sur deux chiffres. */
/* Échappement HTML, pour toute valeur insérée dans un template.
   Les valeurs de la page de confirmation (numéro, code, slug de boutique)
   sont toutes générées par le serveur et d'un format strict : ce n'est donc
   pas une faille aujourd'hui. Mais le jour où quelqu'un ajoute le nom ou la
   note du client — une saisie libre — l'habitude doit déjà être là. Trois
   lignes qui coûtent moins qu'une relecture. */
const esc = v => String(v == null ? "" : v)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/* COPIER, en un seul endroit pour tout le site.

   Le piège, trouvé au test navigateur : `await navigator.clipboard
   .writeText()` dans un try/catch laisse le bouton MUET. Selon le contexte,
   la promesse ne se résout jamais — ni tenue, ni rejetée — donc l'`await`
   reste suspendu et le `catch` ne s'exécute pas non plus. Un try/catch ne
   protège pas d'une promesse qui ne répond pas.

   Ce que fait cette version :
    1. elle SÉLECTIONNE le texte tout de suite (aucune permission requise,
       marche partout, et le client voit qu'il s'est passé quelque chose) ;
    2. elle tente la copie bornée par un délai de garde ;
    3. elle n'annonce « Copié » que si la copie a vraiment abouti.

   @param bouton  l'élément cliquable
   @param texte   une chaîne, ou une fonction qui la rend au moment du clic
   @param aSelectionner  l'élément dont on sélectionne le contenu en repli */
function brancherCopier(bouton, texte, aSelectionner){
  if (!bouton) return;
  const libelleInitial = bouton.textContent;

  bouton.addEventListener("click", () => {
    const txt = (typeof texte === "function") ? texte() : texte;

    /* 1. La sélection, immédiate et sans permission. */
    let selectionne = false;
    const cible = (typeof aSelectionner === "function")
      ? aSelectionner() : aSelectionner;
    if (cible) {
      try {
        const r = document.createRange(); r.selectNodeContents(cible);
        const sel = window.getSelection();
        sel.removeAllRanges(); sel.addRange(r);
        selectionne = true;
      } catch(e){ /* même ça peut échouer : on continue */ }
    }
    bouton.textContent = selectionne ? "Sélectionné…" : "…";

    /* 2. La copie, bornée. Sans ce délai de garde, le bouton resterait
          muet quand writeText ne répond pas. */
    const ecrire = (navigator.clipboard && navigator.clipboard.writeText)
      ? navigator.clipboard.writeText(txt)
      : Promise.reject(new Error("presse-papiers indisponible"));
    const garde = new Promise((_, rejette) =>
      setTimeout(() => rejette(new Error("délai dépassé")), 1500));

    Promise.race([ecrire, garde]).then(() => {
      /* 3. Là, et seulement là, on peut l'annoncer. */
      bouton.textContent = "✓ Copié";
      setTimeout(()=>{ bouton.textContent = libelleInitial; }, 2500);
    }).catch(() => {
      /* Refusé ou sans réponse : le texte est sélectionné, on le dit
         honnêtement plutôt que de prétendre que c'est copié. */
      bouton.textContent = selectionne
        ? "Sélectionné — à toi de copier"
        : "Copie refusée — note-le";
      setTimeout(()=>{ bouton.textContent = libelleInitial; }, 4000);
    });
  });
}

const euro = n => (Number(n) % 1 === 0)
  ? Number(n).toLocaleString("fr-FR") + " €"
  : Number(n).toLocaleString("fr-FR", {minimumFractionDigits:2, maximumFractionDigits:2}) + " €";

/* ---- Cloche repli SVG ---- */
/* ⚠️ 15/11 — CE DESSIN ETAIT UNE GRAPPE DE RAISIN.
   L'ancienne version empilait 9 CERCLES parfaits : zoome, ca ne se lit pas
   comme un bouton de CBD, ca se lit comme des billes ou des grains de
   raisin. Et le socle flottait SOUS la cloche au lieu de la porter.
   Tant que ce dessin n'etait qu'un repli jamais affiche, personne ne
   regardait. Du jour ou il devient LE visuel des 24 produits, c'est la
   vitrine. Un bouton a une silhouette en goutte et des pointes ; un cercle
   n'en a pas. */
function clocheSVG(c,id){const g=`b${id}`,v=`v${id}`;return `<svg class="cloche-svg" viewBox="0 0 200 250" width="100%" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="${v}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".24" stop-color="#fff" stop-opacity=".04"/><stop offset=".76" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs><ellipse cx="100" cy="220" rx="62" ry="10" fill="#000" opacity=".45"/><ellipse cx="100" cy="212" rx="58" ry="9.5" fill="#5d4e33"/><ellipse cx="100" cy="209" rx="58" ry="9.5" fill="#8a7450"/><g fill="url(#${g})"><path d="M100 92c13 20 25 42 23 68-2 24-11 38-23 41-12-3-21-17-23-41-2-26 10-48 23-68Z"/><path d="M73 130c11 14 18 29 17 46-1 16-7 26-16 29-9-3-15-13-16-29-1-17 5-32 15-46Z" opacity=".92"/><path d="M127 130c10 14 16 29 15 46-1 16-7 26-16 29-9-3-15-13-16-29-1-17 6-32 17-46Z" opacity=".92"/></g><g fill="#fff" opacity=".14"><path d="M100 102c6 12 10 24 9 36-5-6-9-14-9-22Z"/><path d="M86 132c3 12 4 23 2 34-5-8-7-18-6-26Z"/><path d="M114 132c-3 12-4 23-2 34 5-8 7-18 6-26Z"/></g><path d="M100 198v13" stroke="${c[1]}" stroke-width="3.5" stroke-linecap="round" opacity=".9"/><path d="M46 209v-84c0-31 24-57 54-57s54 26 54 57v84" fill="url(#${v})" stroke="rgba(255,255,255,.34)" stroke-width="2" stroke-linejoin="round"/><path d="M67 190v-62c0-21 11-38 26-45" stroke="rgba(255,255,255,.2)" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="66" rx="9" ry="6" fill="rgba(255,255,255,.3)"/></svg>`;}
/* ---- Cloche repli SVG · RÉSINE ----
   15/11 : une résine n'est pas une fleur. Lui dessiner un bouton de fleur
   serait une image fausse sur une caractéristique essentielle du produit
   (art. L121-2) — la même famille de faute que « photo non contractuelle »
   posée sur un écart réel. Même grammaire que la cloche : même socle, même
   verre, mais une plaque pressée et un morceau cassé. */
function resineSVG(c,id){const g=`r${id}`,v=`w${id}`;return `<svg class="cloche-svg" viewBox="0 0 200 250" width="100%" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="${v}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".24" stop-color="#fff" stop-opacity=".04"/><stop offset=".76" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs><ellipse cx="100" cy="220" rx="62" ry="10" fill="#000" opacity=".45"/><ellipse cx="100" cy="212" rx="58" ry="9.5" fill="#5d4e33"/><ellipse cx="100" cy="209" rx="58" ry="9.5" fill="#8a7450"/><g fill="url(#${g})"><rect x="60" y="160" width="80" height="44" rx="8"/><rect x="71" y="136" width="58" height="30" rx="7" opacity=".93"/><path d="M60 204l-10 2 2-10 10-2Z" opacity=".75"/></g><path d="M60 178h80" stroke="#000" stroke-width="2.5" opacity=".16"/><path d="M71 150h58" stroke="#fff" stroke-width="2" opacity=".1"/><path d="M46 209v-84c0-31 24-57 54-57s54 26 54 57v84" fill="url(#${v})" stroke="rgba(255,255,255,.34)" stroke-width="2" stroke-linejoin="round"/><path d="M67 190v-62c0-21 11-38 26-45" stroke="rgba(255,255,255,.2)" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="66" rx="9" ry="6" fill="rgba(255,255,255,.3)"/></svg>`;}
/* Produits sans vraie photo (perdue/à générer) → placeholder "Image bientôt disponible" */
/* 13/11 : AUCUNE photo produit affichee. Ana : « les photos ca va pas » ;
   Florent : « on sait meme pas si c'est les bonnes ». Les fichiers sont
   conserves — pour en reafficher une, il suffit de retirer son slug d'ici. */
const NOIMG=new Set(["velvet-kush","cosmic-cbg","fanta-hazy","frost","la-mousse","fleur-mystere","promo-gta-15g","promo-10g","promo-20g"]);
/* 25/11/2026 — LES 3 OFFRES N'ONT PAS DE PHOTO (leurs sérigraphies ont été
   retirées le 13/11, commit 8a19fd1), mais elles n'étaient pas dans NOIMG :
   le tiroir, le pochon, la recherche et les coups de cœur demandaient
   `promo-*.webp` → 404 et une CASE VIDE dès qu'une offre était au pochon.
   Mesuré en vrai navigateur. Elles reçoivent le visuel maison (carteArt),
   le même que leur carte et que la Fleur Mystère. */
/* ⭐ 25/11/2026 — LES VISUELS PRODUIT (méthode « vrai pochon WOOD »).
   Florent : « on va s'occuper des fleurs une par une. On commence par la
   fleur charlotte ». Chaque fleur reçoit un visuel COMPOSÉ et OPAQUE :
   le vrai pochon WOOD, la vraie fleur d'Ana, un décor tiré de sa fiche.
   Ce n'est PAS une fleur détourée comme les anciennes photos, d'où :
     · `filter:none` — styles2.css applique à TOUTES les photos produit
       `saturate(.82) hue-rotate(-22deg)`, posé pour éteindre le reflet
       bleu-vert des photos Shopify. Sur un visuel déjà étalonné, il
       virerait le vert du pochon et le rouge du décor : interdit par la
       méthode (on ne change ni le pochon ni la couleur de la fleur) ;
     · cadrage plein cadre (`object-fit:cover`) au lieu de 64 % de large
       en 3/4, cadre taillé pour une fleur sous cloche.
   Pour la fleur suivante : déposer assets/products/<slug>.webp, retirer
   son slug de NOIMG, l'ajouter ICI. Les 8 gabarits suivent seuls.
   ⚠️ Sortir de NOIMG est la condition écrite de retour du mot « sous
   cloche » (13 endroits, plus bas). Un pochon N'EST PAS une cloche : la
   condition n'est PAS remplie, rien n'a été remis. C'est à Florent. */
const VISUELS=new Set(["charlotte","venom","nimbus-3000","transylvania-kush","purple","euphoria","pastraweed","ivory","cbn-cream","stoned","ketama","snow","uranus","trim","cherry-pie","bloody-mary","katmandou","green-skunk","small-bud","jelly-high","super-dry","golden-high"]);  /* 26/11 : + nimbus-3000 (n° 03), transylvania-kush (n° 04) */
const visu=s=>VISUELS.has(s)?" visuel":"";
function soonHTML(){return '<div class="img-soon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h3l2-2h8l2 2h3v12H3z"/><circle cx="12" cy="13" r="3.4"/></svg><span>Image bientôt disponible</span></div>';}
function carteArt(f){
  /* 14/11 — UNE OFFRE NE MONTRE JAMAIS DE FLEUR.
     La variété n'est pas annoncée : un visuel figuratif suggérerait une
     variété précise, et « photo non contractuelle » ne couvre pas un écart
     sur une caractéristique essentielle (art. L121-2).
     Même grammaire que les promos — la fresque de la boutique + un gros
     signe en Fraunces — mais le signe est « ? », qui EST le sujet.
     Le « ? » est dessiné en SVG (et pas en CSS) pour une seule raison : il
     doit tenir aussi bien dans la vignette de 58 px du pochon que dans une
     carte de 500 px. Un viewBox fait ça tout seul, une taille de police non.
     Cette fonction est le point de passage de TOUS les petits contextes —
     pochon, panier, recherche, coups de cœur, aperçu rapide, fiche produit —
     donc la corriger ici les corrige tous d'un coup. */
  if (f && f.mystery) {
    return '<span class="art-mystere" aria-hidden="true">'
      + '<svg class="cloche-svg" viewBox="0 0 100 100" role="presentation">'
      + '<text x="50" y="52" text-anchor="middle" dominant-baseline="central"'
      + ' font-family="Fraunces,Georgia,serif" font-size="64" font-weight="600"'
      + ' fill="#f4f2e4">?</text></svg></span>';
  }
  /* ⚠️ 15/11 — CE QUI ÉTAIT ICI A CASSÉ LE SITE, ET IL FAUT SAVOIR POURQUOI.
     Cette fonction rendait l'emoji de la carte imprimée en 7,6 rem comme
     VISUEL PRINCIPAL du produit. Sur les 24 produits, aucune photo n'est
     affichée (Ana : « les photos ça va pas ») — donc TOUT le catalogue est
     passé en grands emojis : un magicien pour Nimbus 3000, une pousse pour
     Ivory, des lèvres pour Velvet Kush. Florent, 15/11 : « j'ai l'impression
     que tout le site est parti en couille ». Il a raison, et c'est le mot
     juste : un emoji géant ne se lit pas comme un produit, il se lit comme
     une image qui n'a pas chargé.
     Mon erreur de raisonnement : j'avais écrit en commentaire « ce n'est pas
     un bouche-trou, c'est son code visuel ». C'était vrai SUR LA CARTE
     IMPRIMÉE, où l'emoji est un petit repère à côté d'un nom. Agrandi au
     rang de sujet, le même signe change de nature. Un élément ne garde pas
     sa valeur quand on change son échelle et sa place.
     Ce qu'on affiche à la place : la cloche en verre — les mots d'Ana,
     « sous cloche en verre » — dessinée en SVG aux deux couleurs du produit,
     sur un fond sombre (la recherche : un fond sombre fait lire 15 €/g comme
     de la qualité). L'emoji reste, en petit, en sticker collé de travers :
     Ana a « du graffiti et des stickers de partout » et « adore l'humour ».
     Le signe noble porte le produit, le signe de rue signe la marque. */
  /* ⚠️ 15/11 — RÉGRESSION DU MATIN, RATTRAPÉE LE SOIR.
     En remplaçant l'emoji géant par la cloche, j'ai fait dessiner UN BOUTON
     DE FLEUR à « La promo GTA » — une offre dont la variété TOURNE. C'est
     exactement ce que le commentaire trois lignes plus haut interdit, et je
     venais de l'écrire. Un visuel figuratif y suggère une variété précise,
     et « photo non contractuelle » ne couvre pas un écart sur une
     caractéristique essentielle (art. L121-2).
     Vu dans le pochon et dans le récapitulatif du checkout, aux deux
     endroits où la vignette passe par le repli `onerror`.
     Une offre garde donc la grammaire de sa grande carte : son CHIFFRE en
     Fraunces, qui EST le sujet — jamais une plante. */
  if (f && f.kind === "simple") {
    const signe = f.gros ? f.gros : f.nom;
    const unite = (f.gros && f.unite) ? f.unite : "";
    const petit = String(signe).length > 3;
    return '<span class="art-mystere art-offre" aria-hidden="true">'
      + '<svg class="cloche-svg" viewBox="0 0 100 100" role="presentation">'
      + '<text x="50" y="52" text-anchor="middle" dominant-baseline="central"'
      + ' font-family="Fraunces,Georgia,serif" font-size="' + (petit ? 17 : 54) + '"'
      + ' font-weight="600" fill="#f4f2e4">'
      + String(signe).replace(/[<>&]/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[ch]))
      + (unite ? '<tspan font-size="' + (petit ? 11 : 30) + '" font-style="italic">' + unite + '</tspan>' : '')
      + '</text></svg></span>';
  }
  const c = (f && f.c) || ["#8fd08a","#243a2a"];
  const id = (f && f.slug) || "x";
  const art = (f && f.type === "resine") ? resineSVG(c,id) : clocheSVG(c,id);
  const sticker = (f && f.emo)
    ? `<i class="art-sticker" aria-hidden="true">${f.emo}</i>`
    : "";
  return `<div class="cloche emo-art" style="width:100%;height:100%">${art}${sticker}</div>`;
}
/* ⚠️ 15/11 — CE COMMENTAIRE DISAIT : « Le visuel d'un produit sans photo =
   l'emoji de SA carte imprimee, ou son nom en typo d'affiche. Ce n'est pas un
   bouche-trou : c'est son code visuel. » C'etait une justification, pas une
   verification : je ne l'avais jamais REGARDE rendu. Le visuel d'un produit
   sans photo = la cloche en verre + un sticker. Voir carteArt(). */
window.__cloche = s => carteArt(byId(s));
/* Visuel « Fleur Mystère » : cloche sombre, fleur dans l'ombre + gros ? vert WOOD
   ⚠️ 14/11 — CODE MORT, ET IL L'A TOUJOURS ÉTÉ : recherché dans tout le
   dossier, cette fonction n'a JAMAIS été appelée nulle part. Pendant ce
   temps la Fleur Mystère affichait une jacinthe. Le visuel qui sert
   vraiment est maintenant `.art-mystere` (fresque + « ? »), construit dans
   carteArt() juste au-dessus — il a l'avantage d'être le MÊME que celui des
   promos, ce que cette cloche n'était pas. Conservée ici sans être appelée :
   son dessin de fleur dans l'ombre pourra resservir si Ana veut un jour un
   visuel propre à cette offre. */
function mysterySVG(){return `<svg class="cloche-svg" viewBox="0 0 200 250" aria-hidden="true"><defs><radialGradient id="myg" cx="50%" cy="40%" r="62%"><stop offset="0" stop-color="#1b2c20"/><stop offset="1" stop-color="#0a120c"/></radialGradient></defs><ellipse cx="100" cy="226" rx="66" ry="12" fill="#000" opacity=".5"/><rect x="42" y="214" width="116" height="16" rx="8" fill="#5a4a2e"/><path d="M100 42c-40 0-66 30-66 70v86h132v-86c0-40-26-70-66-70Z" fill="url(#myg)" stroke="rgba(203,240,150,.22)" stroke-width="2"/><g fill="#2f5a3a" opacity=".5"><circle cx="100" cy="150" r="30"/><circle cx="78" cy="138" r="20"/><circle cx="122" cy="140" r="20"/><circle cx="90" cy="120" r="18"/><circle cx="112" cy="122" r="17"/><circle cx="100" cy="106" r="15"/><circle cx="74" cy="160" r="15"/><circle cx="126" cy="162" r="15"/><circle cx="100" cy="176" r="18"/></g><text x="100" y="170" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="128" font-weight="600" fill="#cbf096" opacity=".95">?</text><ellipse cx="100" cy="44" rx="10" ry="6" fill="rgba(255,255,255,.16)"/></svg>`;}

/* Memes trois categories que CAT_IMG, et pour la meme raison : une couleur
   nommee « bonbons » ou « huiles » est une invitation a recreer la gamme. */
function catArtSVG(kind){const m={fleurs:["#2f9e57","#0e3b26"],resines:["#c98a3a","#5a3410"],boostes:["#2f9e6b","#063b45"]};const c=m[kind]||m.fleurs;return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="400" height="300" fill="#141c16"/><path d="M-20 320C60 240 20 150 120 60c40-36 120 0 120 0s-30 120-120 170C60 270 20 300-20 320Z" fill="${c[0]}" opacity=".5"/></svg>`;}
window.__catSVG = catArtSVG;
/* Vignettes de catégorie : on ne demande que des fichiers qui existent.
   Avant, « acc », « bonbons » et « carte » cherchaient cat-acc.jpg,
   cat-bonbons.jpg et cat-carte.jpg — trois fichiers absents : trois 404 à
   chaque visite de l'accueil, puis un dessin de remplacement. */
/* ⚠️ 14/11 — CINQ CATEGORIES MORTES RETIREES : huiles, accessoires, acc,
   bonbons, carte. Le site ne vend plus que LA CARTE (fleurs + resines) et
   LES OFFRES d'Ana.
   Ce n'etait pas cosmetique : `bonbons` pointait sur
   `assets/products/pack-mix-bonbons.webp` — l'image d'un produit A INGERER,
   INTERDIT a la vente depuis le 15/05/2026 (Novel Food). Une simple visite
   de `bientot.html?cat=bonbons` l'affichait en pleine page. Et `huiles`
   affichait une gamme qu'Ana n'a plus le droit de vendre (« Huiles
   malheureusement j'ai plus le droit d'en vendre »).
   Les fichiers restent sur le disque ; plus rien ne les demande. */
const CAT_IMG={
  fleurs:"assets/scenes/cat-fleurs.jpg", resines:"assets/scenes/cat-resines.jpg",
  boostes:"assets/scenes/cat-boostes.jpg",
};
function catArt(kind){
  const src=CAT_IMG[kind];
  if(!src) return catArtSVG(kind);
  return `<img src="${src}${IMGV}" alt="" width="1254" height="1254" loading="lazy" onerror="this.outerHTML=window.__catSVG('${kind}')">`;
}

/* ---- NOTES PAR PRODUIT ET BADGES « TOP VENTE » : RETIRÉS -----------------
   Attention à la nuance, elle est importante :

   • Les vraies notes Google des DEUX BOUTIQUES existent et sont excellentes
     (Barla 5,0/5 · 310+ avis · Borriglione 4,9/5 · 195+ avis, relevé le
     13/11/2026). Elles sont affichées sur l'accueil, avec un lien vers
     chaque fiche Google pour qu'on puisse les vérifier.

   • Ce qui était inventé, c'est la note PAR FLEUR (« ★★★★★ 5,0 · 118 avis »
     sur Euphoria, « 4,8 · 52 » sur Velvet Kush…) et les badges « ★ Top
     vente » : Google note la boutique, pas chaque variété. Personne n'a
     jamais noté une fleur sur ce site. Afficher une note produit inventée,
     c'est une pratique commerciale trompeuse (art. L121-2 et L121-4 du Code
     de la consommation) — et Ana est déjà en procédure contre un faux avis
     négatif : elle sait mieux que personne ce que ça vaut.

   Le jour où le site collecte de vrais avis produits (la table `reviews`
   existe déjà en base), la note par fleur revient ici — mesurée.           */

/* ---- Stock : aucune donnée tant que l'API n'est pas branchée -------------
   L'ancienne version affichait « 🔥 Plus que 3 en stock » calculé sur les
   lettres du nom du produit. Une fausse rareté. On préfère ne rien dire : le
   vrai stock existe en base (colonne stock), il s'affichera quand il sera lu. */
function cardStock(){ return ""; }
/* ---- Bloc d'achat : une ligne par grammage, avec + / − et economie ---- */
function buyBlock(f){
  const base=f.p[0]; // prix du 1 g = reference €/g la plus chere
  const opts=GRAMS.map((g,gi)=>{
      if(f.p[gi]==null) return ""; // grammage absent de la carte
    const pg=Math.round(f.p[gi]/g*100)/100;
    const sv=Math.round((1-(f.p[gi]/g)/base)*100);
    return `<option value="${gi}"${gi===1?' selected':''}>${g} g · ${f.p[gi]} €${sv>=8?` · −${sv}%`:''}</option>`;
  }).join("");
  return `<div class="card-pick" data-pick="${f.slug}" role="group" aria-label="Choisir le grammage et la quantité">
    <div class="cp-ctl">
      <div class="cp-sel-wrap">
        <select class="cp-select" data-cp-select aria-label="Grammage de ${f.nom}">${opts}</select>
        <svg class="cp-sel-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="cp-qty" role="group" aria-label="Quantité">
        <button type="button" data-cp-dec aria-label="Diminuer la quantité">−</button>
        <span class="cp-n">1</span>
        <button type="button" data-cp-inc aria-label="Augmenter la quantité">+</button>
      </div>
    </div>
    <div class="cp-total" data-cp-total></div>
    <button class="card-add" data-add-pick="${f.slug}">Ajouter au pochon</button>
  </div>`;
}
/* ---- Met a jour le total d'un bloc d'achat (prix, poids, bouton) ---- */
function pickState(pick){
  const f=byId(pick.dataset.pick); if(!f)return null;
  const sel=pick.querySelector("[data-cp-select]"); const gi=sel?+sel.value:1;
  const q=Math.max(1,+pick.querySelector(".cp-n").textContent||1);
  const g=GRAMS[gi]; return {f,gi,g,q,tp:f.p[gi]*q,tg:g*q};
}
function updatePick(pick){
  if(!pick)return; const s=pickState(pick); if(!s)return;
  const base=s.f.p[0], pg=Math.round(s.f.p[s.gi]/s.g*100)/100, sv=Math.round((1-(s.f.p[s.gi]/s.g)/base)*100);
  const tot=pick.querySelector("[data-cp-total]"),add=pick.querySelector("[data-add-pick]");
  if(tot)tot.innerHTML=`${s.q>1?`${s.q} × ${s.g} g = <b>${s.tg} g</b>`:`<b>${s.g} g</b>`} · <b>${euro(s.tp)}</b> <span class="cp-pg">(${euro(pg)}/g)</span>${sv>=8?` <em class="cp-eco">−${sv}%</em>`:''}`;
  if(add)add.innerHTML=`Ajouter · <b>${euro(s.tp)}</b>`;
  /* ⚠️ 25/11/2026 — LA BARRE COLLANTE MENTAIT SUR LE PRIX. updatePick() sert
     à TOUTES les cartes, y compris celles de « Dans le même esprit » posées
     SOUS la fiche : chacune réécrivait la barre, la dernière gagnait. Mesuré
     sur la version en ligne : 17 fiches sur 23 affichaient le prix d'une
     AUTRE fleur (Charlotte 3 g : « 20 € » au lieu de 28 ; Snow : 34 au lieu
     de 58). Le pochon recevait le bon prix (le bouton de la barre lit le
     sélecteur de la fiche) : c'est l'AFFICHAGE qui mentait — prix affiché
     différent du prix payé. Seul le sélecteur de la fiche écrit la barre.
     Garde : wood-api/tools/test-site-barre-prix.py (vrai navigateur). */
  if(!pick.closest("#relRail")){
    const sp=document.getElementById("pStickyPrice"); if(sp)sp.textContent=(s.q>1?`${s.q} × ${s.g} g (${s.tg} g)`:`${s.g} g`)+` · ${euro(s.tp)}`; /* 06/12 : affichait « 1 × 3 g · 3 g · 30 € » */
    const sa=document.getElementById("pStickyAdd"); if(sa)sa.disabled=false;
  }
  return s;
}
/* ---- Carte produit ---- */
function cardHTML(f,i){
  if(f.kind==='simple')return simpleCardHTML(f,i);
  const t=TIER[f.tier];
  return `<article class="card reveal ${['d1','d2','d3','d4'][i%4]}">
    <a class="card-media" href="produit.html?f=${f.slug}" aria-label="${f.nom}">
      <div class="halo" style="background:radial-gradient(circle,${f.c[0]}66,transparent 70%)"></div><div class="shine"></div>
      ${/* 14/11 : plus de branche « mystere » ici. cardHTML ne rend que les
            23 produits de la carte ; les offres passent par simpleCardHTML,
            qui applique deja le gabarit promo. Une branche morte « au cas
            ou » est exactement ce qui a laisse mysterySVG() dormir un mois. */
        NOIMG.has(f.slug)
        ? `<div class="cloche">${window.__cloche(f.slug)}</div>`
        : `<img class="cloche${visu(f.slug)}" src="assets/products/${f.slug}.webp${IMGV}" alt="${f.type==='resine'?'Résine':'Fleur'} CBD ${f.nom}" width="1000" height="1000" loading="lazy" fetchpriority="low"
        onerror="this.outerHTML='<div class=&quot;cloche&quot;>'+window.__cloche('${f.slug}')+'</div>'">`}
      <div class="card-badges"><span class="badge ${t.cls}">${f.int||t.label}</span></div>
      <span class="card-view">Voir le produit →</span>
      <button class="card-qv" data-qv="${f.slug}" aria-label="Aperçu rapide" title="Aperçu rapide"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>Aperçu</span></button>
    </a>
    <button class="card-fav${isFav(f.slug)?' on':''}" data-fav="${f.slug}" aria-pressed="${isFav(f.slug)}" aria-label="${isFav(f.slug)?`Retirer ${f.nom} de tes coups de cœur`:`Ajouter ${f.nom} à tes coups de cœur`}" title="${isFav(f.slug)?'Retirer des coups de cœur':'Ajouter aux coups de cœur'}">${isFav(f.slug)?'♥':'♡'}</button>
    <div class="card-body">
      <a class="card-name" href="produit.html?f=${f.slug}">${f.nom}</a>
      <div class="card-desc">${f.desc} · ${f.type==='resine'?'Résine CBD':'Fleur CBD'}</div>
      ${molLine(f.slug)}
      ${cardStock(f.slug)}
      ${buyBlock(f)}
    </div>
  </article>`;
}

/* ---- MOLÉCULES & INTENSITÉS ----
   ⚠️ 14/11 — CE COMMENTAIRE DISAIT « données Ana, 12/11 — jamais inventé ».
   C'ÉTAIT FAUX, et ce mensonge rassurant a coûté le bug qu'Ana a signalé le
   13/11 (« le robot proposait du CBD dans du intense »). La vérité est écrite
   plus bas, dans le conseiller (voir le commentaire au-dessus de ECHELLE) :
   MOLEC est une table HÉRITÉE DE SHOPIFY qui ne correspond pas à sa carte.
   RÈGLE : la source d'intensité qui fait foi est `f.int` (les mots d'Ana,
   MÉDIUM / STRONG / HYPER STRONG). Un produit qu'elle n'a pas qualifié ne
   doit AFFICHER AUCUNE intensité — ni ici, ni sur la fiche.

   ⚠️ PURGE DU 14/11 — 18 FANTÔMES RETIRÉS.
   Un contrôle automatique a compté les clés de MOLEC qui ne correspondent à
   AUCUN produit du catalogue : il y en avait **dix-huit**, pas six comme je
   l'avais écrit plus haut. Toutes héritées du Shopify suspendu :
     green-skunk, gelato, ice-cream, purple-saphir, godzilla, bio-peach,
     bubba-kush, tropical-kush, sweet-purple, skittlez, fruit-cake,
     tropical-dream, tangerine-dream, tonic-haze, harlequin,
     baby-cannatonic, moonrock, beldia.
   Elles ne s'affichaient nulle part (rien ne les cherchait), mais elles
   faisaient PARAÎTRE cette table riche et à jour. C'est ce qui a fait croire
   qu'on pouvait s'y fier.

   ⚠️ ET `fanta-hazy` A PERDU SON INTENSITÉ, pour la même raison que la Fleur
   Mystère : Ana ne l'a pas qualifiée. Le commentaire du conseiller les
   nommait TOUTES LES DEUX — « elle notait fanta-hazy et fleur-mystere,
   qu'Ana n'a pas qualifiees » — et je n'avais corrigé que la seconde.
   Repéré le 14/11 par un contrôle qui croise `f.int` et `MOLEC[].lvl`. ---- */
const MOLEC={
  "euphoria":{mol:"CBD + CBE",cls:"mol-boost",lvl:4,ia:"Ultra fort · fruité",ar:"Exotic · fruité · sucré",premium:"Boostée · Indoor · Best-seller WOOD"},  /* 26/11 : sa fiche ; « Exotic » = sa famille de goût chez Ana (filtre) */
  "pastraweed":{mol:"CBD +",cls:"mol-boost",lvl:4,ia:"Ultra fort · terreux",ar:"Kush · terreux · prononcé",premium:"Boostée · Indoor · Signature WOOD"},  /* 26/11 : sa fiche ; « Kush » = sa famille chez Ana (filtre) */
  "ivory":{mol:"CBD + CBE",cls:"mol-boost",lvl:4,ia:"Ultra fort",ar:"Goût du vrai · Kush · authentique",premium:"Boostée · Culture hybride"},  /* 26/11 : sa fiche ; « Goût du vrai » = sa famille chez Ana (filtre) */
  "venom":{cls:"mol-boost",lvl:4,ia:"Hyper fort",ar:"Boisé · terreux · agrumes"},  /* 26/11 : sa fiche ; AUCUNE molécule */
  "transylvania-kush":{ar:"Sucré · gourmand",premium:"Premium Boostée · Indoor · Édition limitée"},  /* 26/11 : sa fiche ; ni molécule ni intensité inventée */
  "purple":{cls:"mol-boost",lvl:2,ia:"Médium",ar:"Épicé · boisé · poivré",premium:"Boostée · Glasshouse"},  /* 27/11 : intensité « comme la Venom » (Florent) : MÉDIUM sur la carte d'Ana = 2 */  /* 26/11 : sa fiche ; « Épicé » = sa famille de goût dans les notes d'Ana (filtre, conseiller) ; ni molécule ni chiffre */
  /* 26/11 : la carte Charlotte était presque vide (capture de Florent). SA fiche :
     « Arômes : sucrés et fruités », « Gamme : Premium », « Culture : Indoor Élite ».
     PAS d'intensité : ni sa fiche ni la carte d'Ana n'en donnent. AUCUNE molécule. */
  "charlotte":{ar:"Sucré · fruité",premium:"Premium · Indoor Élite"},
  "green-skunk":{ar:"Gourmand · sucré · Bubble Gum",premium:"Naturelle · Indoor · Signature historique WOOD"},  /* 29/11 : sa fiche ; ni molécule ni intensité (Ana ne l'a pas qualifiée) */
  "small-bud":{ar:"Variable selon l’arrivage",premium:"Naturelle · Exclusivement Indoor · Sélection évolutive"},  /* 29/11 : sa fiche ; ni molécule ni intensité */
  "bloody-mary":{ar:"Agrumes · boisé · acidulé",premium:"Premium · Indoor Élite"},  /* 27/11 : sa fiche */
  "nimbus-3000":{mol:"CBD +",cls:"mol-boost",lvl:4,ia:"Ultra fort",ar:"Goût du vrai · boisé · terreux",premium:"Premium · Indoor"},  /* 26/11 : sa fiche « Arômes : boisés et terreux », « Collection Premium | Indoor ». « Goût du vrai » GARDÉ : c'est la famille de goût où Ana la classe (filtre de la page Fleurs, conseiller) */
  /* arôme conservé (c'est un goût, pas une puissance), intensité retirée */
  "fanta-hazy":{mol:"CBD",cls:"",ar:"Agrumes"},
  "fleur-mystere":{mol:"CBD",cls:"",ar:"Surprise"},
  "stoned":{mol:"CBD +",cls:"mol-boost",lvl:4,ia:"Ultra fort",ar:"Intense · prononcé · authentique",premium:"Boostée · Triple filtration · Best-seller WOOD"},  /* 26/11 : sa fiche */
  "uranus":{ar:"Végétal · résineux",premium:"Boostée · Fleur enrobée de pollen"},  /* 27/11 : sa fiche */
  "ketama":{cls:"mol-boost",lvl:4,ia:"Hyper fort",ar:"Intense · prononcé · traditionnel",premium:"Boostée · Signature WOOD"},  /* 27/11 : HYPER STRONG = 4, comme la Venom (Florent) */  /* 26/11 : sa fiche ; aucune molécule */
  "katmandou":{ar:"Authentique · savoureux",premium:"Pollen pressé · Sans boost · Référence WOOD depuis 6 ans"},  /* 29/11 : sa fiche ; aucune molécule (CBD, sans boost) */
  "super-dry":{ar:"Intense · riche · authentique",premium:"Frozen CBD · Sans boost · Fabrication artisanale française"},  /* 06/12 : sa fiche ; aucune molécule (CBD, sans boost) */
  "snow":{cls:"mol-boost",lvl:4,ia:"Hyper fort",ar:"Fraise · banane · tropical",premium:"Boostée · Extraction à froid"},  /* 27/11 : HYPER STRONG = 4, comme la Venom (Florent) */  /* 26/11 : sa fiche */
  "golden-high":{mol:"CBD + CBE",cls:"mol-boost",lvl:4,ia:"Ultra fort",ar:"Prononcé · authentique",premium:"Boostée · Signature historique WOOD · Amnesia"},  /* 06/12 : arômes et gamme = sa fiche ; molécule et intensité inchangées (la fiche n’en parle pas) */
  "jelly-high":{mol:"CBD + CBE",cls:"mol-boost",lvl:4,ia:"Ultra fort",ar:"Sucré · gourmand · résineux",premium:"Boostée · Signature WOOD · Caramelo Piatella"},  /* 29/11 : arômes et gamme = sa fiche ; molécule et intensité inchangées */
  "cbn-cream":{mol:"CBN",cls:"mol-cbg",ar:"Épicé · intense · authentique",premium:"Classique · inspiration afghane"},  /* 26/11 : sa fiche */
};
function idotsHTML(lvl){let s='<span class="idots" aria-label="Intensité">';for(let k=1;k<=4;k++){s+=`<i class="${k<=lvl?'on':''}"></i>`;}return s+'</span>';}
/* ===== AUCUNE MOLÉCULE N'EST MARQUÉE SUR UNE FLEUR (14/11/2026) ==========
   Florent : « **Ne marque aucune molécule sur les fleurs** ».
   Avant ce commit : une pastille « CBD + », « CBD + CBE » ou « CBN » sur
   chaque carte, et la fiche produit s'ouvrait sur une ligne « MOLÉCULE ».
   NEUF produits de la carte en portaient une (euphoria, pastraweed, ivory,
   nimbus-3000, fanta-hazy, stoned, golden-high, jelly-high, cbn-cream).

   POURQUOI C'EST JUSTE, et pas qu'une préférence d'affichage :
     · ces valeurs viennent de MOLEC, la table HÉRITÉE DU SHOPIFY SUSPENDU —
       celle qui a produit le bug qu'Ana a signalé le 13/11 ;
     · rien ne les étaye en ligne. L'étude MILDECA (223 produits, 33 sites)
       trouve une teneur en CBD différente de l'étiquette sur **81 %** des
       produits étiquetés, inférieure dans 69 % des cas ;
     · afficher une teneur supérieure au réel est une **pratique commerciale
       trompeuse** (L121-2 / L132-2). La fiche renvoie déjà au COA
       consultable en boutique : ça, c'est vérifiable. Une pastille, non.

   ⚠️ CELA CONTREDIT UNE DEMANDE D'ANA — à savoir avant d'en reparler avec
   elle. Elle a écrit : « **Intense mettre les molécules : fleurs & resines** ».
   C'est Florent qui tranche ici. La donnée n'est pas perdue pour autant :
   le champ `mol` de MOLEC est intact juste au-dessus, simplement plus rendu.

   CONDITION DE RETOUR : un certificat d'analyse par lot qui porte la teneur
   annoncée, affiché ou consultable. Pas avant.
   LES 4 POINTS À REMETTRE : 1. le chip de `molLine()` · 2. la ligne
   « Molécule » de `pMolHTML()` · 3. `m.mol` dans `descHTML()` · 4. les deux
   sous-titres de `enTete()` (gamme Boostés, et fleurs) + `fleurs.html`.
   `git show 0f62fda` et le commit de ce jour rendent les lignes exactes.
   (CSS `.mol-chip` conservé dans styles2.css : inutilisé, prêt au retour.)
   ======================================================================== */
function molLine(slug){const m=MOLEC[slug];if(!m)return"";
  const ar=m.ar?`<div class="mol-line"><span class="mol-arome">${m.ar}</span></div>`:'';
  const inten=m.lvl?`<div class="mol-inten"><span class="mi-k">Intensité</span>${idotsHTML(m.lvl)}<span class="mi-l">${m.ia}</span></div>`:'';
  /* 26/11 : sans intensité connue, la carte dit sa GAMME (fiche de la fleur) au lieu d'un vide */
  const gamme=(!m.lvl&&m.premium)?`<div class="mol-inten"><span class="mi-k">Gamme</span><span class="mi-l">${m.premium}</span></div>`:'';
  return `${ar}${inten}${gamme}`;}
function pMolHTML(slug){const m=MOLEC[slug];if(!m)return"";
  const inten=m.lvl?`<div class="pm-b"><span class="pm-k">Intensité</span><span class="pm-v">${idotsHTML(m.lvl)} <span style="font-size:.85rem;color:var(--muted)">${m.ia}</span></span></div>`:'';
  const ar=m.ar?`<div class="pm-b"><span class="pm-k">Arôme</span><span class="pm-v">${m.ar}</span></div>`:'';
  const prem=m.premium?`<div class="pm-b"><span class="pm-k">Gamme</span><span class="pm-v">${m.premium}</span></div>`:'';
  /* Sans la ligne « Molécule », un produit qui n'a ni intensité ni arôme ni
     gamme donnerait un CADRE VIDE sur la fiche. On ne rend rien. */
  if(!inten&&!ar&&!prem)return"";
  return `<div class="p-mol">${inten}${ar}${prem}</div>`;}
/* ---- Descriptions (catalogue Shopify d'Ana) --------------------------------
   ⚠️ 14/11/2026 — CE BLOC N'EST PLUS « JAMAIS MODIFIÉ », et le dire serait
   un mensonge de confort du même genre que celui qui a coûté le bug d'Ana.
   Consigne de Florent : « Ne marque aucune molécule sur les fleurs ». La
   pastille a été retirée des cartes — mais CES TEXTES écrivaient la molécule
   en toutes lettres, deux clics plus loin, dans l'accordéon « Description ».
   Retirer l'une sans l'autre, c'est le défaut « même faute à deux endroits,
   un seul corrigé » déjà vu sur le prix nul de l'aperçu rapide.

   CE QUI A ÉTÉ RETIRÉ, mot pour mot, pour que rien ne soit perdu :
     · nimbus-3000 : « (CBD+/STRONG) » · « riche en CBD et » · « en plus de
       son profil de CBD élevé » · « ⚠️ CBD BOOSTÉ : taux puissant en CBD+. »
     · ivory       : « (CBD+/STRONG) » · « riche en CBD et » · « en plus de
       son profil de CBD élevé » · « ⚠️ CBD BOOSTÉ : taux puissant en CBD + CBE. »
     · pastraweed  : « riche en CBD et » · « sur un profil de CBD élevé »
     · euphoria    : « riche en CBD et » · « ⚠️ CBD BOOSTÉ (CBD + CBE). »
     · stoned      : « riche en CBD et »
     · golden-high : « Riche en CBD et » · « enrichi de CBE, effet puissant »
     · jelly-high  : « Riche en CBD et » · « Enrichie de CBE, effet puissant. »
   Le libellé de remplacement des avertissements n'est pas inventé : c'est
   celui que WOOD écrit déjà pour Pastraweed et Stoned (« Fleur / Résine
   boostée, à consommer avec modération »).
   « BOOSTÉ / BOOSTÉE » reste : c'est le NOM DE GAMME d'Ana, pas une molécule.
   « CBD » seul reste aussi : c'est la catégorie du produit — la carte dit
   « Fleur CBD », on ne peut pas la renommer.
   Note : sur Golden High et Jelly High, la molécule et la mention « effet
   puissant » étaient dans la MÊME proposition ; la retirer emporte les deux,
   et « effet puissant » était de toute façon une allégation d'effet, que
   l'en-tête de ce fichier interdit depuis le premier jour.
   CONDITION DE RETOUR : un COA par lot. `git show` de ce commit rend les
   textes d'origine à l'identique.                                          */
const DESC={
  /* 26/11/2026 — NIMBUS 3.0 : sa fiche MOT POUR MOT (envoyée par Florent), avec
     + les emojis demandés par Florent (« 2-3 emojis dans la description et 3 emojis qui
     décrivent la plante : saveur, intensité, premium ») : titre 🪵 saveur boisée (le même
     que son champ Variété) · 🔥 intensité · 💎 Premium ; dans le texte ✨ (cristallisé)
     et 🍂 (terreux). Accroche de la carte : les trois mêmes. Ses 🔥🔥🔥 sont dans sa fiche. « Prix : 15 € » (écrit ainsi dans sa fiche) doit suivre p[0] si le
     prix change. Ancien texte (Shopify, « notes tropicales », contraire à sa fiche) :
     `git show` de ce commit. Nom affiché : « Nimbus 3.0 » (fiche + pochon) ; le slug
     nimbus-3000 ne change pas, les liens existants restent bons.
     Seule tournure changée : « les variétés classiques de cannabis » → « les grandes
     variétés classiques » (Florent : « Cannabis par quelque chose de cohérent » ; ni
     « chanvre », refusé, ni « cannabis » ; même logique que « weed » → « Goût du vrai »). */
  "nimbus-3000":"NIMBUS 3.0 🪵🔥💎\nCollection Premium | Indoor\nIssue de la génétique Skywalker et cultivée en Indoor, notre célèbre Nimbus 3.0 présente des têtes généreuses, denses et compactes, aux nuances de vert profond, parsemées de pistils orangés et recouvertes d’un manteau cristallisé ✨\nSon profil aromatique se caractérise par des notes boisées et terreuses, franches et authentiques, rappelant les grandes variétés classiques 🍂\nCaractéristiques :\nGénétique : Skywalker\nCulture : Indoor\nGamme : Premium\nType : fleur boostée 🔥🔥🔥\nArômes : boisés et terreux\nAspect : dense, compact et cristallisé\nPrix : 15 €\nWOOD — See differently. Le CBD autrement.",
  /* 26/11/2026 — IVORY : sa fiche MOT POUR MOT (envoyée par Florent, son 😏 compris) + emojis : titre 🌲 Kush ·
     🔥 boostée · 💎 premium (Florent : « elle est vraiment ultra premium ») ; dans le texte 🇳🇱 et 🌲.
     Son champ Variété porte 🌷 (Amsterdam). La ligne Gamme reste celle de sa fiche (« Boostée »).
     Ancien texte (Shopify) : `git show` de ce commit. « Prix : 15 €/g » doit suivre p[0]. */
  "ivory":"IVORY 🌲🔥💎\nCollection Boostée | Culture hybride\nIssue de la mythique génétique Bubba Kush, l’Ivory est une fleur au caractère particulièrement affirmé. Son nom n’a pas été choisi au hasard… Celles et ceux qui auront la référence comprendront. 😏\nSon parfum intense et prononcé rappelle les senteurs emblématiques d’Amsterdam. Une signature olfactive authentique, brute et généreuse, qui évoque les souvenirs de voyages mémorables dans la capitale néerlandaise 🇳🇱\nCette fleur de culture hybride rejoint la collection boostée de WOOD, avec une identité aromatique caractéristique des grandes génétiques Kush 🌲\nCaractéristiques :\nGénétique : Bubba Kush\nCulture : hybride\nGamme : Boostée\nType : fleur boostée\nProfil aromatique : intense et authentique\nParticularité : parfum caractéristique des Kush traditionnelles\nPrix : 15 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 26/11/2026 — PASTRAWEED : sa fiche MOT POUR MOT (envoyée par Florent, son 😏 compris) + emojis : titre 🌰
     saveur (le même que son champ Variété) · 🔥 boostée · 🎬 signature (pas Premium) ; dans le texte 🧡 (pistils
     orangés) et 🌍 (terreux, brut). Ancien texte (Shopify) : `git show` de ce commit.
     « Prix : 12 €/g » doit suivre p[0] si le prix change. */
  "pastraweed":"PASTRAWEED 🌰🔥🎬\nCollection Boostée | Indoor | Signature WOOD\nLa Pastraweed, c’est avant tout une fleur de caractère, indissociable de l’identité de WOOD. Son nom, inspiré de l’univers déjanté de Jonathan Cohen, ne pouvait pas mieux lui correspondre. Les connaisseurs auront la référence… 😏\nIssue de la génétique Wedding Cake et cultivée en Indoor, elle présente de magnifiques buds allongés, aux nuances de vert profond, le tout sublimés par de généreux pistils orangés 🧡\nÀ l’opposé de l’Euphoria sur le plan aromatique, la Pastraweed dévoile un parfum profondément terreux, brut et authentique 🌍 Deux personnalités bien distinctes au sein de la collection boostée WOOD.\nCaractéristiques :\nGénétique : Wedding Cake\nCulture : Indoor\nGamme : Boostée\nType : fleur boostée\nArômes : terreux et prononcés\nAspect : buds allongés, reflets pourpres et pistils orangés\nParticularité : variété emblématique de WOOD\nPrix : 12 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 25/11/2026 — RETIRÉ de la fin de ce texte : « Le conseil d'Ana : parsemer
     légèrement, 2-3 taffs et on pose le J… Bon voyage ♥ ». Un conseil pour
     FUMER (le pochon WOOD porte « Ne pas fumer ») et un EFFET (« Bon voyage »)
     — la règle en tête de ce fichier (« jamais d'effet ») et ce que le site
     dit lui-même sur la FAQ et les pages boutiques (« jamais sur des effets
     — c'est la loi »). Même traitement que « effet puissant » le 14/11 : la
     phrase entière part, git la garde. Seule de tout le site (balayage des
     16 pages et du moteur). CONDITION DE RETOUR : une décision écrite de
     Florent ou d'Ana. Garde : wood-api/tools/audit-complet.js. */
  /* 26/11/2026 — EUPHORIA : sa fiche MOT POUR MOT (envoyée par Florent) + emojis : titre 🌺 saveur (Pink Paradise,
     le même que son champ Variété) · 🔥 boostée · 🏆 best-seller (pas Premium) ; dans le texte 🌴 (French Riviera)
     et 🪨 (solides comme le roc). Ancien texte (Shopify, « LA pépite ») : `git show` de ce commit.
     « Prix : 12 €/g » doit suivre p[0] si le prix change. */
  "euphoria":"EUPHORIA 🌺🔥🏆\nCollection Boostée | Indoor | Best-seller WOOD\nQue dire de l’Euphoria ? Une référence incontournable de notre collection, devenue au fil du temps l’une des variétés emblématiques de WOOD sur la French Riviera 🌴\nIssue de la génétique Pink Paradise et cultivée en Indoor, l’Euphoria se distingue par ses buds extrêmement denses et compacts, solides comme le roc 🪨\nSon identité aromatique est aussi affirmée que son apparence : un parfum intense, généreusement fruité, aux nuances sucrées et gourmandes.\nUne véritable signature WOOD, reconnaissable par son caractère et son profil aromatique singulier.\nCaractéristiques :\nGénétique : Pink Paradise\nCulture : Indoor\nGamme : Boostée\nType : fleur boostée\nArômes : fruités, sucrés et gourmands\nAspect : buds très denses et compacts\nParticularité : best-seller et exclusivité WOOD\nPrix : 12 €/g\nWOOD — See differently. Le CBD autrement.",
  "fanta-hazy":"🍋 Acidulée · 🍭 Sucrée\nGoût : offrant une explosion fruitée en bouche, la Fanta Hazy et son odeur sont le fruit d'une longue recherche de notre part, capturant l'essence même de la fleur sucrée et unique.",
  /* 26/11/2026 — STONED : sa fiche MOT POUR MOT (envoyée par Florent) + emojis : titre 🗿 (le même que son champ
     Variété : « Stoned », la pierre) · 🔥 boostée · 🏆 best-seller ; dans le texte 🌰 (brun noisette) et 🍯 (blond
     ambré). Ancien texte (Shopify) : `git show` de ce commit. « Prix : 12 €/g » doit suivre p[0]. */
  "stoned":"STONED — LE TRIPLE FILTRÉ 🗿🔥🏆\nCollection Boostée | Triple filtration | Best-seller WOOD\nLe Stoned… Un nom qui ne doit rien au hasard ! Véritable référence emblématique de la collection de résines boostées WOOD, il s’est imposé comme notre best-seller.\nIssue d’une triple filtration, cette résine présente une enveloppe brun noisette 🌰, légèrement satinée, qui dévoile en son cœur une matière granuleuse aux nuances blondes et ambrées 🍯\nSa particularité réside dans son profil aromatique intense et prononcé, fidèle à l’identité des résines traditionnelles. Une signature aromatique franche, authentique et pleine de caractère.\nCaractéristiques :\nNom : Stoned\nGamme : Boostée\nType : résine triple filtrée\nAspect extérieur : brun noisette\nAspect intérieur : nuances blondes et ambrées\nTexture : compacte et granuleuse à cœur\nProfil aromatique : intense et prononcé\nParticularité : best-seller WOOD\nPrix : 12 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 26/11/2026 — KETAMA : sa fiche MOT POUR MOT (envoyée par Florent) + emojis : titre 👑 (le King, le même que son
     champ Variété) · 🔥 boostée · 🟤 ; dans le texte 🙌 (retours clients) et ✨ (reflets dorés). « Précaution : ne
     pas chauffer » : la sienne, gardée telle quelle. « Prix : 15 €/g » doit suivre p[0] si le prix change. */
  "ketama":"KETAMA — LE K, LE KING 👑🔥🟤\nCollection Boostée | Signature WOOD\nInitialement proposée en édition limitée, la Ketama a finalement trouvé sa place dans le catalogue permanent de WOOD à la suite des retours de nos clients 🙌\nCette résine se distingue par son aspect extérieur brun aux nuances brillantes, contrastant avec un cœur clair aux magnifiques reflets dorés ✨ Sa texture particulièrement malléable, souple et non collante révèle une structure finement granuleuse.\nDotée d’un parfum intense et prononcé, la Ketama possède une identité aromatique qui rappelle les résines traditionnelles.\nCaractéristiques :\nNom : Ketama\nGamme : Boostée\nType : résine boostée\nTexture : malléable, souple et non collante\nAspect extérieur : brun et brillant\nAspect intérieur : clair et doré\nProfil aromatique : intense et prononcé\nParticularité : ancienne édition limitée devenue permanente\nPrécaution : ne pas chauffer\nPrix : 15 €/g\nWOOD — See differently. Le CBD autrement.",
  "katmandou":"KATMANDOU 🏔️🌿🏅\nCollection Naturelle | Pollen CBD\nValeur sûre, saveur sûre ! Six ans que le Katmandou fait partie du catalogue WOOD, et ce n’est pas près de s’arrêter. 🏅\nIssu de la génétique Malabar Soap, ce pollen de CBD naturel possède une identité aromatique authentique et une texture généreuse, caractéristiques des pollens traditionnels. 🌿\nPetit prix, maxi qualité : le Katmandou incarne parfaitement la philosophie de WOOD, celle de rendre le CBD de qualité accessible à tous. 💰\nLes années passent, les tendances évoluent, mais certains classiques restent indétrônables. Notre pollen pressé Katmandou en fait partie !\nCaractéristiques :\nNom : Katmandou\nGénétique : Malabar Soap\nGamme : Naturelle\nType : pollen de CBD pressé\nComposition : CBD, sans boost\nTexture : généreuse\nProfil aromatique : authentique et savoureux\nParticularité : référence historique WOOD depuis 6 ans\nPrix : 8 €/g\nWOOD — Si c’est WOOD, c’est GOOD.",  /* 29/11 : sa fiche, mot pour mot (+ emojis). */
  "super-dry":"SUPERDRY ❄️🌾🇫🇷\nCollection Naturelle | Fabrication artisanale française\nDu caractère, de l’authenticité et une richesse aromatique remarquable : le Superdry, c’est notre hommage au savoir-faire artisanal français.\nCe Frozen CBD s’adresse aux aficionados des résines naturelles, particulièrement sensibles à la qualité et à la richesse des arômes. ❄️\nAvec sa magnifique robe blonde aux nuances dorées, sa texture compacte et finement granuleuse, le Superdry possède tous les attributs d’une résine artisanale de caractère. ✨\nPas de boost, pas d’artifice : ici, le CBD est à l’honneur. Une identité aromatique intense et authentique, qui rappelle que la qualité n’a pas besoin d’en faire trop.\nEt en plus, il est Made in France ! 🇫🇷\nCaractéristiques :\nNom : Superdry\nGamme : Naturelle\nType : Frozen CBD\nComposition : CBD, sans boost\nFabrication : artisanale française\nAspect : blond aux nuances dorées\nTexture : compacte et finement granuleuse\nProfil aromatique : intense, riche et authentique\nPrix : 10 €/g\nWOOD — See differently. Le CBD autrement.",  /* 06/12 : sa fiche, mot pour mot (+ emojis). */
  /* 26/11/2026 — SNOW : sa fiche MOT POUR MOT (envoyée par Florent, son 😏 compris) + emojis : titre ❄️ (Snow,
     extraction à froid, le même que son champ Variété) · ⚡ ultra puissant · 🍓 fraise ; dans le texte 🍓🍌
     (fraise, banane). Ses deux lignes « Prix initial : 20 €/g / Prix actuel : 15 €/g »
     remplacées par « Prix : 20 €/g » (choix de Florent, prix de la carte imprimée). */
  "snow":"SNOW ❄️⚡🍓\nCollection Boostée | Extraction à froid\nLe Snow… Il intrigue, il surprend, il est différent. Et pour cause : il s’agit d’une extraction ! Avec son apparence cristallisée et sa couleur atypique, on pourrait presque croire qu’il s’est échappé du laboratoire de Walter White. Les fans de Breaking Bad auront la référence… 😏\nObtenu par une méthode d’extraction à froid visant à préserver la qualité des terpènes, le Snow dévoile un profil aromatique intensément fruité, dominé par de délicieuses notes de fraise et de banane, rappelant le parfum d’une véritable glace italienne 🍓🍌\nSa couleur crème, ses nuances blondes et sa texture légèrement granuleuse lui confèrent une apparence singulière. Solide, non collant et facilement malléable, il se distingue également par sa consistance.\nCaractéristiques :\nNom : Snow\nGamme : Boostée\nType : extraction\nMéthode : extraction à froid\nArômes : fraise, banane et notes tropicales\nAspect : blond clair, presque crème\nTexture : solide, malléable et non collante\nConservation : à l’abri de la chaleur et du soleil\nPrix : 20 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 27/11/2026 — URANUS : sa fiche MOT POUR MOT (envoyée par Florent) + emojis : titre 🪐 (le même que son champ
     Variété) · 🔥 boostée · 🌿 végétal ; dans le texte 🚀 (« Direction Uranus ! ») et 🌼 (pollen). « Public : averti,
     déconseillé aux débutants » : sa ligne, gardée telle quelle. « Prix : 12 €/g » = carte imprimée. */
  "uranus":"URANUS 🪐🔥🌿\nCollection Boostée | Fleur enrobée de pollen\nDirection Uranus ! 🚀 Un nom cosmique pour un produit qui sort des sentiers battus.\nL’Uranus est une création atypique associant une fleur cultivée en Indoor à un enrobage de pollen enrichi (notre Golden High) 🌼 Un produit transformé à mi-chemin entre la fleur et la résine, qui se distingue par sa texture et son identité aromatique.\nCette petite « croquette » dévoile une double signature : les notes végétales caractéristiques de la fleur et les nuances profondes du hash.\nUne référence à part entière dans la collection boostée WOOD, destinée à un public averti.\nCaractéristiques :\nNom : Uranus\nCulture de la fleur : Indoor\nGamme : Boostée\nType : fleur enrobée de pollen enrichi\nEnrobage : Golden High\nProfil aromatique : végétal et résineux\nParticularité : association de la fleur et du pollen\nPublic : averti, déconseillé aux débutants\nPrix : 12 €/g\nWOOD — See differently. Le CBD autrement.",
  "trim":"TRIM CBD 🌿🌱💰\nCollection CBD | Greenhouse\nChez WOOD, même notre Trim est merveilleuse ! ✨\nIssue de fleurs de CBD cultivées en Greenhouse et fraîchement broyées, notre Trim dévoile un profil aromatique végétal, frais et authentique. 🌿\nUn format économique pensé pour les petits budgets, sans renoncer à l’identité aromatique de nos fleurs. À chacun son usage. 💰\nCaractéristiques :\nNom : Trim CBD\nCulture : Greenhouse\nGamme : Naturelle\nType : fleurs de CBD fraîchement broyées\nProfil aromatique : végétal et naturel\nParticularité : format économique\nTarifs dégressifs :\n10 g : 15 € — soit 1,50 €/g\n50 g : 62,50 € — soit 1,25 €/g\n100 g : 100 € — soit 1 €/g\nWOOD — Si c’est WOOD, c’est GOOD.",  /* 27/11 : sa fiche, mot pour mot, sauf une phrase : « À chacun son usage, boule à thé ou feuille à rouler. » devient « À chacun son usage. » — choix de Florent le 27/11 (boule à thé = infusion, interdite depuis le 15/05/2026 ; feuille à rouler contredit « Ne pas Fumer » du pochon). */
  "cherry-pie":"CHERRY PIE 🍒🥧🌱\nCollection CBD | Greenhouse\nIl y a des parfums qui traversent les années et réveillent instantanément de doux souvenirs… La Cherry Pie en fait partie. 😊\nCultivée en Greenhouse, cette fleur dévoile un profil aromatique fruité et gourmand, évoquant les délicieuses tartes aux fruits d’autrefois. 🥧\nUne signature olfactive empreinte de douceur et de nostalgie, qui rappelle les saveurs réconfortantes de notre enfance. 🍒\nCaractéristiques :\nNom : Cherry Pie\nCulture : Greenhouse\nGamme : Naturelle\nType : fleur de CBD naturel\nArômes : fruités, doux et gourmands\nParticularité : profil aromatique authentique\nTarifs promotionnels :\n10 g : 30 € — soit 3 €/g\n20 g : 50 € — soit 2,50 €/g\nWOOD — Si c’est WOOD, c’est GOOD.",  /* 27/11 : sa fiche, mot pour mot (+ emojis). */
  "golden-high":"GOLDEN HIGH 🌟🔥🏆\nCollection Boostée | Signature historique WOOD\nLe Golden High, c’est là que tout a commencé ! Première référence enrichie à avoir intégré le catalogue WOOD, ce pollen fait désormais partie intégrante de notre histoire. 🏆\nIssu de la génétique Amnesia, il se distingue par sa magnifique couleur blonde aux reflets dorés, qui lui vaut son appellation Golden High. Sa texture finement sableuse, légère et friable rappelle celle des pollens traditionnels. ✨\nSon identité aromatique prononcée et sa consistance caractéristique en font une référence historique de notre collection de résines boostées. 🔥\nCaractéristiques :\nNom : Golden High\nGénétique : Amnesia\nGamme : Boostée\nType : pollen enrichi\nAspect : blond aux nuances dorées\nTexture : sableuse et friable\nProfil aromatique : prononcé et authentique\nParticularité : première référence boostée de l’histoire de WOOD\nPrix : 11 €/g\nWOOD — See differently. Le CBD autrement.",  /* 06/12 : sa fiche, mot pour mot (+ emojis) ; remplace l’ancien texte « Le POLLEN STRONG référence ! » */
  "jelly-high":"JELLY HIGH 🍮🔥⭐\nCollection Boostée | Signature WOOD\n¡Hola! Derrière ce nom aux accents espagnols se cache une résine à l’identité bien trempée : la Jelly High. 🇪🇸\nNotre Caramelo Piatella se distingue par une texture incroyablement onctueuse, rappelant celle d’un caramel fondant. Son profil aromatique dévoile de généreuses notes sucrées et résineuses, à la fois profondes et gourmandes. 🍮\nUne rencontre entre l’authenticité des résines traditionnelles et la singularité d’une texture moderne. ✨\nCaractéristiques :\nNom : Jelly High\nGamme : Boostée\nType : résine type Piatella\nTexture : souple et onctueuse\nArômes : sucrés, gourmands et résineux\nParticularité : texture caractéristique du Caramelo\nPrix : 11 €/g\nWOOD — Si c’est WOOD, c’est GOOD.",  /* 29/11 : sa NOUVELLE fiche, mot pour mot (+ emojis) — remplace l'ancien texte (« Le Caramelo qui manque à ta vie… »). */
  /* 26/11/2026 — CBN CREAM : sa fiche MOT POUR MOT (envoyée par Florent) + emojis : titre 🫒 (« belle olive », le
     même que son champ Variété) · 🌶️ épicé · 📼 old school ; dans le texte 🕰️ (résines d'autrefois) et 🌿
     (collection naturelle). Ancien texte (« marocain », contraire à sa fiche « afghan ») : `git show` de ce commit.
     Sa photo est celle que Florent appelle « Beldia » (« La photo de la beldia c'est la cbn cream »).
     « Prix : 9 €/g » doit suivre p[0] si le prix change. */
  "cbn-cream":"CBN CREAM — L’AUTHENTIQUE 🫒🌶️📼\nCollection Classique | CBD & CBN\nAvis aux nostalgiques… La fameuse résine du tonton, ça vous parle ? La CBN Cream rend hommage aux résines d’autrefois, avec une identité résolument Old School 🕰️\nAssociant le CBD et le CBN, cette résine de type afghan se présente sous la forme d’une belle olive, à la robe sombre et légèrement satinée. Son apparence rappelle celle des résines traditionnelles.\nSon profil aromatique généreusement épicé dévoile un parfum profond, savoureux et authentique, empreint de nostalgie.\nOld School dans l’âme, moderne dans sa composition : la CBN Cream fait le lien entre tradition et innovation au sein de la collection classique WOOD 🌿\nCaractéristiques :\nNom : CBN Cream\nGamme : Classique\nComposition : CBD & CBN\nType : résine d’inspiration afghane\nArômes : épicés, intenses et authentiques\nAspect : sombre et légèrement satiné\nParticularité : association de deux cannabinoïdes\nPrix : 9 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 14/11 : « 🪻 Delicioso » retiré de la note de goût — même raison que
     dans FLEURS : ça nommait une variété. Le reste est conservé tel quel,
     ce sont les mots de WOOD (REFERENTIEL-PRODUITS-WOOD.md:30), et ils ne
     parlent que de goût et d'odeur — jamais d'un effet. */
  /* 25/11 : la fiche de Florent, MOT POUR MOT (« La description c'est ça,
     rajoute 2 ou 3 emojis cohérents pour le côté vivant ») : seuls 🍓 ❄️ ✨
     sont ajoutés. Aucun emoji qui évoque de manger ou de fumer (ingérables
     interdits, « Ne pas fumer » sur le pochon). « CBD » seul = la catégorie,
     autorisé (wood_aucune_molecule_affichee). Le prix « 10 €/g » est écrit
     en dur : il doit suivre p[0] de FLEURS si Ana le change. */
  /* 26/11/2026 — VENOM : sa fiche MOT POUR MOT (work/visuels-produits/venom/venom-description.txt),
     + 3 emojis (🐍 💜 🌲 ; « c'est toi qui décide »). Relue au crible : ni drogue, ni effet,
     ni « naturel ». « Prix : 15 €/g » doit suivre p[0] si le prix change. */
  "venom":"VENOM 🐍\nCollection Boostée | Culture hybride\nIssue de la génétique Samurai et cultivée en hybride, la Venom est une fleur à l’identité singulière. Ses magnifiques reflets pourpres, mêlés à des nuances de vert, lui confèrent une allure mystérieuse et atypique 💜\nUne inspiration, une découverte, un caractère bien trempé : la Venom ne laisse pas indifférent.\nSon profil aromatique révèle une dominante boisée et terreuse, subtilement relevée par de légères notes d’agrumes. Un équilibre entre profondeur et fraîcheur qui souligne toute la personnalité de cette génétique 🌲\nCaractéristiques :\nGénétique : Samurai\nCulture : hybride\nGamme : Boostée\nType : fleur boostée\nArômes : boisés, terreux et légèrement acidulés\nAspect : reflets Purple\nPrix : 15 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 26/11/2026 — TRANSYLVANIA KUSH : sa fiche MOT POUR MOT (envoyée par Florent) + les emojis demandés
     (« 2-3 emojis dans la description et 3 emojis qui décrivent la plante ») : titre 🍬 saveur · 🔥 boostée ·
     💎 premium ; dans le texte 🏰 (Transylvanie), ✨ (cristallisée), 🕯️ (Dracula, sobre : pas d'Halloween).
     Relue : ni « cannabis », ni effet, ni drogue. « Prix : 15 €/g » doit suivre p[0] si le prix change. */
  "transylvania-kush":"TRANSYLVANIA KUSH 🍬🔥💎\nCollection Premium Boostée | Indoor | Édition limitée\nUn bonbon ou un sort ? Bienvenue dans l’univers mystérieux de la Transylvania Kush… 🏰\nIssue de la génétique Skittlez et cultivée en Indoor, cette fleur premium boostée se distingue par ses buds longilignes, ses nuances de vert clair et son apparence délicatement cristallisée ✨\nDerrière son nom ténébreux se cache un profil aromatique étonnamment doux et sucré, rappelant l’univers des confiseries. Un contraste saisissant entre son identité mystérieuse et sa signature olfactive gourmande.\nUne édition limitée signée WOOD, inspirée des légendes de Transylvanie et de l’univers de Dracula 🕯️\nCaractéristiques :\nGénétique : Skittlez\nCulture : Indoor\nGamme : Premium Boostée\nType : fleur boostée\nArômes : sucrés et gourmands\nAspect : buds longilignes et lumineux\nCollection : édition limitée\nPrix : 15 €/g\nWOOD — See differently. Le CBD autrement.",
  /* 26/11/2026 — PURPLE : sa fiche MOT POUR MOT (envoyée par Florent) + emojis : titre 🌶️ saveur · ☯️ intensité
     modérée · 💜 couleur (le même que son champ Variété ; pas Premium) ; dans le texte 🕰️ (intemporelle) et 🍂
     (pistils cuivrés). Relue : ni « cannabis », ni effet. « Prix : 11 €/g » doit suivre p[0] si le prix change. */
  "purple":"PURPLE 🌶️☯️💜\nCollection Boostée | Glasshouse\nUn nom emblématique, une couleur reconnaissable entre mille, un parfum qui ravive les souvenirs… La Purple rend hommage aux variétés intemporelles qui ont marqué toute une génération de connaisseurs 🕰️\nIssue de la génétique Purple OG et cultivée en Glasshouse, elle dévoile de profondes nuances pourpres, presque violacées, contrastées par une multitude de pistils cuivrés 🍂\nSon profil terpénique caractéristique associe des notes boisées et poivrées, lui conférant une identité aromatique authentique, légèrement épicée et pleine de caractère.\nLa Purple occupe une place à part dans la collection boostée WOOD, avec un positionnement plus modéré que les autres références de la gamme.\nCaractéristiques :\nGénétique : Purple OG\nCulture : Glasshouse\nGamme : Boostée\nType : fleur boostée\nArômes : boisés, poivrés et épicés\nAspect : nuances pourpres et généreux pistils cuivrés\nParticularité : profil terpénique typique des Purple\nPrix : 11 €/g\nWOOD — See differently. Le CBD autrement.",
  "charlotte":"CHARLOTTE 🍓\nCollection Premium | Indoor Élite\nIssue de la génétique Strawberry Payton, la Charlotte incarne toute la finesse d’une fleur de CBD cultivée en Indoor gamme Élite. Ses têtes particulièrement compactes et généreuses dévoilent de belles nuances de vert, sublimées par des pistils cuivrés et un épais manteau de trichomes à l’aspect givré ❄️\nSon parfum enivrant révèle un profil aromatique gourmand, où les notes sucrées se mêlent harmonieusement aux nuances fruitées. Une véritable signature olfactive, à la fois douce, raffinée et expressive ✨\nCaractéristiques :\nGénétique : Strawberry Payton\nCulture : Indoor Élite\nGamme : Premium\nType : fleur de CBD\nArômes : sucrés et fruités\nAspect : dense, compact et cristallisé\nPrix : 10 €/g\nWOOD — See differently. Le CBD autrement.",
  "green-skunk":"GREEN SKUNK — L’INTEMPORELLE 🍬🌿🏅\nCollection Naturelle | Indoor | Signature historique WOOD\nDepuis 2020, elle nous accompagne sans jamais quitter notre catalogue. La Green Skunk, c’est notre plus ancienne référence, une véritable incontournable qui fait partie de l’histoire et de l’identité de WOOD. 🏅\nCultivée en Indoor, cette fleur de CBD naturel se distingue par ses belles nuances de vert clair et son aspect généreusement polleneux. 🌿\nSon profil aromatique gourmand dévoile de délicates notes sucrées de Bubble Gum, qui viennent subtilement compléter son caractère végétal et authentique. 🍬\nLes années passent, les variétés se succèdent, mais la Green Skunk reste fidèle au rendez-vous. Un grand classique de notre collection naturelle.\nCaractéristiques :\nNom : Green Skunk\nCulture : Indoor\nGamme : Naturelle\nType : fleur de CBD naturel\nArômes : gourmands, légèrement sucrés et Bubble Gum\nAspect : clair et généreusement polleneux\nParticularité : référence historique WOOD depuis 2020\nPrix : 9 €/g\nWOOD — See differently. Le CBD autrement.",  /* 29/11 : sa fiche, mot pour mot (+ emojis). */
  "small-bud":"LA SMALL BUD DU MOMENT ✨🌱💰\nCollection CBD | Indoor | Sélection évolutive\nPetites par la taille, grandes par leur qualité ! Chez WOOD, les Small Buds sont de véritables petites pépites. ✨\nExclusivement issues de cultures Indoor, ces petites têtes compactes et savoureuses offrent une excellente alternative pour les amateurs de CBD naturel à la recherche d’un équilibre entre qualité et budget. 💰\nParfois Plutonium, parfois Orange Bud, parfois même Ice Cream… Notre sélection évolue au gré des arrivages et des opportunités du marché. Chaque variété possède sa propre identité aromatique, faisant de cette référence une découverte régulièrement renouvelée. 🔄\nLe nom change, mais notre exigence de qualité reste la même. Parce que chez WOOD, même les petites têtes ont tout des grandes !\nCaractéristiques :\nNom : La Small Bud du moment\nGénétique : variable selon les arrivages\nCulture : exclusivement Indoor\nGamme : Naturelle\nType : petites fleurs de CBD naturel\nAspect : petits buds compacts\nArômes : variables selon la variété sélectionnée\nParticularité : excellent rapport qualité-prix\nPrix : 7 €/g\nWOOD — Si c’est WOOD, c’est GOOD.",  /* 29/11 : sa fiche, mot pour mot (+ emojis). */
  "bloody-mary":"BLOODY MARY 🍊💜💎\nCollection CBD | Indoor Élite Premium\nUn nom aussi singulier que son apparence… La Bloody Mary est une véritable curiosité botanique au sein de la collection Élite Premium de WOOD. 💎\nIssue de la génétique Orange Blood Diesel et cultivée en Indoor, cette fleur de CBD naturel dévoile une palette de couleurs remarquable. Ses nuances de vert intense se mêlent à de profonds reflets pourpres et bordeaux, sublimés par de magnifiques pistils orangés. 💜\nVéritable élixir aromatique, la Bloody Mary se distingue par la complexité de son parfum. Ses notes d’agrumes, fraîches et acidulées, rencontrent une dominante boisée, profonde et authentique. 🍊\nUne fleur aussi remarquable visuellement que par sa richesse aromatique, à l’identité résolument atypique.\nCaractéristiques :\nGénétique : Orange Blood Diesel\nCulture : Indoor Élite\nGamme : Premium\nType : fleur de CBD naturel\nArômes : agrumes, boisés et acidulés\nAspect : nuances vert intense, pourpres et bordeaux\nParticularité : profil aromatique riche et complexe\nPrix : 10 €/g\nWOOD — See differently. Le CBD autrement.",  /* 27/11 : sa fiche, mot pour mot (+ emojis). */
  "fleur-mystere":"Goût : un goût surprenant, une odeur particulière — « la fleur magique ».\nLa variété n'est pas annoncée : c'est tout le principe.",
};
function descHTML(f){
  /* 25/11/2026 — §50 V5 : après une ligne « Caractéristiques : », les lignes
     « Libellé : valeur » s'affichent en TABLEAU (fiche technique lisible d'un
     coup d'œil, recommandation Baymard). MÊMES MOTS, mot pour mot : seule la
     mise en forme change. Ailleurs, chaque ligne reste un paragraphe. */
  if(DESC[f.slug]){
    const L=DESC[f.slug].split("\n").filter(Boolean), KV=/^([^:]{2,24}?) : (.+)$/;
    let out="", i=0;
    while(i<L.length){
      if(/^(Caractéristiques|Tarifs dégressifs|Tarifs promotionnels) :$/.test(L[i])){
        let k=i+1; const rows=[];
        while(k<L.length && KV.test(L[k])){ const m=L[k].match(KV); rows.push(`<tr><th scope="row">${m[1]}</th><td>${m[2]}</td></tr>`); k++; }
        if(rows.length>=2){ out+=`<p class="p-carac-t">${L[i]}</p><table class="p-carac">${rows.join("")}</table>`; i=k; continue; }
      }
      out+=`<p>${L[i]}</p>`; i++;
    }
    return out;
  }
  const m=MOLEC[f.slug]||{};const bits=[];
  /* `m.mol` n'entre plus dans cette liste (14/11) : elle fabriquait une
     description du genre « Stoned — CBD + · intensité ultra fort », donc une
     molécule écrite en toutes lettres. Aujourd'hui aucun produit n'emprunte
     cette branche (les 10 clés de MOLEC ont toutes une entrée dans DESC),
     mais elle se réveillerait au premier produit sans description. */
  if(m.ia)bits.push("intensité "+m.ia.toLowerCase());if(m.ar)bits.push("profil "+m.ar.toLowerCase());
  /* ⚠️ 15/11 — CE REPLI DISAIT « fleur de CBD » POUR TOUT LE MONDE.
     Sur la fiche Snow, qui est une RÉSINE, la page affichait en sous-titre
     « Résine CBD » et trois lignes plus bas « Snow — fleur de CBD ». La même
     page se contredisait sur la nature du produit. Un repli doit rester muet
     sur ce qu'il ne sait pas, jamais inventer la catégorie. */
  const nature = f.type==="resine" ? "résine de CBD" : "fleur de CBD";
  return `<p>${f.nom} — ${bits.join(" · ")||nature}. Sélectionnée par WOOD, avec notre exigence habituelle.</p>`;
}

/* ---- PROMOS « Bons plans » (offres réelles Ana) -------------------------
   Chaque offre a un FOND (photo, le monde de la boutique : nuit botanique,
   cloche en verre, coulure de bombe) et sa typographie est écrite PAR-DESSUS,
   en vrai texte, dans la Fraunces du site. Ana écrit « les variétés changent
   régulièrement » : un prix doit donc rester modifiable en une ligne, pas
   peint dans des pixels.
   · gros / unite : le grand chiffre
   · badge        : le sticker posé en haut à gauche (identité WOOD — Ana :
                    « j'ai du graffiti et des stickers de partout »)
   Le 10 g et le 20 g partagent le même fond, l'un en miroir : c'est la même
   offre en deux tailles, elle l'écrit au singulier.                        */
const PROMOS=[
  {key:"mystere",lien:"produit.html?f=fleur-mystere",name:"Fleur Mystère",tag:"Mystère",mystery:true,badge:"Mystère",
   desc:"La surprise du moment · on choisit pour toi",c:["#cbe3a8","#7a8a2e"],
   price:"9 €/g",sub:"1 g 9 € · 3 g 25 € · 5 g 40 € · 10 g 70 € · 25 g 140 €"},

  {key:"gta",lien:"produit.html?f=promo-gta-15g",badge:"GTA",gros:"15",unite:"g",
   name:"La promo GTA · 15 g",tag:"Offre",desc:"La variété du moment",
   c:["#c8f58f","#4ca72c"],price:"50 €",sub:"15 g · 50 €"},

  /* mots d'Ana, verbatim : « La promo 10G 30€ ou 20G 50€ (Les variétés changent
     régulièrement : une fleur fruitée et une fleur terreuse) » */
  {key:"p10",lien:"produit.html?f=promo-10g",gros:"10",unite:"g",
   name:"La promo 10 g",tag:"Offre",desc:"Une fleur fruitée + une fleur terreuse, qui changent régulièrement",
   c:["#f3c27a","#b5651d"],price:"30 €",sub:"10 g · 30 €"},

  {key:"p20",lien:"produit.html?f=promo-20g",gros:"20",unite:"g",
   name:"La promo 20 g",tag:"Offre",desc:"La même, en double — fruitée + terreuse, qui changent régulièrement",
   c:["#e6b36a","#9a5a18"],price:"50 €",sub:"20 g · 50 €"},

  {key:"trim",lien:"produit.html?f=trim",badge:"Petit prix",gros:"Trim",unite:"",
   name:"Le Trim",tag:"Petit prix",desc:"Gros volume, petit budget",
   c:["#cfe39a","#7a8a2e"],price:"dès 15 €",sub:"10 g 15 € · 50 g 62,50 € · 100 g 100 €"},
];

/* ---- Le visuel d'une offre -----------------------------------------------
   Aucune photo de produit, et c'est un choix de fond : la variete d'une promo
   TOURNE (« les variétés changent régulièrement »). Montrer une fleur qui n'est
   pas celle vendue serait un visuel trompeur sur une caractéristique
   essentielle, et la mention « photo non contractuelle » ne couvre pas ça
   (art. L121-2 du Code de la consommation).
   Alors le sujet, c'est le GRAMMAGE : chiffre en Fraunces, énorme, qui déborde
   du cadre. Le fond est la fresque de la boutique (assets/scenes/mural.webp,
   déjà chargée par le pied de page : zero octet de plus), assombrie pour
   rester une matiere et non un sujet. Le seul accent est le sticker du prix.
   Dosage vise : 80% calme premium, 15% matiere brute, 5% accent street.    */
const nwList=t=>String(t||'').split(' · ').map(x=>`<span class="nw">${x}</span>`).join(' · ');  /* 06/12 : « 25 g 140 / € » */
function promoArt(p){
  return `<span class="pm-over">
      ${p.badge?`<span class="sticker st-top pm-badge">${p.badge}</span>`:""}
      <span class="pm-q">${p.gros}${p.unite?`<i>${p.unite}</i>`:""}</span>
      <span class="sticker st-top pm-prix">${p.price}</span>
    </span>`;}
function promoHeroHTML(p){
  return `<div class="ph-in">
    <div class="ph-txt">
      <span class="ph-flag">La promo du moment</span>
      <h3 class="ph-name">${p.name}</h3>
      <p class="ph-desc">${p.desc}</p>
      <div class="ph-price">${p.price}</div>
      <div class="ph-sub">${nwList(p.sub)}</div>
      <a class="btn btn-primary ph-cta" href="${p.lien||'fleurs.html'}">Voir l'offre <span class="arr">→</span></a>
    </div>
    <div class="ph-art" aria-hidden="true"><div class="ph-halo" style="background:radial-gradient(circle,${p.c[0]}66,transparent 70%)"></div><span class="ph-visuel">
        <span class="ph-q">?</span>
        ${p.badge?`<span class="sticker st-top ph-badge">${p.badge}</span>`:""}
      </span></div>
  </div>`;}
function promoMiniHTML(p){
  return `<a class="promo-mini pm-${p.key}" href="${p.lien||'fleurs.html'}">
    <span class="pm-art">${promoArt(p)}</span>
    <span class="pm-body"><b>${p.name}</b><span class="pm-sub">${p.desc}</span>
      <span class="pm-gram">${nwList(p.sub)}</span>
      <span class="pm-go">Voir l'offre <span class="arr">→</span></span></span>
  </a>`;}

/* ===================== CHROME (header / footer / botnav / advisor) ===================== */
function markSVG(){return `<svg class="mark" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="12.5" stroke-linecap="round" aria-hidden="true"><path d="M50 42 V12 M14 42 H86 M24 20 L76 64 M76 20 L24 64"/><circle cx="50" cy="80" r="6.5" fill="currentColor" stroke="none"/></svg>`;}
function headerHTML(){return `<div class="container header-in">
  <a class="logo" href="index.html" aria-label="WOOD · CBD à Nice"><img class="logo-img" src="assets/icons/wood-logo-blanc.png?v=1" alt="WOOD" width="150" height="30"></a>
  <nav class="nav" aria-label="Navigation principale">
    <a href="fleurs.html">Fleurs</a><a href="fleurs.html?type=resine">Résines</a>
    <a href="fleurs.html?tier=boostes">Boostés</a><a href="promos.html">Promos</a><a href="index.html#boutiques">Boutiques</a><a href="index.html#histoire">L'histoire</a>
  </nav>
  <div class="header-cta">
    <button class="icon-btn search" aria-label="Rechercher"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></button>
    <button class="icon-btn favBtn" id="favBtn" aria-label="Mes coups de cœur"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z"/></svg><span class="fav-count" id="favCount">0</span></button>
    <a class="icon-btn" id="compteBtn" href="compte.html" aria-label="Mon compte"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></a>
    <a class="icon-btn" id="cartBtn" href="panier.html" aria-label="Panier"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span class="cart-count" id="cartCount">0</span></a>
    <button class="icon-btn burger" id="burger" aria-label="Menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div></div>`;}
function footerHTML(){return `<div class="container">
  <div class="footer-cta reveal">
    <div><h3 class="serif">Rejoins le cercle WOOD</h3><p class="muted">${apiActif()
      ? "Nouveautés, sélections et offres — directement dans ta boîte mail."
      : "Les nouveautés passent d'abord sur Instagram — la lettre par e-mail arrive avec la commande en ligne."}</p></div>
    ${apiActif()
      ? `<form class="newsletter" id="newsletterForm"><input type="email" id="nlMail" placeholder="Ton e-mail" aria-label="Ton adresse e-mail" required><button class="btn btn-primary" type="submit">OK →</button></form>`
      : `<div class="socials"><a href="https://instagram.com/wood.cbdshop" target="_blank" rel="noopener">◎ Instagram</a><a href="https://facebook.com/Woodcbdshopnice" target="_blank" rel="noopener">ƒ Facebook</a></div>`}
  </div>
  <div class="footer-top">
    <div><div class="big-logo"><img class="logo-img logo-img-lg" src="assets/icons/wood-logo-blanc.png?v=1" alt="WOOD" height="40"></div>
      <p class="muted" style="margin:.6rem 0 1rem;max-width:30ch">La Maison du chanvre, à Nice. Si c'est WOOD, c'est GOOD.</p>
      ${apiActif()?`<div class="socials"><a href="https://instagram.com/wood.cbdshop" target="_blank" rel="noopener">◎ Instagram</a><a href="https://facebook.com/Woodcbdshopnice" target="_blank" rel="noopener">ƒ Facebook</a></div>`:""}</div>
    <div><h4>Boutique</h4><ul><li><a href="fleurs.html">Fleurs</a></li><li><a href="fleurs.html?type=resine">Résines</a></li><li><a href="fleurs.html?tier=boostes">Boostés</a></li><li><a href="bestsellers.html">Best-sellers</a></li><li><a href="promos.html">Promos</a></li></ul></div>
    <div><h4>Infos</h4><ul><li><a href="barla.html">Boutique Barla</a></li><li><a href="borriglione.html">Boutique Borriglione</a></li><li><a href="contact.html">Contact</a></li><li><a href="faq.html">FAQ</a></li><li><a href="index.html#histoire">L'histoire</a></li></ul></div>
    <div><h4>Légal</h4><ul><li><a href="mentions-legales.html">Mentions légales</a></li><li><a href="cgv.html">CGV</a></li><li><a href="confidentialite.html">Confidentialité</a></li><li><a href="confidentialite.html#cookies">Cookies</a></li></ul></div>
  </div>
  <div class="footer-pay"><span class="muted">Paiement en boutique</span></div>
  <div class="legal"><span>© 2026 WOOD CBD — JM BULLY · SIRET 888 112 836 00018 · THC &lt; 0,3 % · Vente interdite aux mineurs (18+) · Le CBD n'est pas un médicament · Ne pas fumer · N'abuse pas.</span><span class="tag tag-maquette">Commande en ligne bientôt · réservation par téléphone</span></div></div>`;}
function botnavHTML(active){const I={home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',fleurs:'<path d="M12 2s5 4 5 10a5 5 0 0 1-10 0c0-6 5-10 5-10Z"/>',bestsellers:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',promos:'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>',cart:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/>',shop:'<path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>'};
  const a=(k,href,lbl,cls="")=>`<a href="${href}" class="${cls}${active===k?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${I[k]}</svg>${lbl}</a>`;
  return a('home','index.html','Accueil')+a('bestsellers','bestsellers.html','Best-sellers')/* 06/12 : « Fleurs » -> « Best-sellers » (Florent) */+`<a href="promos.html" class="bn-promo${active==='promos'?' active':''}" aria-label="Promos"><span class="bn-seal" aria-hidden="true"><span class="bn-pct">%</span></span>Promos</a>`/* 06/12 : « Explorer » -> « Promos » (Florent), puis « un joli bouton, chic, classe et thème WOOD » : macaron crème, % en Fraunces italique vert forêt */+`<a href="panier.html" data-cart-open class="bn-cart${active==='cart'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${I.cart}</svg><span class="cart-count" id="cartCountM">0</span>Pochon</a>`+a('shop','index.html#boutiques','Boutiques');}
function advisorHTML(){return `<span class="ava">🌿</span><span class="txt">Besoin d'aide pour choisir ?<small>Ana te répond — sans pression.</small></span>`;}

function injectChrome(page){
  if(!document.querySelector(".announce")){const an=document.createElement("div");an.className="announce";an.setAttribute("aria-hidden","true");
    an.innerHTML=`<div class="announce-track">${Array(2).fill("<span>🏪 Retrait dans nos 2 boutiques</span><span>🔬 Testé en labo · THC &lt; 0,3 %</span><span>📍 2 boutiques à Nice</span><span>✳ Si c'est WOOD, c'est GOOD</span><span>🌿 Conseil sans pression</span>").join("")}</div>`;
    document.body.insertBefore(an,document.body.firstChild);}
  const h=document.querySelector('[data-chrome="header"]'); if(h){h.className="header";h.id="header";h.innerHTML=headerHTML();}
  const f=document.querySelector('[data-chrome="footer"]'); if(f){f.className="footer";f.innerHTML=footerHTML();}
  const b=document.querySelector('[data-chrome="botnav"]'); if(b){b.className="botnav";b.setAttribute("aria-label","Navigation mobile");b.innerHTML=botnavHTML(page);}
  const a=document.querySelector('[data-chrome="advisor"]'); if(a){a.className="advisor";a.id="advisor";a.innerHTML=advisorHTML();}
  /* 06/12 (Florent : « pleins de défauts visuels ») : la bulle couvrait le texte,
     les boutons et le pied de page. Elle s'efface quand on descend, revient dès
     qu'on remonte ; sur téléphone elle n'apparaît pas sur le haut de page (elle
     masquait le texte d'accueil) ; sur ordinateur elle se réduit à un rond. */
  if(a&&!window.__advScroll){window.__advScroll=1;let ly=scrollY,tk=0;
    const advUpd=()=>{tk=0;const y=scrollY,mob=innerWidth<=900,H=document.documentElement.scrollHeight;
      const down=y>ly+4,up=y<ly-4;
      if(down)a.classList.add("adv-hide");
      else if(up)a.classList.remove("adv-hide");
      if(mob&&y<innerHeight*.6)a.classList.add("adv-hide");
      if(y+innerHeight>H-220)a.classList.add("adv-hide");
      a.classList.toggle("adv-mini",!mob&&y>380);
      if(down||up)ly=y;};
    addEventListener("scroll",()=>{if(!tk){tk=1;requestAnimationFrame(advUpd);}},{passive:true});advUpd();}
  brancherNewsletter();
}

/* La lettre d'information n'est proposée que si l'API peut vraiment
   l'enregistrer. Avant, le formulaire avalait l'adresse sans rien faire. */
function brancherNewsletter(){
  const form=document.getElementById("newsletterForm"); if(!form||form.dataset.pret)return;
  form.dataset.pret="1";
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const champ=document.getElementById("nlMail"), mail=(champ&&champ.value||"").trim();
    if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(mail)){toast("Vérifie ton adresse e-mail");return;}
    const btn=form.querySelector("button"); if(btn)btn.disabled=true;
    try{ await WoodAPI.newsletter({email:mail}); champ.value=""; toast("C'est noté — à très vite 🌿"); }
    catch(err){ toast("L'inscription n'a pas pu être enregistrée. Réessaie dans un instant."); }
    finally{ if(btn)btn.disabled=false; }
  });
}

/* ===================== TOAST ===================== */
function toast(msg){let t=document.createElement("div");t.textContent=msg;Object.assign(t.style,{position:"fixed",left:"50%",bottom:"88px",transform:"translateX(-50%) translateY(20px)",background:"#17211a",color:"#f1f0e6",border:"1px solid #2c3a30",padding:".8em 1.2em",borderRadius:"999px",zIndex:99,fontWeight:"700",fontSize:".9rem",boxShadow:"0 18px 50px rgba(0,0,0,.5)",opacity:"0",transition:".3s cubic-bezier(.16,1,.3,1)",maxWidth:"90vw",textAlign:"center"});document.body.appendChild(t);requestAnimationFrame(()=>{t.style.opacity="1";t.style.transform="translateX(-50%) translateY(0)";});setTimeout(()=>{t.style.opacity="0";t.style.transform="translateX(-50%) translateY(20px)";setTimeout(()=>t.remove(),320);},2300);}

/* ===================== PANIER ===================== */
/* LE POCHON, RELU DU NAVIGATEUR — et nettoyé au passage.
   ⚠️ Un visiteur peut déjà avoir en mémoire une ligne sans prix, ajoutée
   avant que `cartAdd()` ne les refuse (l'aperçu rapide proposait « 10 g
   null € » pour les résines). Elle comptait zéro dans le total : on la
   retire, sinon le correctif ne protège que les nouveaux visiteurs.
   On se protège aussi d'un `localStorage` illisible ou falsifié : une
   quantité négative, un prix en chaîne de caractères, un objet sans slug. */
/* Le prix d'une ligne se relit dans le CATALOGUE, jamais dans le pochon.
   Trois cas, et un seul endroit pour les trois. */
function prixDuJour(f,x){
  if(Number(x.g) > 0){                                  // grammage du catalogue
    const gi = GRAMS.indexOf(Number(x.g));
    return gi >= 0 && Array.isArray(f.p) ? Number(f.p[gi]) : NaN;
  }
  if(Array.isArray(f.opts)){                            // offre à plusieurs formats
    const o = f.opts.find(o => o[0] === x.opt);
    return o ? Number(o[1]) : NaN;
  }
  return Number(f.price);                               // offre à prix unique
}
/* ⚠️ 15/11 — LE POCHON GARDAIT LE PRIX DU JOUR OÙ ON AVAIT CLIQUÉ.
   Vu en vrai : le pochon affichait « Rainbow · 3 g · 25 € » pendant que la
   fiche du même produit affichait 22 €. `cartAdd()` écrit `unit` dans
   localStorage, et plus rien ne le relisait — donc toute correction de prix
   (et on vient d'en faire 115 d'après la carte imprimée) laissait un prix
   fantôme dans le pochon des gens déjà passés.
   Ce n'est pas qu'un affichage : le seul tunnel qui existe est « je réserve
   et je dicte ma commande au téléphone ». Le client dictait un total que la
   boutique ne pratique plus, et c'est la vendeuse qui devait le contredire.
   Même famille que la remise fantôme en localStorage — l'argent ne vit pas
   dans le navigateur. On relit le prix à CHAQUE lecture du pochon, et une
   ligne dont le produit ou le format n'existe plus disparaît au lieu d'être
   vendue à un prix inventé. */
function lireLePochon(){
  let brut;
  try { brut = JSON.parse(localStorage.getItem("wood_cart")||"[]"); }
  catch(e){ return []; }
  if(!Array.isArray(brut)) return [];
  const lignes = [];
  brut.forEach(x => {
    if(!x || typeof x.slug !== "string" || !x.slug) return;
    const q = Math.floor(Number(x.q));
    if(!Number.isFinite(q) || q <= 0) return;
    const f = byId(x.slug);
    if(!f) return;                                       // produit retiré du catalogue
    const unit = prixDuJour(f,x);
    if(!Number.isFinite(unit) || unit <= 0) return;      // format qui ne se vend plus
    lignes.push(Object.assign({}, x, { nom:f.nom, unit, q }));
  });
  return lignes;
}
let cart=lireLePochon();
/* ⚠️ 15/11 — DEUX ONGLETS, DEUX POCHONS, ET LE DERNIER ÉCRASE L'AUTRE.
   Rien n'écoutait `storage`. Quelqu'un qui ouvre une fiche produit dans un
   second onglet (le geste le plus banal du monde) et y ajoute un article :
   le premier onglet continue d'afficher l'ancien pochon et le réécrit au
   premier clic — l'article ajouté disparaît sans un mot.
   `storage` n'est émis que dans les AUTRES onglets, donc pas de boucle. */
if(typeof window!=="undefined" && typeof window.addEventListener==="function"){
  window.addEventListener("storage", e => {
    if(e.key === "wood_cart"){
      cart = lireLePochon();
      updateCartBadges();
      if(document.getElementById("cdItems")) renderCartDrawer();
      if(window.__renderCart) window.__renderCart();
      return;
    }
    /* Les coups de cœur avaient le même trou que le pochon : un cœur touché
       dans un autre onglet n'était pas vu ici, et le prochain clic écrasait
       la liste de l'autre onglet. */
    if(e.key === "wood_fav"){
      favs = lireLesFavoris();
      updateFavBadges();
      document.querySelectorAll("[data-fav]").forEach(b=>{
        const on = isFav(b.dataset.fav), f = byId(b.dataset.fav), nom = f?f.nom:"ce produit";
        b.classList.toggle("on", on);
        b.textContent = on ? "♥" : "♡";
        b.setAttribute("aria-pressed", String(on));
        b.setAttribute("aria-label", on
          ? "Retirer "+nom+" de tes coups de cœur"
          : "Ajouter "+nom+" à tes coups de cœur");
      });
      if(document.getElementById("favItems")) renderFavDrawer();
    }
  });
}
function saveCart(){localStorage.setItem("wood_cart",JSON.stringify(cart));}
function cartCount(){return cart.reduce((s,x)=>s+x.q,0);}
function updateCartBadges(){document.querySelectorAll("#cartCount,#cartCountM").forEach(e=>e.textContent=cartCount());}
/* LA PORTE D'ENTRÉE DU POCHON. Tout ce qui s'achète passe par ici.
   ⚠️ UNE LIGNE SANS PRIX EST REFUSÉE. Les 10 résines n'ont pas de prix pour
   le 10 g (colonne coupée sur la photo de la carte, et on ne devine pas un
   prix). Un appelant qui demandait ce grammage créait une ligne à
   `unit: null`, comptée ZÉRO dans le total — un article remis gratuitement.
   Filtrer l'affichage ne suffit pas : il y avait deux affichages, et un seul
   filtrait. C'est donc ici que ça se tranche, une fois pour toutes.
   Rend 0 si rien n'a été ajouté, et le dit au client. */
function cartAdd(slug,g,qty){
  const f=byId(slug); if(!f)return 0;
  g=g||3; qty=qty||1;
  const gi=GRAMS.indexOf(g);
  /* ⚠️ 15/11 — `f.p` N'EXISTE PAS SUR UNE OFFRE.
     `cartAdd` était appelé avec un slug d'offre depuis le panneau des coups
     de cœur (bouton « + Pochon ») : `f.p[gi]` levait une TypeError, rien
     n'était ajouté, et le client n'avait AUCUN retour. Une offre s'ajoute
     par `cartAddSimple`, avec son format choisi. Ici on refuse proprement
     au lieu de tomber. */
  const unit=Array.isArray(f.p)?f.p[gi>=0?gi:0]:undefined;
  if(!Number.isFinite(unit)||unit<=0){
    if(typeof toast==="function")
      toast(`${g} g : ce format n'est pas encore en ligne — demande-le en boutique`);
    return 0;
  }
  const ex=cart.find(x=>x.slug===slug&&x.g===g);
  if(ex)ex.q+=qty; else cart.push({slug,nom:f.nom,g,unit,q:qty});
  saveCart();updateCartBadges();if(window.__renderCart)window.__renderCart();
  return qty;
}
function bumpCartBtn(){const b=document.getElementById("cartBtn");if(b)b.animate([{transform:"scale(1)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(.16,1,.3,1)"});if(navigator.vibrate)navigator.vibrate(12);}
/* ⚠️ ON N'ANNONCE PAS UN AJOUT QUI N'A PAS EU LIEU. Avant, ce toast disait
   « Ajouté au pochon … null € ✓ » même quand `cartAdd` avait refusé la ligne :
   la coche verte mentait, et le tiroir s'ouvrait sur un pochon inchangé.
   `cartAdd` rend 0 quand il refuse — on le lit. */
function addToCart(slug,g,qty){
  const f=byId(slug); if(!f)return;
  g=g||3; qty=qty||1;
  if(cartAdd(slug,g,qty)===0) return;        // le refus a déjà été expliqué
  bumpCartBtn();
  const gi=GRAMS.indexOf(g);
  const unit=f.p[gi>=0?gi:0];
  toast(`Ajouté au pochon : ${f.nom} · ${g} g${qty>1?` ×${qty}`:''} · ${euro(unit*qty)} ✓`);
  openCartDrawer();
}

/* ===================== PANIER TIROIR (drawer) ===================== */
function cartSubtotal(){return cart.reduce((s,x)=>s+x.unit*x.q,0);}
function ensureCartDrawer(){
  let ov=document.getElementById("cartDrawer"); if(ov)return ov;
  ov=document.createElement("div"); ov.id="cartDrawer"; ov.className="cd-ov";
  ov.innerHTML=`<aside class="cd-panel" role="dialog" aria-modal="true" aria-label="Ton pochon">
    <div class="cd-head"><div class="cd-head-t"><b>Ton pochon 🌿</b><span class="cd-count" id="cdCount"></span></div><button class="cd-close" aria-label="Fermer">✕</button></div>
    <div class="cd-ship" id="cdShip"></div>
    <div class="cd-items" id="cdItems"></div>
    <div class="cd-foot" id="cdFoot"></div>
  </aside>`;
  document.body.appendChild(ov);
  ov.addEventListener("click",e=>{
    if(e.target===ov||e.target.closest(".cd-close")){closeCartDrawer();return;}
    const inc=e.target.closest("[data-cd-inc]"),dec=e.target.closest("[data-cd-dec]"),del=e.target.closest("[data-cd-del]");
    if(inc)cdQty(+inc.dataset.cdInc,1);
    if(dec)cdQty(+dec.dataset.cdDec,-1);
    if(del)cdDel(+del.dataset.cdDel);
  });
  /* Échap, le piège à focus et aria-modal viennent du traitement commun
     (dialogueOuvert). Ce panneau n'a plus son propre clavier : il y en avait
     deux copies, et c'est comme ça qu'on en oublie une. */
  return ov;
}
/* ⚠️ 15/11 — LE TIROIR SUPPRIMAIT UNE LIGNE QU'ON N'AVAIT PAS TOUCHÉE.
   Ces deux fonctions identifiaient une ligne par `slug + grammage`. Or
   TOUTES les offres ont `g:0` : deux formats de la même offre (Trim 10 g et
   Trim 25 g) étaient donc la même ligne à leurs yeux.
   Reproduit : pochon avec Trim 10 g ET Trim 25 g, clic sur « Retirer » du
   10 g -> LES DEUX disparaissent, 30 € effacés sans rien demander. Le + et
   le − se trompaient de ligne de la même façon.
   La page `panier.html`, elle, travaillait déjà par INDEX et était juste —
   le tiroir est pourtant celui qu'on utilise le plus. Les deux surfaces
   doivent désigner une ligne de la même manière : par son rang. */
function cdQty(i,d){const x=cart[i];if(!x)return;x.q+=d;if(x.q<1)cart.splice(i,1);saveCart();updateCartBadges();renderCartDrawer();if(window.__renderCart)window.__renderCart();}
function cdDel(i){if(!cart[i])return;cart.splice(i,1);saveCart();updateCartBadges();renderCartDrawer();if(window.__renderCart)window.__renderCart();}
function renderCartDrawer(){
  const items=document.getElementById("cdItems"); if(!items)return;
  const ship=document.getElementById("cdShip"),foot=document.getElementById("cdFoot");
  if(!cart.length){items.innerHTML=`<div class="cd-empty"><div class="ava-big">🛒</div><p class="muted">Ton pochon est vide… c'est pas une vie ça. 🌿</p><a href="fleurs.html" class="btn btn-primary">Remplir le pochon →</a></div>`;ship.innerHTML="";foot.innerHTML="";return;}
  const sub=cartSubtotal();
  const nItems=cart.reduce((s,x)=>s+x.q,0),nGr=cartGrammes();
  const cnt=document.getElementById("cdCount"); if(cnt)cnt.textContent=`${nItems} article${nItems>1?'s':''}${nGr?' · '+nGr+' g':''}`;
  // Barre « livraison offerte » retiree : sans livraison, elle promettait un
  // avantage inexistant. A remettre le jour ou l'expedition est en place.
  ship.innerHTML=`<p class="cd-ship-t">🏪 À retirer à <b>Barla</b> ou <b>Borriglione</b></p>`;
  const itemsHtml=cart.map((x,i)=>{const sv=itemSave(x);const q=itemQty(x);const nomComplet=x.nom+(q?" "+q:"");return `<div class="cd-item">
    ${NOIMG.has(x.slug)
      ? `<div class="cd-art">${window.__cloche(x.slug)}</div>`
      : `<img class="${visu(x.slug).trim()}" src="assets/products/${x.slug}.webp${IMGV}" alt="" onerror="this.style.visibility='hidden'">`}
    <div class="cd-it-info"><a class="cd-it-nom" href="produit.html?f=${x.slug}">${x.nom}</a><span class="cd-it-meta">${q?`<b>${q}</b> · `:''}${euro(x.unit)}${sv>=8?` · <em class="cd-sv">−${sv} %</em>`:''}</span>
      <div class="cd-qty"><button class="${x.q===1?'cd-rm':''}" data-cd-dec="${i}" aria-label="${x.q===1?`Retirer ${nomComplet} du pochon`:`Réduire la quantité de ${nomComplet}`}" title="${x.q===1?'Retirer':'Réduire'}">${x.q===1?'🗑':'−'}</button><span aria-live="polite">${x.q}</span><button data-cd-inc="${i}" aria-label="Ajouter un ${nomComplet}">+</button></div></div>
    <div class="cd-it-side"><b>${euro(x.unit*x.q)}</b><small class="cd-it-g">${itemTot(x)}</small><button class="cd-del" data-cd-del="${i}" aria-label="Retirer ${nomComplet} du pochon">Retirer</button></div>
  </div>`;}).join("");
  const picks=(typeof FLEURS!=="undefined"?FLEURS:[]).filter(f=>!cart.some(x=>x.slug===f.slug)).slice(0,2);
  const xsell=picks.length?`<div class="cd-xsell"><div class="cd-xsell-h">Ça va bien avec 👀</div>${picks.map(f=>`<div class="cd-x">${NOIMG.has(f.slug)?`<div class="cd-xa">${window.__cloche(f.slug)}</div>`:`<img class="${visu(f.slug).trim()}" src="assets/products/${f.slug}.webp${IMGV}" alt="" onerror="this.style.visibility='hidden'">`}<div class="cd-x-info"><b>${f.nom}</b><span class="muted">${f.p[1]} € · 3 g</span></div><button class="cd-x-add" data-add="${f.slug}" aria-label="Ajouter ${f.nom} au pochon">+</button></div>`).join("")}</div>`:"";
  items.innerHTML=itemsHtml+xsell;
  foot.innerHTML=`<div class="cd-sub"><span>Sous-total <small class="muted">· ${nItems} art.${nGr?' · '+nGr+' g':''}</small></span><b>${euro(sub)}</b></div>
    <a href="checkout.html" class="btn btn-primary cd-go">Réserver →</a>
    <a href="panier.html" class="cd-link">Voir le panier complet</a>`;
}
/* ===================== LES PANNEAUX, UNE SEULE FOIS =====================
   ⚠️ 15/11 — LE SITE A CINQ PANNEAUX QUI S'OUVRENT PAR-DESSUS LA PAGE :
   pochon, coups de cœur, recherche, aperçu rapide, menu mobile. J'ai écrit
   le même traitement clavier deux fois (pochon, puis coups de cœur), et
   l'audit a trouvé que les TROIS autres ne l'avaient pas du tout : pas
   d'`aria-modal`, pas de piège à focus, focus non rendu en fermant. Au
   clavier, on ouvrait un panneau puis on tabulait dans la page qu'on ne
   voit plus.
   Écrire la même chose cinq fois, c'est garantir qu'on en oubliera une.
   Donc : UNE implémentation, et les cinq panneaux l'appellent.          */
const _dlgOuvertPar = new WeakMap();
function dialogueOuvert(ov, panneauSel, fermer, cibleSel){
  const pan = ov.querySelector(panneauSel);
  if(pan && !pan.hasAttribute("aria-modal")) pan.setAttribute("aria-modal","true");
  _dlgOuvertPar.set(ov, document.activeElement);
  requestAnimationFrame(()=>{
    const c = (cibleSel && ov.querySelector(cibleSel)) || cdFocusables(ov)[0];
    if(c){ try{ c.focus(); }catch(e){} }
  });
  if(ov.__clavierBranche) return;
  ov.__clavierBranche = true;
  document.addEventListener("keydown", e=>{
    if(!ov.classList.contains("open")) return;
    if(e.key === "Escape"){ fermer(); return; }
    if(e.key !== "Tab") return;
    const f = cdFocusables(ov); if(!f.length) return;
    const premier = f[0], dernier = f[f.length-1];
    if(e.shiftKey && document.activeElement === premier){ e.preventDefault(); dernier.focus(); }
    else if(!e.shiftKey && document.activeElement === dernier){ e.preventDefault(); premier.focus(); }
  });
}
/* On rend le focus là où on l'avait pris : sinon il repart en haut de page
   et il faut re-tabuler tout le site pour revenir où l'on était. */
function dialogueFerme(ov){
  if(!ov) return;
  const prec = _dlgOuvertPar.get(ov);
  if(prec && document.contains(prec)){ try{ prec.focus(); }catch(e){} }
  _dlgOuvertPar.delete(ov);
}
/* Les éléments d'un panneau réellement atteignables au clavier. */
function cdFocusables(ov){
  return Array.prototype.slice.call(
    ov.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')
  ).filter(e => e.offsetWidth > 0 || e.offsetHeight > 0);
}
function openCartDrawer(){
  ensureCartDrawer();renderCartDrawer();
  const ov=document.getElementById("cartDrawer");
  requestAnimationFrame(()=>{ov.classList.add("open");document.body.style.overflow="hidden";});
  dialogueOuvert(ov, ".cd-panel", closeCartDrawer, ".cd-close");
}
function closeCartDrawer(){
  const ov=document.getElementById("cartDrawer");
  if(!ov)return;
  ov.classList.remove("open");document.body.style.overflow="";
  dialogueFerme(ov);
}

/* ===================== PAGE : FLEURS ===================== */
function renderFleurs(){
  const grid=document.getElementById("fleursGrid"); if(!grid)return;
  const params=new URLSearchParams(location.search);
  let tier=params.get("tier")||"all", aroma=params.get("aroma")||"all", sort="pop";
  const gtype=params.get("type")==="resine"?"resine":(params.get("type")==="all"?"all":"fleur");
  const bar=document.getElementById("filterBar");
  const catP=params.get("cat");
  /* « promos » est une categorie du catalogue : sans ca, fleurs.html?cat=promos
     tombait sur la grille des fleurs et ne rendait rien. */
  if(catP==="promos"){location.replace("promos.html");return;}  /* 06/12 : la page Promos remplace cette vue */
  if(catP&&["promos"].indexOf(catP)>=0){
    if(bar)bar.hidden=true;
    const h1=document.querySelector("h1");
    if(h1){const sec=h1.closest("section")||document;const eb=sec.querySelector(".eyebrow");if(eb)eb.textContent="Catalogue · "+(CATLBL[catP]||"Boutique");h1.textContent=CATLBL[catP]||"Boutique";const sub=sec.querySelector("p");if(sub)sub.textContent=catP==="promos"
        ? "Les bons plans en continu en boutique. La variété change régulièrement — le prix, lui, ne bouge pas."
        : "Nos indispensables WOOD — prix réels de la boutique.";}
    const items=BOUTIQUE.filter(b=>b.cat===catP);
    const rc=document.getElementById("resCount");if(rc)rc.textContent=`${items.length} produit${items.length>1?"s":""}`;
    grid.innerHTML=items.map((f,i)=>simpleCardHTML(f,i)).join("");
    observeReveal();
    document.title=(CATLBL[catP]||"Boutique")+" — WOOD CBD";
    return;
  }
  const tiers=[["all","Tout"],["boostes","Boostés"],["classique","Classique"]];
  const aromas=[["all","Tous les goûts"],["agrumes","🍊 Agrumes"],["gout du vrai","🌿 Goût du vrai"],["exotic","🥭 Exotic"],["sucre","🍯 Sucré"],["kush","🌰 Kush"],["epice","🌶️ Épicé"]];
  bar.innerHTML=`<div class="filters">${tiers.map(([k,l])=>`<button class="chip filt${tier===k?' on':''}" data-tier="${k}">${l}</button>`).join("")}
    <select id="sortSel" class="sortsel"><option value="pop">Populaire</option><option value="asc">Prix ↑</option><option value="desc">Prix ↓</option></select></div>
    <div class="filters filters-aroma">${aromas.map(([k,l])=>`<button class="chip filt-a${aroma===k?' on':''}" data-aroma="${k}">${l}</button>`).join("")}</div>`;
  /* 14/11 — CHAQUE PORTE DOIT ANNONCER OU ELLE MENE.
     Florent : « Fleurs CBD et boostés ont les mêmes fleurs ».
     Les trois entrees de l'accueil (Fleurs CBD, Resines, Boostes) tombaient
     sur une page qui s'appelait TOUJOURS « Les fleurs, sous cloche. » :
       · Fleurs CBD  -> 13 produits
       · Boostes     ->  6 produits, qui sont LES SIX PREMIERES CARTES de la
                         page Fleurs, dans le meme ordre
       · Resines     -> 10 produits, sous un titre qui dit « Les fleurs »
     Sur un telephone on voit 2 a 4 cartes : le premier ecran de « Boostes »
     etait donc identique a celui de « Fleurs CBD ». Rien, sauf une petite
     pastille de filtre, ne disait qu'on avait change de page.
     Le filtrage, lui, etait correct — mesure : 13 / 6 / 10. C'etait un
     probleme d'ENONCE, pas de donnees. */
  /* ======================================================================
     RESTAURER « SOUS CLOCHE » — LE JOUR OU IL Y AURA DES PHOTOS
     ----------------------------------------------------------------------
     Florent, 14/11 : « On garde l'idee du sous cloche mais vu qu'on a pas
     de photo pour l'instant on met rien. »

     CE N'EST PAS UN ABANDON. La cloche reste la mise en scene de WOOD —
     Ana l'a demandee elle-meme (« sous cloche en verre »). Elle est juste
     retiree des MOTS tant qu'aucune photo ne la montre : une promesse
     visuelle sans visuel est une promesse en l'air. Meme raison que le
     retrait de la section « La cloche ouvre le bal », le meme jour.

     CONDITION DE RETOUR : qu'une photo sous cloche s'affiche reellement,
     c'est-a-dire qu'un slug sorte de NOIMG. Pas avant.

     LES 13 ENDROITS A REMETTRE, dans l'ordre :
       1. app.js  enTete()        -> italique = "sous cloche."   (ICI)
       2. fleurs.html  <h1>       -> le MEME titre, en dur
          ⚠️ LE TITRE EXISTE AUX DEUX ENDROITS. N'en corriger qu'un donne
             un site qui semble repare jusqu'a ce que le JS reprenne la main.
       3. index.html  .hero-sub   -> « presentees comme il faut — sous cloche »
       4. app.js  descHTML()      -> « presentee sous cloche, avec notre
                                       exigence habituelle »
       5. app.js  apercu rapide   -> « choisie avec soin, presentee sous cloche »
       6-7. app.js  alt des <img> produit (carteHTML et fiche) ->
            « Fleur CBD <nom> sous cloche »
       8-13. meta description + og:description de index.html, fleurs.html
             et produit.html (2 balises chacune)

     Tout est dans l'historique git : commit 0f62fda, « Retrait de
     "sous cloche" et de la gamme morte Soft ». `git show 0f62fda` donne les
     formulations exactes d'avant.
     ====================================================================== */
  function enTete(){
    const h1=document.querySelector("h1"); if(!h1) return;
    const sec=h1.closest("section")||document;
    const eb=sec.querySelector(".eyebrow"), sub=sec.querySelector("p");
    const resine=gtype==="resine";
    /* 06/12 : « Les dix résines » s'affichait au-dessus de 11 résines (Superdry,
       Golden High… ajoutées depuis). Le nombre est compté, plus écrit en dur. */
    const NB=["zéro","une","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf","vingt"];
    const nbMot=n=>NB[n]||String(n);
    const nRes=FLEURS.filter(f=>f.slug!=="fleur-mystere"&&f.type==="resine").length;
    const nFl=FLEURS.filter(f=>f.slug!=="fleur-mystere"&&f.type!=="resine").length;
    let oeil, titre, italique, texte;
    if(resine){
      /* ⚠️ Premiere version : « Les resines, PRESSEES A LA MAIN » et « hash
         et pollens ». Retire avant mise en ligne : je n'en sais rien. On ne
         decrit pas un procede de fabrication qu'Ana n'a pas decrit. Seul
         reste ce qui est verifiable : le nombre, et que ce sont ses prix. */
      oeil="Catalogue · résines"; titre="Les "; italique="résines.";
      texte=`Les ${nbMot(nRes)} résines de la carte — prix réels de la boutique. 🏪 À retirer dans nos deux boutiques à Nice.`;
    } else if(tier==="boostes"){
      oeil="Catalogue · gamme Boostés"; titre="Les "; italique="Boostés.";
      /* 14/11 — « des fleurs enrichies en molécules (CBD+, CBD+CBE) » retiré :
         c'était une annonce de composition, non étayée par un COA en ligne.
         « Boostés » est le nom de gamme d'Ana ; ce qui reste est vérifiable. */
      texte="La gamme forte de la boutique. Pour qui sait déjà ce qu'il cherche. 🏪 À retirer dans nos deux boutiques à Nice.";
    } else if(tier==="classique"){
      oeil="Catalogue · gamme Classique"; titre="La gamme "; italique="Classique.";
      texte="Les fleurs de tous les jours, sans partir sur du fort. 🏪 À retirer dans nos deux boutiques à Nice.";
    } else if(gtype==="all"){
      oeil="Catalogue · tout"; titre="Fleurs & "; italique="résines.";
      texte=`Toute la carte de la boutique : ${nbMot(nFl)} fleurs et ${nbMot(nRes)} résines. 🏪 À retirer dans nos deux boutiques à Nice.`;
    } else {
      oeil="Catalogue · fleurs"; titre="Les fleurs, "; italique="de la boutique.";
      /* 14/11 — « molécules, » retiré du sous-titre : la page n'en affiche
         plus aucune. Promettre dans l'accroche ce que la page ne montre pas
         est le défaut qu'on vient de corriger deux fois (cloche, photos). */
      texte="Nos variétés sélectionnées par WOOD, de la gamme Classique aux Boostés — intensités et prix réels de la boutique. 🏪 À retirer dans nos deux boutiques à Nice.";
    }
    if(eb) eb.textContent=oeil;
    h1.innerHTML=`${titre}<span class="serif" style="font-style:italic;color:var(--lime)">${italique}</span>`;
    if(sub) sub.textContent=texte;
    document.title=(resine?"Résines CBD"
      :(tier==="boostes"?"Fleurs CBD Boostés"
      :(tier==="classique"?"Fleurs CBD Classique"
      :(gtype==="all"?"Fleurs & résines CBD":"Fleurs CBD"))))+" — WOOD · Nice";
  }
  function draw(){
    enTete();
    let list=FLEURS.filter(f=>{
      const isR=f.type==="resine";
      if(gtype==="fleur"&&isR)return false;
      if(gtype==="resine"&&!isR)return false;
      if(tier!=="all"&&f.tier!==tier)return false;
      if(aroma!=="all"){const m=MOLEC[f.slug];if(!(m&&m.ar&&m.ar.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").includes(aroma)))return false;}
      return true;
    });
    if(sort==="asc")list=[...list].sort((a,b)=>a.p[0]-b.p[0]);
    if(sort==="desc")list=[...list].sort((a,b)=>b.p[0]-a.p[0]);
    const simples=(aroma==="all"&&tier==="all"&&gtype!=="all")?BOUTIQUE.filter(b=>b.cat===(gtype==="resine"?"resines":"fleurs")):[];
    const nTot=list.length+simples.length;
    document.getElementById("resCount").textContent=`${nTot} variété${nTot>1?"s":""}`;
    grid.innerHTML=nTot?(list.map((f,i)=>cardHTML(f,i)).join("")+simples.map((f,j)=>simpleCardHTML(f,list.length+j)).join("")):`<p class="muted" style="grid-column:1/-1;padding:2rem 0">Aucune variété pour ce goût. <button class="linklike" id="resetFilt">Tout afficher →</button></p>`;
    const rs=document.getElementById("resetFilt");if(rs)rs.addEventListener("click",()=>{tier="all";aroma="all";bar.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));bar.querySelector('[data-tier="all"]').classList.add("on");bar.querySelector('[data-aroma="all"]').classList.add("on");draw();});
    observeReveal();
  }
  bar.addEventListener("click",e=>{
    const t=e.target.closest("[data-tier]"),a=e.target.closest("[data-aroma]");
    if(t){tier=t.dataset.tier;bar.querySelectorAll(".filt").forEach(x=>x.classList.toggle("on",x.dataset.tier===tier));draw();}
    if(a){aroma=a.dataset.aroma;bar.querySelectorAll(".filt-a").forEach(x=>x.classList.toggle("on",x.dataset.aroma===aroma));draw();}
  });
  bar.addEventListener("change",e=>{if(e.target.id==="sortSel"){sort=e.target.value;draw();}});
  draw();
}

/* ===================== PAGE : PRODUIT ===================== */
/* Le bloc « Avis clients » des fiches produit a été retiré : les six
   témoignages (« Karim B. », « Léa M. »…) étaient écrits dans ce fichier,
   avec un badge « ✓ Achat vérifié » et une note sur 5 inventée — l'un d'eux
   vantait même une livraison qui n'existe pas. Aucun n'était un vrai client.
   Les vrais avis, eux, sont sur les fiches Google des deux boutiques et
   l'accueil y renvoie. */
/* ===================== RÉFÉRENCEMENT DES FICHES (25/11/2026, §50 T1) =====
   Avant : les 28 fiches déclaraient la MÊME adresse canonique (produit.html),
   le même titre et la même image de partage → pour Google, une seule page
   produit. Désormais chaque fiche a les siens, et des données structurées
   Product/Offer : prix RÉELS du catalogue, retrait en boutique (InStoreOnly).
   JAMAIS de note ni d'avis par produit (wood_avis_google_reels), jamais de
   % de CBD (wood_aucune_molecule_affichee), image seulement si la fiche
   montre une VRAIE photo.
   ⚠️ SITE_URL : à remplacer par le domaine quand woodcbdshop.com sera réparé
   (§50 0.1) — c'est la seule ligne à changer (le sitemap.xml aussi). */
const SITE_URL="https://rapt0r06300.github.io/CBD-WOOD/cbd-claude/";
function prixDe(f){
  const ok=x=>typeof x==="number"&&x>0;
  if(Array.isArray(f.p)) return f.p.concat(f.g25?[f.g25]:[]).filter(ok);
  if(Array.isArray(f.opts)) return f.opts.map(o=>o[1]).filter(ok);
  if(ok(f.prix)) return [f.prix];
  return [];
}
function photoDe(f){
  if(f.kind==="simple"||f.promo) return f.img?("assets/products/"+f.img):null;
  return NOIMG.has(f.slug)?null:("assets/products/"+f.slug+".webp");
}
function seoFiche(f){ try{
  const H=document.head, url=SITE_URL+"produit.html?f="+encodeURIComponent(f.slug);
  const nature=f.type==="resine"?"Résine CBD":(f.kind==="simple"||f.promo)?"":"Fleur CBD";
  const titre=f.nom+(nature?" — "+nature:"")+" · WOOD CBD Nice";
  const desc=(f.nom+" — "+(f.desc||"")+". "+(nature?nature+" ":"")+"à retirer dans nos 2 boutiques WOOD à Nice.").replace(/\s+/g," ").trim();
  const photo=photoDe(f), image=photo?SITE_URL+photo:SITE_URL+"assets/scenes/hero.jpg";
  const meta=(attr,cle,val)=>{let m=H.querySelector('meta['+attr+'="'+cle+'"]');if(!m){m=document.createElement("meta");m.setAttribute(attr,cle);H.appendChild(m);}m.setAttribute("content",val);};
  document.title=titre;
  meta("name","description",desc);
  meta("property","og:type","product");
  meta("property","og:title",titre);
  meta("property","og:description",desc);
  meta("property","og:url",url);
  meta("property","og:image",image);
  let c=H.querySelector('link[rel="canonical"]');
  if(!c){c=document.createElement("link");c.rel="canonical";H.appendChild(c);}
  c.href=url;
  const prix=prixDe(f);
  const ld={"@context":"https://schema.org","@type":"Product",name:f.nom,description:desc,url:url,
    brand:{"@type":"Brand",name:"WOOD"},category:nature||"CBD"};
  if(photo) ld.image=[image];
  if(prix.length) ld.offers={"@type":"AggregateOffer",priceCurrency:"EUR",
    lowPrice:Math.min.apply(null,prix),highPrice:Math.max.apply(null,prix),offerCount:prix.length,
    availability:"https://schema.org/InStoreOnly",url:url,
    seller:{"@id":SITE_URL+"#organization"}};
  let s=document.getElementById("ldFiche");
  if(!s){s=document.createElement("script");s.type="application/ld+json";s.id="ldFiche";H.appendChild(s);}
  s.textContent=JSON.stringify(ld);
}catch(e){} }

function renderProduct(){
  const root=document.getElementById("product"); if(!root)return;
  const ALIAS={"orange-bud":"small-bud","plutonium":"small-bud"};  /* 29/11 : fiches retirées (Florent) -> la Small Bud du moment */
  let slug=new URLSearchParams(location.search).get("f")||"nimbus-3000"; if(ALIAS[slug]) slug=ALIAS[slug];
  if(slug==="rainbow"){location.replace("fleurs.html");return;}  /* 29/11 : fiche Rainbow supprimée (Florent) -> catalogue des fleurs */
  const f=byId(slug)||FLEURS[0], t=TIER[f.tier];
  seoFiche(f);
  if(f.kind==='simple'){renderSimpleProduct(f);return;}
  let gi=1; // 3g par défaut
  const priceEl=()=>document.getElementById("pPrice"), pgEl=()=>document.getElementById("pPerG");
  root.innerHTML=`
    <a class="breadcrumb" href="fleurs.html">← Toutes les fleurs</a>
    <div class="product">
      <div class="product-media">
        <div class="halo" style="background:radial-gradient(circle,${f.c[0]}55,transparent 70%)"></div>
        ${NOIMG.has(f.slug)
          ? `<div class="cloche big">${window.__cloche(f.slug)}</div>`
          : `<img class="${visu(f.slug).trim()}" src="assets/products/${f.slug}.webp${IMGV}" fetchpriority="high" alt="${f.type==='resine'?'Résine':'Fleur'} CBD ${f.nom}" onerror="this.outerHTML='<div class=&quot;cloche big&quot;>'+window.__cloche('${f.slug}')+'</div>'">`}
      </div>
      <div class="product-info">
        <span class="badge ${t.cls}">${t.label}</span>
        <h1>${f.nom}</h1>
        <p class="p-desc">${f.desc} · ${f.type==='resine'?'Résine CBD':'Fleur CBD'}</p>
        ${pMolHTML(f.slug)}
        ${buyBlock(f)}
        <div class="p-reassure"><span>🏪 Retrait dans nos 2 boutiques à Nice</span><span>📞 Conseil par téléphone</span><span>🔞 Réservé aux +18 ans</span></div>${pMentions(f)}
        <div class="accordions">
          <details open><summary>Description</summary>${descHTML(f)}</details>
          <details><summary>Infos produit</summary><p>THC &lt; 0,3 %, conforme à la réglementation française. Pour le taux de CBD exact et l'origine du lot, demande-nous au téléphone : l'équipe a la fiche du lot en boutique.</p></details>
          <details><summary>Certificat d'analyse (COA)</summary><p>Le certificat d'analyse du lot est <b>consultable en boutique</b> : demande-le à l'équipe, elle a la fiche sous la main. (Preuve de conformité &lt; 0,3 % THC.)</p></details>
        </div>
      </div>
    </div>
    <section class="section"><div class="rail-head"><h2 class="serif">Dans le même esprit</h2></div><div class="rail" id="relRail"></div></section>
    <div class="p-sticky" id="pSticky"><div class="ps-in"><div class="ps-info"><b>${f.nom}</b><span id="pStickyPrice">Choisis un grammage</span></div><button class="btn btn-primary" id="pStickyAdd" disabled>+ Ajouter au pochon</button></div></div>`;
  // Picker + sticky
  document.querySelectorAll("#product .card-pick").forEach(updatePick);
  const sticky=document.getElementById("pStickyAdd");
  if(sticky)sticky.addEventListener("click",()=>{const pick=document.querySelector("#product .card-pick");const s=pick&&pickState(pick);if(!s)return;cartAdd(s.f.slug,s.g,s.q);bumpCartBtn();toast(`Ajouté : ${s.q} × ${s.g} g de ${s.f.nom} ✓`);openCartDrawer();pick.querySelector(".cp-n").textContent="1";updatePick(pick);});
  // related
  const rel=FLEURS.filter(x=>x.tier===f.tier&&x.slug!==f.slug).slice(0,4);
  const relRail=document.getElementById("relRail"); relRail.innerHTML=(rel.length?rel:FLEURS.slice(0,4)).map((x,i)=>cardHTML(x,i)).join("");
  /* Donnees structurees Product, construites depuis le catalogue pour que
     le prix balise ne puisse pas diverger du prix affiche.
     Volontairement SANS aggregateRating (aucun avis par produit : en
     inventer exposerait a une penalite) ni image (aucune photo affichee). */
  try{
    const ancien=document.getElementById("ldProduct"); if(ancien) ancien.remove();
    const racine=location.href.replace(/[^/]*$/,"");
    const offres=GRAMS.map((g,i)=>f.p[i]==null?null:({
      "@type":"Offer","name":g+" g","price":f.p[i].toFixed(2),"priceCurrency":"EUR",
      "eligibleQuantity":{"@type":"QuantitativeValue","value":g,"unitCode":"GRM"},
      "availability":"https://schema.org/InStoreOnly",
      "availableAtOrFrom":[{"@id":racine+"#barla"},{"@id":racine+"#borriglione"}]
    })).filter(Boolean);
    /* Le 25 g n'est plus ajoute a part : il est dans GRAMS, donc la boucle
       ci-dessus le produit comme les autres. Le laisser ici le compterait
       DEUX FOIS dans la balise — et c'etait justement cette offre « hors
       boucle » qui existait pour Google sans exister pour le client. */
    const ld=document.createElement("script");
    ld.type="application/ld+json"; ld.id="ldProduct";
    ld.textContent=JSON.stringify({"@context":"https://schema.org",
      "@type":"Product","name":f.nom,
      "category":f.type==="resine"?"R\u00e9sine CBD":"Fleur CBD",
      "brand":{"@type":"Brand","name":"WOOD CBD Shop"},
      "additionalProperty":[{"@type":"PropertyValue","name":"THC","value":"< 0,3 %"}]
        .concat(f.int?[{"@type":"PropertyValue","name":"Intensit\u00e9","value":f.int}]:[]),
      "offers":offres});
    document.head.appendChild(ld);
  }catch(e){ console.warn("[WOOD] Product JSON-LD non genere :", e); }
  document.title=`${f.nom} — WOOD CBD`;
}

/* ===================== PAGE : PANIER ===================== */
/* Codes promo (démo) — MÊMES codes au panier ET au checkout (les vrais vouchers d'Ana se brancheront ici) */
/* Codes de réduction : AUCUN. Le site accordait −10 %, −15 % et une
   « livraison offerte » (sans livraison) sur des codes que la boutique
   n'avait jamais validés — et un visiteur qui en avait appliqué un gardait
   la remise en mémoire à chaque retour. Seules les cartes cadeaux, qui
   existent vraiment en base, restent acceptées. Ana ajoutera ses codes ici
   le jour où elle en lancera un.                                          */
const PROMO_CODES={};
function getPromo(){try{return JSON.parse(localStorage.getItem("wood_promo")||"null");}catch(e){return null;}}
function setPromo(code){try{code?localStorage.setItem("wood_promo",JSON.stringify({code})):localStorage.removeItem("wood_promo");}catch(e){}}
/* ===================== CARTES CADEAUX =====================
   ⚠️ LE SOLDE D'UNE CARTE NE VIT QUE SUR LE SERVEUR.

   Ce qui était écrit ici faisait vivre l'argent dans le navigateur :
     · `issueGift(montant)`   créait une carte ET son solde dans localStorage ;
     · `redeemGift(code,m)`   le débitait ;
     · `giftCard(code)`       le relisait comme une source de vérité.
   Trois fonctions qui frappent de la monnaie dans un endroit que le visiteur
   modifie en deux clics dans les outils de développement. Aucune n'était
   appelée — mais les garder, c'est laisser le piège armé pour le prochain
   site d'appel, et ce chantier a déjà montré six fois qu'une bonne pratique
   existante n'empêche pas un appelant de passer à côté.

   L'argent vit dans `wood-api/lib/giftcard.php`, en un seul endroit :
     · `giftcard_issue()`   — après un paiement vérifié, jamais avant ;
     · `giftcard_redeem()`  — atomique et idempotent : rejouer la même
       référence ne débite pas deux fois ;
   et la route `carte-cadeau` n'expose QUE la consultation et le débit.
   Personne ne peut faire naître une carte depuis le navigateur.

   SUPABASE EST DÉBRANCHÉ. Le solde était lu sur l'ancien projet Supabase
   (identifiant retiré d'ici le 14/11 : ce dépôt est PUBLIC, et un identifiant
   de projet désigne une base — même gelée, il n'a rien à y faire ; il est
   dans la mémoire de travail et dans le tableau de bord Supabase, pas ici)
   via la fonction `check_gift_card`, avec sa clé publique en clair dans ce
   fichier. La base de WOOD est
   MariaDB + PHP pour Hostinger ; Supabase ne tournait plus que là.
   Vérifié avant de couper : la table ne contenait que trois cartes de test
   du 12/11 (50 € et 77 € déjà vidées, 25 € dont 15 € restants) — aucun
   solde client n'est orphelin.
   ========================================================= */

/* Les vrais numéros des deux boutiques, pour le cas « on ne peut pas
   vérifier ». Les mêmes que sur la page de réservation. */
const GC_TEL = "04 22 16 35 70 (Barla) ou 04 23 13 03 05 (Borriglione)";

/* Consulte une carte auprès de l'API PHP. Rend TOUJOURS un état nommé —
   et surtout jamais « introuvable » quand c'est NOUS qui n'avons pas pu
   demander : dire à quelqu'un qui tient une vraie carte qu'elle n'existe
   pas est le pire des trois cas.

     {etat:"ok", soldeCents, solde, utilisable, demo}
     {etat:"inconnue"}       le serveur a répondu : ce code n'existe pas
     {etat:"trop-dessais"}   12 essais/minute/IP atteints
     {etat:"indisponible"}   API non branchée, muette, ou réponse illisible */
async function lookupGift(code){
  if(typeof WoodAPI==="undefined" || !WoodAPI.actif()) return {etat:"indisponible"};
  let r=null;
  try{ r=await WoodAPI.verifierCarte(code); }
  catch(e){
    const s=e&&e.statut;
    return {etat: s===404 ? "inconnue" : (s===429 ? "trop-dessais" : "indisponible")};
  }
  /* Le serveur compte en CENTIMES — jamais en euros flottants. */
  const cents=Number(r&&r.solde_cents);
  if(!Number.isFinite(cents)) return {etat:"indisponible"};
  return {etat:"ok", soldeCents:cents,
          solde:(r.solde||euro(cents/100)),
          utilisable:r.utilisable===true, demo:r.demo===true};
}

/* AUCUNE réduction ne peut s'appliquer au panier aujourd'hui, et ce n'est
   pas un oubli : il n'y a pas de paiement en ligne, et une carte cadeau se
   présente au comptoir, où la vendeuse la débite en base.

   ⚠️ CE QUE ÇA CORRIGE. Les codes promo avaient été vidés (`PROMO_CODES={}`)
   et le champ retiré du panier — mais la branche « carte cadeau » lisait
   encore un solde dans localStorage et accordait la remise. Résultat : un
   visiteur qui avait appliqué une carte à l'époque où le champ existait
   voyait toujours sa ligne de remise, sortie d'une valeur qu'il contrôle,
   SANS aucun moyen de l'enlever — le bouton « retirer » avait disparu avec
   le champ. Et le checkout, lui, n'a jamais tenu compte des remises : le
   même pochon affichait donc deux totaux différents, et le plus bas était
   celui que le client allait dicter au téléphone.

   On rend null, et on nettoie la mémoire laissée par cette époque.        */
function promoInfo(){
  try{ setPromo(null); localStorage.removeItem("wood_giftcards"); }catch(e){}
  return null;
}
function renderCart(){
  const root=document.getElementById("cart"); if(!root)return;
  window.__renderCart=renderCart;
  if(!cart.length){root.innerHTML=`<div class="cart-empty"><div class="ava-big">🌿</div><h1 class="serif">Ton pochon est vide…</h1><p class="muted">On répare ça ?</p><a href="fleurs.html" class="btn btn-primary">Découvrir les fleurs →</a></div>`;return;}
  const sub=cart.reduce((s,x)=>s+x.unit*x.q,0);
  const nItems=cart.reduce((s,x)=>s+x.q,0), nGr=cartGrammes();
  /* UN SEUL TOTAL. Le panier affichait `sub − remise`, le checkout affichait
     `sub` : deux chiffres pour le même pochon. `promoInfo()` rend désormais
     toujours null (voir son commentaire), donc les deux pages s'accordent. */
  promoInfo();                 /* appelé pour son nettoyage, pas sa valeur */
  const total=sub;
  /* ⚠️ 15/11 — SUR TÉLÉPHONE, LE TOTAL ÉTAIT À 1 460 px DU HAUT.
     Mesuré à 390 px : une ligne de pochon fait 162 px, six lignes 934 px, et
     le bouton « Réserver » arrivait après. Il fallait deux à trois écrans de
     défilement pour savoir combien on doit et pour pouvoir agir — sur la page
     dont c'est le seul rôle. D'où la barre collante ajoutée en fin de rendu.
     Elle réutilise la classe .p-sticky de la fiche produit, pas une nouvelle :
     même gabarit, même position au-dessus de la barre de navigation, et les
     règles de couleur du thème clair déjà écrites pour elle s'appliquent
     d'office. Une surface de moins à entretenir.
     ⚠️⚠️ ET SURTOUT : ce commentaire est ICI, en commentaire JS, et PAS dans
     le gabarit HTML plus bas. Première version, je l'avais écrit en
     <!-- ... --> À L'INTÉRIEUR du littéral de gabarit, avec des accents
     graves autour du nom de classe. Un accent grave FERME le littéral : la
     page entière est tombée en « ReferenceError: sticky is not defined », le
     pochon s'affichait vide et le compteur à 0. `node --check` ne l'a pas vu
     (c'était du JS valide), aucune suite ne l'a vu (renderCart a besoin d'un
     DOM) — seul le navigateur l'a vu. */
  root.innerHTML=`<h1 class="serif">Ton pochon <span class="cart-count-h">${nItems} article${nItems>1?'s':''}${nGr?' · '+nGr+' g':''}</span></h1>
    <div class="cart-grid">
      <div class="cart-items">${cart.map((x,i)=>`<div class="cart-item"><div class="ci-media">${NOIMG.has(x.slug)?`<div class="ci-art">${window.__cloche(x.slug)}</div>`:`<img class="${visu(x.slug).trim()}" src="assets/products/${x.slug}.webp${IMGV}" alt="" onerror="this.outerHTML='<div>'+window.__cloche('${x.slug}')+'</div>'">`}</div>
        <div class="ci-info"><a class="ci-name" href="produit.html?f=${x.slug}">${x.nom}</a><div class="muted ci-meta">${itemQty(x)?`<b>${itemQty(x)}</b> · `:''}${euro(x.unit)}${(()=>{const sv=itemSave(x);return sv>=8?` · <span class="ci-sv">−${sv} %</span>`:'';})()}${(ligneGrammes(x)&&x.q>1)?` · total <b>${ligneGrammes(x)*x.q} g</b>`:''}</div></div>
        <div class="ci-qty"><button class="${x.q===1?'cd-rm':''}" data-dec="${i}" aria-label="${x.q===1?`Retirer ${x.nom} ${itemQty(x)} du pochon`:`Réduire la quantité de ${x.nom} ${itemQty(x)}`}" title="${x.q===1?'Retirer':'Réduire'}">${x.q===1?'🗑':'−'}</button><span aria-live="polite">${x.q}</span><button data-inc="${i}" aria-label="Ajouter un ${x.nom} ${itemQty(x)}">+</button></div>
        <div class="ci-line">${euro(x.unit*x.q)}</div><button class="ci-del" data-del="${i}" aria-label="Retirer ${x.nom} ${itemQty(x)} du pochon">Retirer</button></div>`).join("")}</div>
      <aside class="cart-sum">
        <h3 class="serif">Résumé</h3>
        ${'' /* Barre « livraison offerte » retiree : il n'y a pas encore de livraison. */}
        ${'' /* Champ code retiré : sans paiement en ligne, une remise affichée ne voudrait rien dire. */}
        <div class="sum-row"><span>Sous-total</span><strong>${euro(sub)}</strong></div>
        ${'' /* Ligne de remise retirée : elle sortait d'un solde stocké dans le navigateur du visiteur, et le checkout ne la connaissait pas. */}
        <div class="sum-row muted"><span>Retrait en boutique</span><span>Gratuit</span></div>
        <div class="sum-row total"><span>Total</span><strong>${euro(total)}</strong></div>
        <a class="btn btn-primary" href="checkout.html" style="width:100%;justify-content:center;margin-top:1rem">Réserver ma sélection →</a>
        <p class="muted" style="font-size:.78rem;text-align:center;margin-top:.8rem">Le paiement en ligne arrive bientôt. En attendant, on réserve par téléphone — c'est immédiat.</p>
      </aside></div>
    <div class="p-sticky"><div class="ps-in">
      <div class="ps-info"><b>${nItems} article${nItems>1?'s':''}${nGr?' · '+nGr+' g':''}</b><span>${euro(total)}</span></div>
      <a class="btn btn-primary" href="checkout.html">Réserver →</a>
    </div></div>`;
}

/* ===================== PAGE : BIENTÔT (gammes à venir) ===================== */
function renderBientot(){
  const root=document.getElementById("bientot"); if(!root)return;
  const cat=new URLSearchParams(location.search).get("cat")||"resines";
  /* ⚠️ 14/11 — les deux entrees de ce tableau etaient devenues fausses :
     - « Les resines … bientot en ligne » : les 10 resines de la carte SONT
       en ligne depuis le 13/11. La page promettait pour demain ce qui etait
       deja la.
     - « Accessoires : grinders, feuilles, briquets » : une gamme que le site
       ne vend pas et qui ne reviendra pas (la carte + les offres, rien
       d'autre). Annoncer un assortiment qu'on n'a pas, c'est le meme defaut
       que les anciennes mentions de livraison.
     Il ne reste que le texte generique, qui lui est vrai en toute
     circonstance. */
  const T=["Bientôt chez WOOD","Cette gamme arrive très vite."];
  root.innerHTML=`<a class="breadcrumb" href="index.html">← Accueil</a>
    <div class="product">
      <div class="product-media"><div class="halo" style="background:radial-gradient(circle,#6fd39a55,transparent 70%)"></div>${CAT_IMG[cat]?`<img src="${CAT_IMG[cat]}${IMGV}" alt="${T[0]}" width="1254" height="1254" onerror="this.style.display='none'">`:""}</div>
      <div class="product-info"><span class="eyebrow">Bientôt chez WOOD</span><h1>${T[0]}</h1>
        <p class="p-desc">${T[1]}</p>
        <div class="hero-cta" style="margin-top:1rem"><a href="fleurs.html" class="btn btn-primary">Voir les fleurs →</a><a href="index.html#boutiques" class="btn btn-ghost">Venir en boutique</a></div>
        <p class="muted" style="margin-top:1.4rem">Cette gamme existe en boutique ; sa mise en ligne arrive.</p>
      </div>
    </div>`;
  document.title=T[0]+" — WOOD";
}

/* ===================== PAGE : CHECKOUT (démo) ===================== */
/* ===================== PAGE : MON COMPTE =====================
   L'espace client s'appuie entièrement sur l'API (api.js). Tant qu'elle n'est
   pas branchée, on n'affiche PAS de formulaire de connexion : un formulaire
   qui ne mène nulle part est aussi trompeur qu'une fausse commande.
   On peut néanmoins prévisualiser le rendu avec  compte.html?apercu=1
   ============================================================= */
function renderCompte(){
  const root = document.getElementById("compte"); if(!root) return;
  const apercu = new URLSearchParams(location.search).has("apercu");
  const actif  = (typeof WoodAPI !== "undefined") && WoodAPI.actif();

  if(!actif && !apercu){ return compteBientot(root); }
  compteConnexion(root, apercu);
}

/** Tant que le service n'est pas ouvert : on est honnête, et on reste utile. */
function compteBientot(root){
  root.innerHTML = `
    <div class="compte-wrap">
      <span class="eyebrow">Espace client</span>
      <h1 class="serif">Ton compte WOOD, <span class="serif" style="font-style:italic;color:var(--lime)">bientôt.</span></h1>
      <p class="muted" style="max-width:48ch">
        On y prépare ton <b>portefeuille</b> (pour tes cartes cadeaux), l'historique de
        tes commandes et tes adresses de livraison. Encore un peu de patience.
      </p>

      <div class="compte-teaser">
        <div class="ct-item"><span>👛</span><b>Portefeuille</b><em>Tes cartes cadeaux créditées, dépensables quand tu veux</em></div>
        <div class="ct-item"><span>📦</span><b>Tes commandes</b><em>Historique et suivi, sans rien redemander</em></div>
        <div class="ct-item"><span>📍</span><b>Tes adresses</b><em>Enregistrées une fois, réutilisées ensuite</em></div>
      </div>

      <div class="resa-note" style="margin-top:1.6rem">
        <b>En attendant, on reste joignables.</b>
        Pour commander ou poser une question, appelle la boutique — on répond tout de suite.
      </div>
      <div class="resa-actions">
        <a class="btn btn-primary" href="tel:+33422163570">📞 Barla · 04 22 16 35 70</a>
        <a class="btn btn-primary" href="tel:+33423130305">📞 Borriglione · 04 23 13 03 05</a>
      </div>
      <p class="muted" style="font-size:.84rem">
        Tu as déjà un <b>code cadeau</b> ? Garde-le précieusement : il sera créditable
        sur ton portefeuille dès l'ouverture, et il n'expire pas.
      </p>
    </div>`;
  document.title = "Mon compte — WOOD CBD";
}

/** Écran de connexion / inscription. */
function compteConnexion(root, apercu){
  const avis = apercu
    ? `<div class="resa-note" style="margin-bottom:1.4rem"><b>Aperçu</b>
         Cet écran est une prévisualisation : les formulaires ne sont pas encore reliés.</div>`
    : "";

  root.innerHTML = `
    <div class="compte-wrap">
      ${avis}
      <span class="eyebrow">Espace client</span>
      <h1 class="serif">Mon compte</h1>

      <div class="compte-card">
        <div class="compte-onglets">
          <button class="co-tab actif" data-onglet="connexion">Se connecter</button>
          <button class="co-tab" data-onglet="inscription">Créer un compte</button>
        </div>

        <div id="coRapide">
          <button class="btn-oauth" data-oauth="google">
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45 24c0-1.6-.1-2.7-.4-3.9H24v7.1h12c-.2 1.9-1.5 4.7-4.4 6.6l6.8 5.3C42.4 35.4 45 30.2 45 24z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.8-5.3c-1.9 1.3-4.4 2.2-7.7 2.2-5.9 0-10.9-3.9-12.7-9.2l-7 5.4C7.9 41 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.3 28.4c-.5-1.4-.7-2.9-.7-4.4s.3-3 .7-4.4l-7-5.4C2.8 17 2 20.4 2 24s.8 7 2.3 9.8l7-5.4z"/><path fill="#EA4335" d="M24 10.5c4.2 0 7 1.8 8.6 3.3l6-5.9C34.9 4.5 29.9 2 24 2 15.4 2 7.9 7 4.3 14.2l7 5.4C13.1 14.4 18.1 10.5 24 10.5z"/></svg>
            Continuer avec Google
          </button>
          <div class="co-ou"><span>ou</span></div>
        </div>

        <form class="compte-form" id="coForm" autocomplete="on">
          <div class="field" id="champNom" hidden>
            <label for="coNom">Prénom</label>
            <input id="coNom" name="nom" autocomplete="given-name">
          </div>
          <div class="field">
            <label for="coEmail">E-mail</label>
            <input id="coEmail" name="email" type="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label for="coMdp">Mot de passe</label>
            <input id="coMdp" name="mot_de_passe" type="password" autocomplete="current-password" required minlength="8">
            <small class="muted" id="aideMdp" hidden>8 caractères minimum.</small>
          </div>
          <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">Se connecter</button>
          <p class="co-msg" id="coMsg" hidden></p>
          <button type="button" class="co-lien" id="coOubli">Mot de passe oublié ?</button>
        </form>
      </div>

      <p class="muted" style="font-size:.82rem;text-align:center;max-width:42ch;margin:1.2rem auto 0">
        🔞 Réservé aux personnes majeures. Tes données servent uniquement à traiter
        tes commandes — jamais revendues.
      </p>
    </div>`;

  let mode = "connexion";
  const q = sel => root.querySelector(sel);

  root.querySelectorAll(".co-tab").forEach(b => b.addEventListener("click", () => {
    mode = b.dataset.onglet;
    root.querySelectorAll(".co-tab").forEach(x => x.classList.toggle("actif", x === b));
    const inscription = mode === "inscription";
    q("#champNom").hidden  = !inscription;
    q("#aideMdp").hidden   = !inscription;
    q("#coOubli").hidden   =  inscription;
    q("#coMdp").setAttribute("autocomplete", inscription ? "new-password" : "current-password");
    q("#coForm button[type=submit]").textContent = inscription ? "Créer mon compte" : "Se connecter";
  }));

  q("#coForm").addEventListener("submit", async e => {
    e.preventDefault();
    const msg = q("#coMsg"); msg.hidden = false;
    if(!(typeof WoodAPI !== "undefined" && WoodAPI.actif())){
      msg.className = "co-msg info";
      msg.textContent = "L'espace client n'est pas encore ouvert. Appelle la boutique en attendant.";
      return;
    }
    msg.className = "co-msg"; msg.textContent = "Un instant…";
    try{
      const d = await WoodAPI.compte({
        action: mode,
        email: q("#coEmail").value.trim(),
        mot_de_passe: q("#coMdp").value,
        nom: q("#coNom") ? q("#coNom").value.trim() : null,
      });
      msg.className = "co-msg ok"; msg.textContent = d.message || "Bienvenue !";
      setTimeout(() => location.reload(), 700);
    }catch(err){
      msg.className = "co-msg err"; msg.textContent = err.message;
    }
  });

  q("#coOubli").addEventListener("click", async () => {
    const msg = q("#coMsg"); msg.hidden = false;
    const email = q("#coEmail").value.trim();
    if(!email){ msg.className = "co-msg err"; msg.textContent = "Renseigne d'abord ton e-mail."; return; }
    if(!(typeof WoodAPI !== "undefined" && WoodAPI.actif())){
      msg.className = "co-msg info"; msg.textContent = "Service pas encore ouvert."; return;
    }
    try{
      const d = await WoodAPI.compte({ action:"mot_de_passe_oublie", email });
      msg.className = "co-msg ok"; msg.textContent = d.message;
    }catch(err){ msg.className = "co-msg err"; msg.textContent = err.message; }
  });

  root.querySelectorAll("[data-oauth]").forEach(b => b.addEventListener("click", () => {
    const msg = q("#coMsg"); msg.hidden = false;
    msg.className = "co-msg info";
    msg.textContent = "La connexion Google sera activée en même temps que l'espace client.";
  }));

  document.title = "Mon compte — WOOD CBD";
}

/* ===================== PAGE : CONTACT =====================================
   Tant que l'API n'est pas branchée, on ne montre PAS de formulaire : il
   n'existe aucun serveur pour recevoir le message. On donne les chemins qui
   marchent vraiment — le téléphone et Instagram.
   ========================================================================= */
function renderContact(){
  const root=document.getElementById("contactForm"); if(!root)return;

  if(!apiActif()){
    root.innerHTML=`
      <h3 class="serif">Écris-nous</h3>
      <p class="muted">La messagerie du site ouvre avec la commande en ligne. En attendant, le plus rapide — et de loin — c'est un appel : on est en boutique, on répond.</p>
      <div class="resa-actions" style="margin-top:1.2rem;flex-direction:column;align-items:stretch;gap:.6rem">
        <a class="btn btn-primary" href="tel:+33422163570">📞 04 22 16 35 70 · Barla</a>
        <a class="btn btn-primary" href="tel:+33423130305">📞 04 23 13 03 05 · Borriglione</a>
        <a class="btn btn-ghost" href="https://instagram.com/wood.cbdshop" target="_blank" rel="noopener">◎ Nous écrire sur Instagram</a>
      </div>
      <p class="muted" style="font-size:.8rem;margin-top:1rem">Mar–Sam · 10h–13h et 14h30–19h</p>`;
    return;
  }

  root.innerHTML=`
    <h3 class="serif">Écris-nous</h3>
    <form id="ctForm" novalidate>
      <div class="field"><label for="ctNom">Ton nom</label><input id="ctNom" name="nom" autocomplete="name" required></div>
      <div class="field"><label for="ctMail">Ton e-mail</label><input id="ctMail" type="email" name="email" autocomplete="email" required></div>
      <div class="field"><label for="ctMsg">Ton message</label><textarea id="ctMsg" name="message" rows="5" required></textarea></div>
      <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">Envoyer →</button>
      <p class="co-msg" id="ctMsgRet" hidden></p>
    </form>`;

  const form=document.getElementById("ctForm"), ret=document.getElementById("ctMsgRet");
  form.addEventListener("submit", async e=>{
    e.preventDefault();
    const nom=document.getElementById("ctNom").value.trim();
    const email=document.getElementById("ctMail").value.trim();
    const message=document.getElementById("ctMsg").value.trim();
    ret.hidden=false;
    if(nom.length<2||!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)||message.length<5){
      ret.className="co-msg err"; ret.textContent="Il manque ton nom, un e-mail valide ou le message."; return;
    }
    const btn=form.querySelector("button"); btn.disabled=true;
    try{
      await WoodAPI.contact({nom,email,message});
      form.reset();
      ret.className="co-msg ok"; ret.textContent="Message reçu — on te répond vite 🌿";
    }catch(err){
      ret.className="co-msg err";
      ret.textContent="L'envoi a échoué. Appelle-nous au 04 22 16 35 70, c'est immédiat.";
    }finally{ btn.disabled=false; }
  });
}

/* ===================== PAGE : RÉSERVER (sans serveur) =====================
   La commande en ligne n'est pas encore branchée : il n'y a pas de serveur
   pour l'enregistrer. Plutôt que de laisser un client croire qu'il a commandé
   — et attendre un colis qui ne viendrait jamais — on lui donne un chemin qui
   fonctionne dès maintenant : un appel, ou sa sélection prête à envoyer.
   ========================================================================= */
const BOUTIQUES = [
  { slug:"barla", nom:"WOOD · Barla", adresse:"7 rue Barla, 06300 Nice",
    tel:"04 22 16 35 70", telBrut:"+33422163570" },
  { slug:"borriglione", nom:"WOOD · Borriglione", adresse:"16 av. A. Borriglione, 06100 Nice",
    tel:"04 23 13 03 05", telBrut:"+33423130305" },
];

/* La boutique de retrait choisie. C'est une PRÉFÉRENCE d'affichage, pas une
   somme : localStorage est ici à sa place (voir la règle inverse pour les
   prix, relus dans le catalogue à chaque lecture du pochon). */
const SHOP_KEY = "wood_shop";
function shopChoisi(){
  try { const s = localStorage.getItem(SHOP_KEY); return BOUTIQUES.find(b => b.slug === s) || null; }
  catch(e){ return null; }
}
function choisirShop(slug){ try { localStorage.setItem(SHOP_KEY, slug); } catch(e){} }

/** Récapitulatif de la sélection, en texte simple, prêt à envoyer.
    ⚠️ 15/11 — CE MESSAGE NE DISAIT PAS DANS QUELLE BOUTIQUE.
    WOOD a DEUX boutiques. Le client copiait « Bonjour, je souhaite
    réserver… » et l'envoyait en message : personne, côté WOOD, ne savait
    s'il fallait préparer la sélection à Barla ou à Borriglione. Et il
    manquait aussi « La promo GTA — 0 g », corrigé par ligneGrammes().
    C'est le texte le plus important du site : c'est LA commande. */
function selectionTexte(){
  const l = cart.map(x => {
    const q = itemQty(x);
    return "• " + x.nom + (q ? " — " + q : "") + " ×" + x.q + " (" + euro(x.unit * x.q) + ")";
  });
  const sub = cart.reduce((s,x) => s + x.unit * x.q, 0);
  const g = cartGrammes();
  const b = shopChoisi();
  const retrait = b
    ? "\n\nRetrait à " + b.nom + " — " + b.adresse
    : "";
  return "Bonjour, je souhaite réserver :\n\n" + l.join("\n")
       + retrait
       + "\n\nTotal indicatif : " + euro(sub) + (g ? " · " + g + " g" : "");
}

/* ===================== LE TUNNEL DE COMMANDE ==============================
   ⚠️ IL NE S'AFFICHE QUE SI L'API RÉPOND (`apiActif()`). Tant que
   `WOOD_API_URL` est vide, la page garde la réservation par téléphone — un
   formulaire qui n'aboutit nulle part serait exactement le mensonge que ce
   chantier a passé son temps à retirer.

   TROIS RÈGLES QUI NE SE NÉGOCIENT PAS
   1. ON N'ENVOIE AUCUN PRIX. Le navigateur dit QUOI et COMBIEN ; le serveur
      relit chaque prix en base (`routes/order.php`). Un client qui modifie
      le code de la page ne peut pas se fabriquer une commande à 0 €.
   2. LA CLÉ ANTI-DOUBLON EST STABLE. `idem` est tiré UNE fois et conservé
      tant que la commande n'a pas abouti : un double clic, un réseau qui
      coupe, un rechargement — le serveur reconnaît la même commande et ne la
      crée pas deux fois (`order_idempotency`). La régénérer à chaque essai
      annulerait toute la protection.
   3. ON AFFICHE LE TOTAL DU SERVEUR, jamais celui calculé ici. Celui de la
      page est indicatif ; celui qui compte est celui de la base.
   ========================================================================= */

/** La clé anti-doublon de la commande en cours. Survit à un rechargement. */
function idemCourant(){
  const CLE = "wood_idem_en_cours";
  try {
    let v = sessionStorage.getItem(CLE);
    if (!v) {
      /* `crypto.randomUUID` n'existe pas partout (anciens Safari) : repli. */
      v = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : "idem-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2,10);
      sessionStorage.setItem(CLE, v);
    }
    return v;
  } catch(e) {
    /* sessionStorage refusé (navigation privée) : on garde la clé en mémoire,
       ce qui protège au moins du double clic sur cette page. */
    if (!window.__woodIdem) {
      window.__woodIdem = "idem-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2,10);
    }
    return window.__woodIdem;
  }
}
function idemTerminé(){ try { sessionStorage.removeItem("wood_idem_en_cours"); } catch(e){} }

function renderTunnel(root){
  const sub  = cart.reduce((s,x) => s + x.unit * x.q, 0);
  const nArt = cart.reduce((s,x) => s + x.q, 0);

  const lignes = cart.map(x => `<li><span>${esc(x.nom)} — ${esc(itemQty(x))} ×${x.q}</span><b>${euro(x.unit*x.q)}</b></li>`).join("");
  const choixBoutiques = BOUTIQUES.map((b,i) => `
      <label class="tn-radio">
        <input type="radio" name="boutique" value="${b.slug}"${i===0?" checked":""}>
        <span><b>${esc(b.nom)}</b><br><span class="muted">${esc(b.adresse)}</span></span>
      </label>`).join("");

  root.innerHTML = `
    <a class="breadcrumb" href="panier.html">← Retour au pochon</a>
    <h1 class="serif">Finaliser ma commande</h1>
    <p class="muted">${nArt} article${nArt>1?"s":""} · total indicatif <b>${euro(sub)}</b> —
       le montant exact est recalculé par la boutique.</p>

    <form id="tnForm" class="tn-form" novalidate>
      <fieldset class="tn-bloc">
        <legend>Comment tu la récupères</legend>
        <label class="tn-radio">
          <input type="radio" name="mode" value="retrait" checked>
          <span><b>Retrait en boutique</b><br><span class="muted">Gratuit, dès que c'est prêt</span></span>
        </label>
        <label class="tn-radio">
          <input type="radio" name="mode" value="livraison">
          <span><b>Livraison</b><br><span class="muted">Expédiée depuis Barla · offerte dès 60 €</span></span>
        </label>
      </fieldset>

      <fieldset class="tn-bloc" id="tnBoutiques">
        <legend>Dans quelle boutique</legend>
        ${choixBoutiques}
      </fieldset>

      <fieldset class="tn-bloc" id="tnAdresse" hidden>
        <legend>Où on l'envoie</legend>
        <div class="field"><label for="tnRue">Adresse</label><input id="tnRue" name="rue" autocomplete="street-address"></div>
        <div class="tn-duo">
          <div class="field"><label for="tnCp">Code postal</label><input id="tnCp" name="cp" inputmode="numeric" autocomplete="postal-code"></div>
          <div class="field"><label for="tnVille">Ville</label><input id="tnVille" name="ville" autocomplete="address-level2"></div>
        </div>
      </fieldset>

      <fieldset class="tn-bloc">
        <legend>Toi</legend>
        <div class="field"><label for="tnNom">Nom et prénom</label><input id="tnNom" name="nom" autocomplete="name" required></div>
        <div class="field"><label for="tnMail">E-mail</label><input id="tnMail" type="email" name="email" autocomplete="email" required>
          <span class="field-aide muted">C'est là qu'arrivent ton code de retrait et ta facture.</span></div>
        <div class="field"><label for="tnTel">Téléphone</label><input id="tnTel" type="tel" name="tel" autocomplete="tel"></div>
        <div class="field"><label for="tnNote">Un mot pour l'équipe <span class="muted">(facultatif)</span></label>
          <textarea id="tnNote" name="note" rows="2"></textarea></div>
      </fieldset>

      <label class="tn-case">
        <input type="checkbox" id="tnAge" required>
        <span>Je confirme avoir <b>18 ans ou plus</b> et j'accepte les
          <a href="cgv.html" target="_blank" rel="noopener">conditions de vente</a>.</span>
      </label>

      <ul class="tn-recap">${lignes}</ul>

      <button class="btn btn-primary" type="submit" id="tnEnvoyer"
              style="width:100%;justify-content:center">Valider ma commande →</button>
      <p class="co-msg" id="tnMsg" hidden></p>
      <p class="muted" style="font-size:.78rem;text-align:center;margin-top:.8rem">
        Le paiement se fait au retrait ou à la réception. Rien n'est prélevé ici.</p>
    </form>`;

  const form = document.getElementById("tnForm");
  const msg  = document.getElementById("tnMsg");
  const btn  = document.getElementById("tnEnvoyer");

  /* Retrait ou livraison : on montre le bloc qui sert, on cache l'autre. */
  const bascule = () => {
    const livr = form.querySelector('input[name="mode"]:checked').value === "livraison";
    document.getElementById("tnAdresse").hidden  = !livr;
    document.getElementById("tnBoutiques").hidden = livr;
  };
  form.querySelectorAll('input[name="mode"]').forEach(r => r.addEventListener("change", bascule));
  bascule();

  const dire = (texte, classe) => {
    msg.hidden = false; msg.className = "co-msg " + classe; msg.textContent = texte;
  };

  form.addEventListener("submit", async e => {
    e.preventDefault();

    const mode  = form.querySelector('input[name="mode"]:checked').value;
    const nom   = document.getElementById("tnNom").value.trim();
    const email = document.getElementById("tnMail").value.trim();
    const tel   = document.getElementById("tnTel").value.trim();
    const note  = document.getElementById("tnNote").value.trim();

    /* Contrôles côté page : ils rendent service, ils ne protègent rien — le
       serveur revalide tout. On n'affiche donc QUE des messages utiles. */
    if (nom.length < 2) return dire("Il manque ton nom.", "err");
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email))
      return dire("Cet e-mail n'a pas l'air valide — c'est là qu'arrive ton code de retrait.", "err");
    if (!document.getElementById("tnAge").checked)
      return dire("La vente est interdite aux mineurs : il faut confirmer avoir 18 ans ou plus.", "err");

    const commande = {
      idem: idemCourant(),
      client: { nom, email, tel: tel || null },
      mode: mode,
      /* ON N'ENVOIE PAS DE PRIX. Que le quoi et le combien. */
      articles: cart.map(x => ({ slug: x.slug, variante: itemQty(x), qte: x.q })),
      age_confirme: true,
      note: note || null,
      pays: "FR",
    };
    if (mode === "retrait") {
      commande.boutique  = form.querySelector('input[name="boutique"]:checked').value;
      commande.livraison = "boutique";
    } else {
      const rue   = document.getElementById("tnRue").value.trim();
      const cp    = document.getElementById("tnCp").value.trim();
      const ville = document.getElementById("tnVille").value.trim();
      if (!rue || !cp || !ville) return dire("Il manque l'adresse de livraison.", "err");
      commande.adresse   = { rue, cp, ville };
      commande.livraison = "domicile";
    }

    btn.disabled = true;
    dire("On enregistre ta commande…", "");
    try {
      const rep = await WoodAPI.commander(commande);
      /* ⚠️ C'EST ICI que la commande est gardée pour la page de confirmation :
         `routes/order.php` renvoie déjà `code_retrait`, et c'est la seule
         occasion de l'avoir. La route `suivi` ne le rendrait pas (elle exige
         numéro + e-mail, et seulement au statut `ready`). */
      if (typeof garderCommande === "function") garderCommande(rep);
      idemTerminé();                  // commande aboutie : la clé a fini son office
      cart = []; saveCart(); updateCartBadges();
      location.href = "confirmation.html";
    } catch(err) {
      btn.disabled = false;
      /* On montre le message DU SERVEUR : « stock insuffisant pour X »,
         « ce code promo a expiré » — un « une erreur est survenue » ferait
         perdre son temps au client comme à la boutique.
         ⚠️ Et on NE RÉGÉNÈRE PAS `idem` : si la commande est en réalité
         passée, réessayer ne la créera pas deux fois. */
      dire((err && err.message ? err.message : "L'enregistrement a échoué.")
           + " — tu peux réessayer, ou nous appeler au 04 22 16 35 70.", "err");
    }
  });
}

function renderCheckout(){
  const root = document.getElementById("checkout"); if(!root) return;
  if(!cart.length){ location.href = "panier.html"; return; }

  /* L'API répond : on commande vraiment. Sinon, le téléphone — qui marche. */
  if (apiActif()) { return renderTunnel(root); }

  const sub = cart.reduce((s,x) => s + x.unit * x.q, 0);
  const nArt = cart.reduce((s,x) => s + x.q, 0);

  const choisi = shopChoisi();
  const boutiques = BOUTIQUES.map(b => {
    const on = !!(choisi && choisi.slug === b.slug);
    return `
    <div class="resa-shop${on?' on':''}">
      <button type="button" class="resa-pick" data-pick-shop="${b.slug}" aria-pressed="${on}">
        <span class="resa-tick" aria-hidden="true">${on?'✓':''}</span>
        <span class="resa-shop-info">
          <b>${b.nom}</b>
          <span class="muted">${b.adresse}</span>
        </span>
      </button>
      <a class="btn btn-primary" href="tel:${b.telBrut}">📞 ${b.tel}</a>
    </div>`;}).join("");

  root.innerHTML = `
    <a class="breadcrumb" href="panier.html">← Retour au pochon</a>
    <h1 class="serif">Réserver ma sélection</h1>

    <div class="resa-note">
      <b>La commande en ligne arrive très bientôt.</b>
      En attendant, réserve en un appel : on prépare ta sélection, tu passes la récupérer.
      C'est immédiat, et tu parles à quelqu'un.
    </div>

    <div class="checkout-grid">
      <div>
        <h3 class="serif">1. Choisis ta boutique</h3>
        <p class="muted" style="font-size:.9rem">C'est là qu'on prépare ta sélection${choisi?'':' — touche une boutique pour la choisir'}.</p>
        ${boutiques}

        <h3 class="serif" style="margin-top:1.6rem">2. Appelle, ou envoie ta sélection</h3>
        <p class="muted" style="font-size:.9rem">Copie-la et envoie-la en message — on te répond vite.</p>
        <div class="resa-actions">
          <button class="btn btn-primary" id="copierSel">📋 Copier ma sélection</button>
          <a class="btn btn-ghost" href="https://instagram.com/wood.cbdshop" target="_blank" rel="noopener">Instagram</a>
        </div>
        <pre class="resa-recap" id="recapSel">${selectionTexte().replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}</pre>
      </div>

      <aside class="cart-sum">
        <h3 class="serif">Ta sélection</h3>
        ${cart.map(x => `<div class="sum-row"><span>${x.nom} ×${x.q} <small class="muted">(${itemQty(x)})</small></span><strong>${euro(x.unit*x.q)}</strong></div>`).join("")}
        <div class="sum-row total"><span>${nArt} article${nArt>1?'s':''}</span><strong>${euro(sub)}</strong></div>
        <p class="muted" style="font-size:.78rem;margin-top:.8rem">
          Montant indicatif. Le prix définitif t'est confirmé en boutique.
        </p>
        <p class="muted" style="font-size:.78rem">🔞 Réservé aux +18 ans · THC &lt; 0,3 %</p>
      </aside>
    </div>`;

  /* Le bouton le plus important du site aujourd'hui : copier sa
     selection pour la dicter au telephone est le seul chemin de
     commande qui fonctionne. Il passe par brancherCopier(), comme
     celui du code de retrait -- une seule implementation, donc un
     seul endroit a corriger. */
  brancherCopier(document.getElementById("copierSel"),
                 () => selectionTexte(),
                 () => document.getElementById("recapSel"));

  /* Choisir sa boutique réécrit le message : on ne garde pas deux versions
     de la commande à l'écran. */
  root.querySelectorAll("[data-pick-shop]").forEach(b => {
    b.addEventListener("click", () => { choisirShop(b.dataset.pickShop); renderCheckout(); });
  });

  document.title = "Réserver — WOOD CBD";
}
function renderConfirm(){
  const root = document.getElementById("confirm"); if(!root) return;

  /* LE CODE DE RETRAIT À L'ÉCRAN — le canal le plus fiable des trois.
     Telegram prévient les filles, l'e-mail prévient le client (mais Hostinger
     plafonne à 100 par jour, et sans SPF/DKIM il part en indésirables).
     L'écran ne dépend de rien : c'est donc ici que le code doit être le plus
     visible, avec un bouton copier — le client est devant son téléphone, et
     il devra le relire au comptoir.

     ⚠️ LE CODE VIENT DE LA RÉPONSE DE LA COMMANDE, pas d'un rechargement.
     `routes/order.php` renvoie déjà `code_retrait` : on le garde au moment où
     la commande est créée. Aucun appel réseau, donc rien qui puisse échouer.
     (Aller le rechercher via la route `suivi` ne marcherait pas : elle exige
     le couple numéro + e-mail comme preuve de propriété, et elle ne rend le
     code que si le statut est déjà `ready`.)

     ⚠️ On n'affiche RIEN si aucune commande n'existe : pas de faux code. */
  const cmd = lireDerniereCommande();
  if (cmd && cmd.numero) {
    afficherCodeRetrait(root, cmd);
    return;
  }

  /* Plus aucune commande n'est créée en ligne : cette page ne doit donc plus
     afficher de faux numéro ni de fausse confirmation. */
  root.innerHTML = `<div class="confirm-box">
    <div class="ava-big">🌿</div>
    <h1 class="serif">Réserve en un appel</h1>
    <p class="muted">La commande en ligne arrive très bientôt.<br>
       En attendant, on prépare ta sélection et tu passes la récupérer.</p>
    <div class="resa-actions" style="justify-content:center;margin-top:1.2rem">
      <a class="btn btn-primary" href="tel:+33422163570">📞 Barla · 04 22 16 35 70</a>
      <a class="btn btn-primary" href="tel:+33423130305">📞 Borriglione · 04 23 13 03 05</a>
    </div>
    <a href="fleurs.html" class="btn btn-ghost" style="margin-top:1.2rem">Continuer à explorer →</a>
  </div>`;
}

/* Ce que la commande a laissé derrière elle.
   `localStorage` peut lever (navigation privée, données bloquées) ou revenir
   vide : on rend alors `null` et la page garde son message honnête. */
function lireDerniereCommande(){
  try {
    const brut = localStorage.getItem("wood_last_order");
    if (!brut) return null;
    const o = JSON.parse(brut);
    /* Au-delà de 24 h, ce n'est plus « la commande qu'on vient de passer ».
       On n'affiche pas un code d'hier comme s'il venait d'être généré. */
    if (!o || !o.numero) return null;
    if (o.t && (Date.now() - o.t) > 86400000) return null;
    return o;
  } catch(e){ return null; }
}

/* Ce qu'on garde au moment où la commande est créée.
   On ne garde QUE ce qu'il faut pour réafficher la confirmation — ni e-mail,
   ni téléphone, ni adresse : `localStorage` reste dans le navigateur du
   client, mais c'est une raison de ne pas y mettre plus que nécessaire.

   ⛔ CORRECTION DU 25/11/2026 (audit) — la phrase ci-dessous est FAUSSE
   telle qu'écrite : `WoodAPI.commander()` EST appelé, par le formulaire
   de `renderTunnel()` (submit de #tnNom…), suivi de `garderCommande(rep)`.
   Ce qui est vrai : ce formulaire n'est rendu QUE si `apiActif()` —
   aujourd'hui WOOD_API_URL est vide, donc checkout.html montre la
   réservation par téléphone (vérifié en vrai navigateur : « Copier ma
   sélection » rend lignes, sous-totaux, boutique et total justes).
   ⚠️ Le jour où l'API est branchée : `commander()` rend `null` si l'API
   est éteinte, et le code viderait alors le pochon puis afficherait la
   confirmation. Garder la condition `apiActif()` devant le formulaire.
   ⚠️ ÉTAT RÉEL AUJOURD'HUI : personne ne l'appelle encore, parce que
   `WoodAPI.commander()` n'est appelé nulle part — le tunnel de commande en
   ligne n'est pas branché, et le site fonctionne en réservation par
   téléphone. La fonction est exposée sous `window.woodGarderCommande` et
   n'attend qu'une ligne, au retour de `commander()` :

       const rep = await WoodAPI.commander(commande);
       garderCommande(rep);
       location.href = "confirmation.html";

   Tant que cette ligne n'existe pas, la page de confirmation garde son
   message honnête (« Réserve en un appel ») : elle n'affiche jamais un
   faux code. */
function garderCommande(rep){
  try {
    localStorage.setItem("wood_last_order", JSON.stringify({
      numero: rep.numero || "",
      code_retrait: rep.code_retrait || null,
      boutique: rep.boutique || "",
      mode: rep.mode || "",
      total: rep.total || "",
      t: Date.now(),
    }));
  } catch(e){ /* refusé : la confirmation marchera sans, via la réponse */ }
}
if (typeof window !== "undefined") window.woodGarderCommande = garderCommande;

/* Met le code de retrait au premier plan. Reçoit la commande telle que
   l'API l'a renvoyée — aucun appel réseau, donc rien qui puisse échouer. */
function afficherCodeRetrait(root, o){
  const code = o.code_retrait || null;
  const boutique = (o.boutique || "").toUpperCase();
  const livraison = o.mode === "livraison";

  root.innerHTML = `<div class="confirm-box">
    <div class="ava-big">✅</div>
    <h1 class="serif">C'est noté !</h1>
    <p class="muted">Commande <code>${esc(o.numero || "")}</code>${
      livraison ? " · expédiée depuis Barla"
                : (boutique ? ` · à retirer à <b>${esc(boutique)}</b>` : "")}</p>

    ${code ? `
    <div class="code-retrait">
      <span class="cr-label">Ton code de retrait</span>
      <b class="cr-code" id="crCode">${esc(code)}</b>
      <button type="button" class="btn btn-ghost cr-copier" data-copier="${esc(code)}">
        📋 Copier</button>
      <p class="cr-note">Montre-le au comptoir, c'est tout.
        <b>Garde cet écran</b> ou note-le : on te l'envoie aussi par e-mail,
        mais un e-mail peut tomber dans les indésirables.</p>
    </div>` : `
    <p class="muted" style="margin-top:1rem">On te prévient dès que ton colis
      part. Il est préparé et expédié depuis la boutique Barla.</p>`}

    <div class="resa-actions" style="justify-content:center;margin-top:1.4rem">
      <a class="btn btn-ghost" href="fleurs.html">Continuer à explorer →</a>
    </div>
  </div>`;

  /* Le bouton copier, par la meme fonction que celui du checkout. */
  brancherCopier(root.querySelector("[data-copier]"),
                 () => (root.querySelector("[data-copier]") || {})
                         .dataset?.copier || code,
                 () => document.getElementById("crCode"));
}

/* ===================== AVIS (fondu) + INSTAGRAM ===================== */
/* Le carrousel d'avis de l'accueil est retiré : les trois témoignages
   (« Client WOOD · Nice »…) étaient écrits ici. À la place, l'accueil
   affiche les vraies notes Google des deux boutiques avec un lien vers
   chaque fiche. Si Ana veut remettre des citations, ce seront ses vrais
   avis Google, choisis par elle — c'est la seule version défendable.      */
function renderAvis(){ /* aucun avis à afficher aujourd'hui */ }
function renderInsta(){
  const g=document.getElementById("instaGrid"); if(!g)return;
  /* Scenes de boutique, pas des photos produit : on n'affiche plus aucune
     marchandise dont on n'est pas sur. */
  g.innerHTML=["mural","stickers-wall","cloche","hero-scene","mural","stickers-wall"].map(s=>`<a class="insta-cell reveal" href="https://instagram.com/wood.cbdshop" target="_blank" rel="noopener"><img src="assets/scenes/${s}.webp${IMGV}" alt="" width="1672" height="941" loading="lazy"><span class="insta-ic">◎</span></a>`).join("");
}

/* ===================== STICKERS (mur défilant) ===================== */
const STICKERS=[
  {t:"Si c'est WOOD c'est GOOD",c:""},{t:"100% légal",c:"alt"},{t:"THC &lt; 0,3%",c:"dark"},
  {t:"Nice · 06",c:"pink r6"},{t:"Testé en labo",c:"white rn3"},{t:"Botanique",c:"alt r10"},
  {t:"Premium",c:"r6"},{t:"Depuis 2020",c:"dark rn3"},{t:"Sans pression",c:"pink"},
  {t:"Fait main",c:"white r6"},{t:"Artisanal",c:"alt rn3"},{t:"Nouveauté",c:"pink r10"}
];
function renderStickers(){
  const w=document.getElementById("stickersWall"); if(!w)return;
  const one=STICKERS.map(s=>`<span class="sticker ${s.c}">${s.t}</span>`).join("");
  w.innerHTML=one+one;
}

/* ===================== CONSEILLER WOOD ===================== */
// Profils sensoriels (goût/arôme + intensité) — JAMAIS un effet. a=arôme, i=intensité.
const PROFILE={
  "nimbus-3000":{a:"terreux",i:"intense"}, "ivory":{a:"kush",i:"intense"}, "velvet-kush":{a:"terreux",i:"intense"},
  "pastraweed":{a:"kush",i:"intense"}, "euphoria":{a:"exotic",i:"intense"}, "purple":{a:"epice",i:"equilibre"},
  "bloody-mary":{a:"terreux",i:"equilibre"}, "cosmic-cbg":{a:"frais",i:"doux"}, "charlotte":{a:"sucre",i:"equilibre"},
  "fanta-hazy":{a:"agrumes",i:"doux"}, "green-skunk":{a:"sucre"},
  "venom":{a:"terreux",i:"intense"}, "transylvania-kush":{a:"sucre",i:"intense"},
};
const LBL={aroma:{fruite:"fruité",agrumes:"agrumes",terreux:"terreux / boisé",frais:"frais & végétal",sucre:"sucré / gourmand",floral:"floral",classique:"classique",kush:"kush / terreux",exotic:"exotique / fruité",epice:"épicé / poivré"},  /* 26/11 : + kush, exotic, epice (familles d'Ana) */
  intensity:{doux:"douce",equilibre:"équilibrée",intense:"intense"}};
function openAdvisor(){
  if(document.getElementById("advOverlay"))return;
  const ov=document.createElement("div"); ov.id="advOverlay"; ov.className="adv-overlay"; document.body.appendChild(ov);
  const N=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const state={famille:null,aroma:null,intensity:null};
  const steps=[
    /* La famille d'abord. Avant, le conseiller ne regardait que les fleurs :
       « Hyper forte » ne pouvait donc JAMAIS etre satisfaite, puisque le seul
       produit hyper fort de la carte -- Snow -- est une resine. Et les resines
       sont mieux qualifiees que les fleurs (7 sur 10, contre 6 sur 13). */
    {key:"famille",q:"Fleurs ou résines ?",sub:"Les deux familles de la carte.",opts:[["fleur","Les fleurs 🌿"],["resine","Les résines 🟤"]]},
    {key:"aroma",q:"Qu'est-ce qui te ferait plaisir ?",sub:"On parle goût & arôme — rien de médical 😉",opts:[["agrumes","Agrumes 🍊"],["gout du vrai","Goût du vrai 🌿"],["exotic","Exotic 🥭"],["sucre","Sucré 🍯"],["kush","Kush 🌰"],["epice","Épicé 🌶️"]]},
    /* Les trois etiquettes de la carte d'Ana, telles qu'elle les ecrit.
       Avant, on proposait quatre niveaux inventes qu'il fallait ensuite
       faire correspondre aux siens : c'est la cette correspondance qui
       produisait « du CBD propose dans de l'intense ». */
    /* 14/11 — « Light — molécule douce ✩ » -> « Light ✩ » : « Light » est le
       mot d'Ana pour ce niveau, « molécule douce » était un ajout. */
    {key:"intensity",q:"Tu cherches quelle puissance ?",sub:"Les trois gammes de la boutique, dans les mots d'Ana.",opts:[["MÉDIUM","Light ✩"],["STRONG","Forte 🔥"],["HYPER STRONG","Hyper forte ⚡"]]},
  ];
  const AL={agrumes:"agrumes","gout du vrai":"goût du vrai",exotic:"exotic",sucre:"sucré",kush:"kush",epice:"épicé"};
  const IL={"MÉDIUM":"Light","STRONG":"forte","HYPER STRONG":"hyper forte"};
  /* Les niveaux de MOLEC vont de 2 a 4 : avec doux:0, « tout en douceur »
   ne pouvait structurellement RIEN trouver. L'echelle colle aux donnees. */
/* INUTILISE depuis le 13/11 : le conseiller compare des rangs dans l'echelle
   d'Ana, plus des nombres. Conserve pour l'historique. */
const ITARG={doux:2,leger:2.5,fort:3,ultra:4};
  let i=0;
  const wrap=inner=>`<div class="adv-sheet"><button class="adv-close" aria-label="Fermer">✕</button>
    <div class="adv-top"><span class="adv-ava">🌿</span><div><strong>Ana · Conseillère WOOD</strong><small>conseil de goût, pas un avis médical</small></div></div>${inner}</div>`;
  /* Ana ne donne aucun arome pour ses resines (sa carte dit juste « Forte »).
     On ne pose donc pas la question : elle etait posee puis ignoree, et les
     18 combinaisons resine rendaient les 3 memes produits. */
  const pertinente=s=>!(s.key==="aroma" && state.famille==="resine");
  function render(){
    while(i<steps.length && !pertinente(steps[i])){ state[steps[i].key]=null; i++; }
    if(i<steps.length){const s=steps[i];
      ov.innerHTML=wrap(`<div class="adv-progress"><span style="width:${i/steps.length*100}%"></span></div>
        <div class="adv-q">${s.q}</div>${s.sub?`<div class="adv-sub">${s.sub}</div>`:""}
        <div class="adv-opts">${s.opts.map(([v,l])=>`<button class="adv-opt" data-v="${v}">${l}</button>`).join("")}</div>
        ${i>0?`<button class="adv-back">← Retour</button>`:""}`);
    } else {
      /* Ana, 13/11 : « le robot proposait du CBD dans du intense ».

         La cause reelle : le conseiller lisait MOLEC, une table heritee de
         Shopify qui ne correspond pas a sa carte -- elle notait fanta-hazy et
         fleur-mystere, qu'Ana n'a pas qualifiees, et ignorait velvet-kush et
         purple, qu'elle a qualifiees.

         Desormais on lit `f.int`, le champ du catalogue, qui vient de SES
         mots. On compare des POSITIONS dans sa liste (MEDIUM < STRONG <
         HYPER STRONG), jamais des nombres : l'ordre est le sien, un
         espacement chiffre serait le notre.

         Et un produit qu'elle n'a pas qualifie est ECARTE, jamais devine. */
      const ECHELLE=["MÉDIUM","STRONG","HYPER STRONG"];
      const rang=v=>ECHELLE.indexOf(v);
      const voulu=rang(state.intensity);
      const resine=state.famille==="resine";
      const fleurs=FLEURS.filter(f=>f.slug!=="fleur-mystere"
        &&(resine ? f.type==="resine" : f.type!=="resine"));
      const scored=fleurs.map(f=>{
        const r=rang(f.int);
        if(r<0) return null;                  // non qualifiee par Ana -> ecartee
        const ecart=Math.abs(r-voulu);
        if(ecart>1) return null;              // plus d'un cran d'ecart -> ecartee
        /* La puissance PRIME sur l'arome : c'est le reproche d'Ana, et il
           porte sur la puissance, pas sur le gout. Une correspondance
           exacte (10) depasse donc toute combinaison a un cran (2+3=5).
           A puissance egale, l'arome trie. */
        let sc=ecart===0?10:2;
        const m=MOLEC[f.slug]||{};
        const ar=N(m.ar)+" "+N(f.desc);       // l'arome : MOLEC ou ses propres mots
        if(ar.includes(state.aroma)) sc+=3;
        return {f,sc};
      }).filter(Boolean).sort((a,b)=>b.sc-a.sc);
      const top=scored.slice(0,3).map(x=>x.f);
      /* Combien de varietes Ana n'a pas qualifiees : on le DIT, au lieu de
         faire comme si le catalogue s'arretait la. */
      const nonQualifiees=fleurs.filter(f=>rang(f.int)<0).length;
      /* Rien ne correspond EXACTEMENT a la puissance demandee ? On le dit.
         Sinon le client qui demande « Light » recoit du « Forte » sans le
         savoir -- c'est le reproche d'Ana, en plus discret. */
      const exact=scored.some(x=>x.f.int===state.intensity);
      const approx=(!exact&&top.length)
        ? `<p class="adv-approx">On n'a pas de ${state.famille==="resine"?"résine":"fleur"} <b>${IL[state.intensity]}</b> en ce moment. Voilà ce qui s'en rapproche le plus — <b>${IL[top[0].int==="MÉDIUM"?"MÉDIUM":top[0].int]}</b> :</p>`
        : "";
      ov.innerHTML=wrap(`<div class="adv-q">La sélection d'Ana pour toi 🌿</div>
        <div class="adv-why">Pour <strong>${state.famille==="resine"?"une résine":"une fleur"}</strong>${state.aroma?` · profil <strong>${AL[state.aroma]}</strong>`:""} · puissance <strong>${IL[state.intensity]}</strong> :</div>
        ${approx}
        <div class="adv-res">${top.length
            ? top.map((f,k)=>cardHTML(f,k)).join("")
            : `<p class="adv-vide">On n'a pas ca en ce moment — et on prefere te le dire plutot que te proposer autre chose.<br><b>Appelle-nous</b>, on te dira ce qui s'en rapproche le plus en boutique.</p>`}</div>
        ${nonQualifiees?`<p class="adv-plus">Et <b>${nonQualifiees} autres ${state.famille==="resine"?"résines":"variétés"}</b> en boutique, dont on préfère te parler de vive voix plutôt que de les ranger dans une case.</p>`:""}
          <div class="adv-tip">💡 <strong>Le conseil d'Ana :</strong> en boutique, on aime associer ta fleur à un peu de résine ou de molécule pour varier les plaisirs — passe nous voir pour affiner.</div>
        <button class="adv-restart">↺ Recommencer</button>`);
      ov.querySelectorAll(".reveal").forEach(e=>e.classList.add("in"));
    }
  }
  ov.addEventListener("click",e=>{
    if(e.target===ov||e.target.closest(".adv-close")){ov.remove();return;}
    const o=e.target.closest(".adv-opt"); if(o){state[steps[i].key]=o.dataset.v;i++;render();return;}
    if(e.target.closest(".adv-back")){i=Math.max(0,i-1);while(i>0 && !pertinente(steps[i])) i--; render();return;}
    if(e.target.closest(".adv-restart")){i=0;state.famille=state.aroma=state.intensity=null;render();return;}
  });
  render();
  if(navigator.vibrate)navigator.vibrate(8);
}

/* ===================== MOTION / INIT ===================== */
let _io;
function observeReveal(){document.querySelectorAll(".reveal:not(.in)").forEach(el=>_io&&_io.observe(el));}
document.addEventListener("DOMContentLoaded",()=>{
  const page=document.body.dataset.page||"home";
  injectChrome(page);
  // Home dynamic bits
  document.querySelectorAll("[data-cloche]").forEach((el,i)=>el.innerHTML=clocheSVG(["#d7ff8f","#1f8f5a"],"h"+i));
  document.querySelectorAll("[data-art]").forEach(el=>el.innerHTML=catArt(el.dataset.art));
  const rail=document.getElementById("fleursRail");
  if(rail){/* Construit depuis le catalogue : une liste en dur casse la page des qu'un
     produit sort de la carte (arrive le 13/11 avec Gelato, Moonrock, Ice Cream). */
    /* 25/11/2026 (§50, V3) : la Charlotte en 1re place — seul vrai visuel pochon ;
       la 1re position capte une part disproportionnée de l'attention. */
    const tete=FLEURS.filter(f=>f.slug==="charlotte");
    const sel=tete.concat(FLEURS.filter(f=>f.slug!=="fleur-mystere"&&f.slug!=="charlotte")).slice(0,8);
    /* §50 T4 bis (26/11) : ces photos sont sous le 1er écran ; mesurées EN LIGNE, elles prenaient la
       bande passante de la grande image (LCP). Elles partent après « load » (DOM simulé des tests : tout de suite). */
    let html=sel.map((f,i)=>cardHTML(f,i)).join("");
    const differer=document.readyState!=="complete"&&typeof window.addEventListener==="function";
    if(differer) html=html.replace(/ src="assets\/products\//g,' data-src-differe="assets/products/');
    rail.innerHTML=html;
    if(differer) window.addEventListener("load",()=>rail.querySelectorAll("img[data-src-differe]").forEach(im=>{im.src=im.getAttribute("data-src-differe");im.removeAttribute("data-src-differe");}));}
  /* Les compteurs de l'accueil, calcules depuis le catalogue. Un chiffre
     ecrit en dur finit toujours par mentir : celui-ci annoncait 21 varietes
     pour 13 reelles, avec un commentaire qui disait deja "a recompter". */
  document.querySelectorAll("[data-n]").forEach(el=>{
    const resine = el.dataset.n === "resines";
    el.textContent = FLEURS.filter(f =>
      f.slug !== "fleur-mystere" &&
      (resine ? f.type === "resine" : f.type !== "resine")).length;
  });
  const phero=document.getElementById("promoHero");
  if(phero){phero.innerHTML=promoHeroHTML(PROMOS[0]);}
  const pstrip=document.getElementById("promoStrip");
  /* Page Promos (06/12) : la Fleur Mystère en grand, les formules au grammage,
     puis les petits prix AVEC LEUR PHOTO (Trim, Cherry Pie) en cartes d'achat.
     Le Trim n'est donc pas répété dans le bandeau sur cette page. */
  const surPromos=page==="promos";
  if(pstrip){pstrip.innerHTML=PROMOS.slice(1).filter(p=>!(surPromos&&p.key==="trim")).map(p=>promoMiniHTML(p)).join("");
    if(surPromos)pstrip.classList.add("ps-3");}
  const pgrid=document.getElementById("promoGrid");
  if(pgrid){pgrid.innerHTML=BOUTIQUE.filter(b=>b.cat==="promos"&&!b.promo).map((f,i)=>simpleCardHTML(f,i)).join("");observeReveal();}
  // Flèches de défilement du rail catalogue
  document.querySelectorAll(".rail-wrap").forEach(rw=>{
    const rl=rw.querySelector(".rail"); if(!rl)return;
    const step=()=>Math.max(240,Math.round(rl.clientWidth*0.82));
    const prev=rw.querySelector("[data-rail-prev]"),next=rw.querySelector("[data-rail-next]");
    prev&&prev.addEventListener("click",()=>rl.scrollBy({left:-step(),behavior:"smooth"}));
    next&&next.addEventListener("click",()=>rl.scrollBy({left:step(),behavior:"smooth"}));
    const sync=()=>{const max=rl.scrollWidth-rl.clientWidth-2;if(prev)prev.classList.toggle("off",rl.scrollLeft<=2);if(next)next.classList.toggle("off",rl.scrollLeft>=max);};
    rl.addEventListener("scroll",sync,{passive:true}); sync();
  });
  renderFleurs(); renderProduct(); renderCart(); renderCheckout(); renderCompte(); renderConfirm(); renderAvis(); renderInsta(); renderBientot(); renderStickers(); renderContact();
  updateCartBadges();

  document.querySelectorAll(".card-pick").forEach(updatePick);
  document.body.addEventListener("click",e=>{
    // + / - par grammage
    const step=e.target.closest("[data-cp-inc],[data-cp-dec]");
    if(step){e.preventDefault();const pick=step.closest(".card-pick"),n=pick.querySelector(".cp-n");let v=(+n.textContent||1)+(step.hasAttribute("data-cp-inc")?1:-1);if(v<1)v=1;if(v>99)v=99;n.textContent=v;updatePick(pick);return;}
    // Ajouter le grammage choisi x quantite
    const addP=e.target.closest("[data-add-pick]");
    if(addP){e.preventDefault();const pick=addP.closest(".card-pick"),s=pickState(pick);if(!s)return;
      cartAdd(s.f.slug,s.g,s.q);bumpCartBtn();toast(`Ajouté : ${s.q} × ${s.g} g de ${s.f.nom} ✓`);openCartDrawer();
      pick.querySelector(".cp-n").textContent="1";updatePick(pick);
      return;}
    const sbAdd=e.target.closest("[data-sb-add]");
    if(sbAdd){e.preventDefault();const pick=sbAdd.closest(".card-pick"),f=byId(sbAdd.dataset.sbAdd);if(!f)return;const q=Math.max(1,+pick.querySelector(".cp-n").textContent||1);let unit,opt=null;if(f.opts){const se=pick.querySelector("[data-sb-select]"),oi=se?+se.value:0;opt=f.opts[oi][0];unit=f.opts[oi][1];}else unit=f.price;cartAddSimple(f,unit,opt,q);bumpCartBtn();toast(`Ajouté : ${f.nom}${opt?' · '+opt:''} ✓`);openCartDrawer();pick.querySelector(".cp-n").textContent="1";return;}
    // Page panier complete : +/- et suppression par index
    const ci=e.target.closest("[data-inc],[data-dec],[data-del]");
    if(ci){e.preventDefault();const idx=+(ci.dataset.inc??ci.dataset.dec??ci.dataset.del);if(!cart[idx])return;
      if(ci.hasAttribute("data-inc"))cart[idx].q++;
      else if(ci.hasAttribute("data-del"))cart.splice(idx,1);
      else{cart[idx].q--;if(cart[idx].q<1)cart.splice(idx,1);}
      saveCart();updateCartBadges();renderCart();if(typeof renderCartDrawer==='function')renderCartDrawer();return;}
    /* CODE PROMO AU PANIER : les deux gestionnaires sont partis avec le champ.
       Ils écoutaient `[data-promo-apply]` et `[data-promo-rm]`, deux attributs
       qu'aucun élément ne porte plus depuis le retrait du champ de code — donc
       du code mort, mais du code mort qui rallumait la remise localStorage dès
       que quelqu'un remettrait l'input. Le jour où une carte cadeau pourra
       vraiment être appliquée, ce sera au moment du paiement en ligne, avec un
       débit serveur (`giftcard_redeem()`), pas avec une remise d'affichage. */
    // ajout simple (ex. cross-sell) : 3 g par defaut
    const a=e.target.closest("[data-add]"); if(a){e.preventDefault();const gi=a.dataset.gi!==undefined?+a.dataset.gi:1;addToCart(a.dataset.add,GRAMS[gi]);return;}
    const qv=e.target.closest("[data-qv]"); if(qv){e.preventDefault();openQuickView(qv.dataset.qv);return;}
    const fav=e.target.closest("[data-fav]"); if(fav){e.preventDefault();toggleFav(fav.dataset.fav);return;}
  });
  document.body.addEventListener("change",e=>{const sel=e.target.closest("[data-cp-select]");if(sel)updatePick(sel.closest(".card-pick"));});
  updateFavBadges();

  const header=document.getElementById("header");
  const onScroll=()=>header&&header.classList.toggle("scrolled",window.scrollY>20);
  onScroll(); window.addEventListener("scroll",onScroll,{passive:true});

  _io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");_io.unobserve(en.target);}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  observeReveal();

  const burger=document.getElementById("burger");
  if(burger)burger.addEventListener("click",openMobileMenu);
  const adv=document.getElementById("advisor");
  if(adv)adv.addEventListener("click",openAdvisor);
  /* Le pack « Le tour des aromes » ouvre le conseiller : c'est exactement
     ce qu'il fait. Avant, les 4 packs menaient au meme endroit et disaient
     tous « Composer » -- quatre cartes qui simulaient une offre. */
  document.querySelectorAll("[data-ouvre-conseiller]")
    .forEach(b=>b.addEventListener("click",openAdvisor));
  document.querySelectorAll(".icon-btn.search").forEach(b=>b.addEventListener("click",openSearch));
  document.querySelectorAll("#cartBtn,[data-cart-open]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();openCartDrawer();}));
  document.querySelectorAll("#favBtn").forEach(b=>b.addEventListener("click",openFavDrawer));
});

/* ===================== RECHERCHE (overlay live) ===================== */
function openSearch(){
  let ov=document.getElementById("searchOv");
  if(!ov){
    ov=document.createElement("div"); ov.id="searchOv"; ov.className="search-ov";
    ov.innerHTML=`<div class="search-panel" role="dialog" aria-label="Recherche">
      <div class="search-top">
        <span class="search-ic">🔎</span>
        <input id="searchInput" type="search" placeholder="Rechercher une fleur, un goût…" autocomplete="off" aria-label="Rechercher">
        <button class="search-close" aria-label="Fermer">✕</button>
      </div>
      <div class="search-res" id="searchRes"></div>
    </div>`;
    document.body.appendChild(ov);
    const close=()=>{ov.classList.remove("open");document.body.style.overflow="";dialogueFerme(ov);};
    ov.__fermer=close;
    ov.addEventListener("click",e=>{if(e.target===ov||e.target.closest(".search-close"))close();});
    const inp=ov.querySelector("#searchInput");
    inp.addEventListener("input",()=>searchDraw(inp.value));
  }
  ov.classList.add("open"); document.body.style.overflow="hidden";
  searchDraw("");
  /* Le champ garde la priorite sur le bouton de fermeture : on vient pour
     taper. Le piege a focus et aria-modal viennent du traitement commun. */
  dialogueOuvert(ov, ".search-panel", ov.__fermer, "#searchInput");
}
function searchDraw(q){
  const res=document.getElementById("searchRes"); if(!res)return;
  q=(q||"").trim().toLowerCase();
  /* 14/11 : LA RECHERCHE COUVRE AUSSI LES OFFRES.
     Elle ne lisait que FLEURS : taper « mystère », « promo » ou « trim »
     répondait « Aucun résultat » pour des produits bien en vente. Le
     catalogue, c'est LA CARTE **et** LES OFFRES — la recherche doit dire la
     même chose que les pages. */
  const CATALOGUE=[...FLEURS,...BOUTIQUE];
  /* On compare SANS ACCENTS, des deux cotes. Mesure du 14/11 : « mystère »
     trouvait la Fleur Mystere, « mystere » ne trouvait RIEN. Personne ne
     tape les accents dans un champ de recherche. Vaut aussi pour « resine »,
     « boostes », « epice »… */
  const sansAccent=s=>(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  /* Le TYPE fait partie des mots cherchables : « resine » ne renvoyait rien
     alors que la carte en compte dix. Idem « fleur », « hash ». */
  const mots=f=>sansAccent([f.nom,f.desc,f.tier,f.badge,f.variete,
                 (PROFILE[f.slug]&&PROFILE[f.slug].a)||"",
                 Array.isArray(f.p)?(f.type==="resine"?"résine hash":"fleur"):"",
                 f.cat==="promos"?"offre promo bon plan":""].filter(Boolean).join(" "));
  const qn=sansAccent(q);
  let list=CATALOGUE;
  if(q) list=CATALOGUE.filter(f=>mots(f).includes(qn));
  if(!list.length){res.innerHTML=`<p class="search-empty muted">Aucun résultat pour « ${q} ». Essaie « fruité », « boosté », « doux »…</p>`;return;}
  res.innerHTML=`${q?"":'<p class="search-hint muted">Notre sélection</p>'}<div class="search-grid">`+list.slice(0,8).map(f=>{
    /* un produit de la carte a un tableau de prix `p` ; une offre a `price`
       ou `opts`. Lire `f.p[0]` sur une offre donnait « dès undefined € ». */
    const prix = Array.isArray(f.p) ? `dès ${f.p[0]} €` : prixOffreTexte(f);
    const etiquette = f.cat==="promos" ? "Offre" : (TIER[f.tier]?TIER[f.tier].label:f.tier);
    const media = (f.mystery||NOIMG.has(f.slug))
      ? `<div class="search-art">${window.__cloche(f.slug)}</div>`
      : (f.img
        ? `<img src="assets/products/${f.img}${IMGV}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`
        : (Array.isArray(f.p)
          ? `<img class="${visu(f.slug).trim()}" src="assets/products/${f.slug}.webp${IMGV}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`
          : `<div class="search-art">${window.__cloche(f.slug)}</div>`));
    return `<a class="search-row" href="produit.html?f=${f.slug}">
      ${media}
      <div class="search-info"><b>${f.nom}</b><span class="muted">${f.desc} · ${etiquette}</span></div>
      <span class="search-price">${prix}</span></a>`;}).join("")+`</div>`;
}

/* ===================== FAVORIS (persistants) ===================== */
/* ⚠️ 15/11 — UNE SEULE VALEUR ABÎMÉE ICI VIDAIT TOUTE LA BOUTIQUE.
   La ligne était : `let favs=JSON.parse(localStorage.getItem("wood_fav")||"[]")`.
   Sans try/catch. Reproduit en écrivant du JSON invalide dans `wood_fav` :
     SyntaxError au chargement de app.js
     -> `favs` jamais initialisée
     -> `isFav()` lève « Cannot access 'favs' before initialization »
     -> `cardHTML()` lève -> `renderFleurs()` lève
     -> ZÉRO produit affiché, sur TOUTES les pages, pour ce visiteur,
        définitivement (seul un vidage des données du site le répare).
   Le pochon avait été blindé contre exactement ça (`lireLePochon`) ; les
   favoris, jamais. Même classe de bug, une surface traitée, l'autre
   oubliée. RÈGLE : toute lecture de localStorage se fait dans un try, rend
   un type sûr, et ne fait jamais tomber le reste de la page.

   On en profite pour jeter les favoris ORPHELINS : un slug retiré du
   catalogue restait compté dans la pastille alors que le panneau ne
   pouvait plus l'afficher (`if(!f)return""`). La pastille annonçait
   « 2 coups de cœur » et le panneau s'ouvrait vide. */
function lireLesFavoris(){
  let brut;
  try { brut = JSON.parse(localStorage.getItem("wood_fav") || "[]"); }
  catch(e){ return []; }
  if(!Array.isArray(brut)) return [];
  const vus = Object.create(null), propres = [];
  brut.forEach(s => {
    if(typeof s !== "string" || !s) return;
    if(vus[s]) return;                       // pas deux fois le même
    if(!byId(s)) return;                     // produit sorti du catalogue
    vus[s] = 1; propres.push(s);
  });
  return propres;
}
let favs = lireLesFavoris();
/* Si on a nettoyé, on l'écrit tout de suite : sinon la pastille redevient
   fausse au prochain chargement. */
try {
  if(localStorage.getItem("wood_fav") !== JSON.stringify(favs))
    localStorage.setItem("wood_fav", JSON.stringify(favs));
} catch(e){}
function isFav(s){return favs.indexOf(s)>-1;}
function saveFavs(){try{localStorage.setItem("wood_fav",JSON.stringify(favs));}catch(e){}}
function updateFavBadges(){document.querySelectorAll("#favCount").forEach(e=>{e.textContent=favs.length;e.classList.toggle("on",favs.length>0);});}
function toggleFav(slug){
  const on=isFav(slug);
  if(on)favs=favs.filter(s=>s!==slug);else favs.push(slug);
  saveFavs(); updateFavBadges();
  /* ⚠️ 15/11 — LE BOUTON MENTAIT AUX LECTEURS D'ÉCRAN.
     Il annonçait « Ajouter aux favoris » même quand le produit Y ÉTAIT
     DÉJÀ : le libellé décrivait l'icône, pas l'action. Et rien ne disait
     l'état (pas d'`aria-pressed`), donc à la voix le cœur plein et le cœur
     vide étaient exactement le même bouton. On met l'état ET l'action à
     jour partout où ce produit est affiché. */
  const f=byId(slug), nomFav=f?f.nom:"ce produit";
  document.querySelectorAll('[data-fav="'+slug+'"]').forEach(b=>{
    b.classList.toggle("on",!on);
    b.textContent=!on?"♥":"♡";
    b.setAttribute("aria-pressed", String(!on));
    b.setAttribute("aria-label", !on
      ? "Retirer "+nomFav+" de tes coups de cœur"
      : "Ajouter "+nomFav+" à tes coups de cœur");
  });
  if(navigator.vibrate)navigator.vibrate(10);
  toast(!on?`${f?f.nom:"Ajouté"} dans tes coups de cœur ❤️`:`${nomFav} retiré de tes coups de cœur`);
  if(document.getElementById("favDrawer"))renderFavDrawer();
}
/* ---- Tiroir favoris ---- */
function ensureFavDrawer(){
  let ov=document.getElementById("favDrawer"); if(ov)return ov;
  ov=document.createElement("div"); ov.id="favDrawer"; ov.className="cd-ov fav-ov";
  ov.innerHTML=`<aside class="cd-panel" role="dialog" aria-modal="true" aria-label="Tes coups de cœur">
    <div class="cd-head"><b>Tes coups de cœur ❤️</b><button class="cd-close" aria-label="Fermer">✕</button></div>
    <div class="cd-items" id="favItems"></div>
  </aside>`;
  document.body.appendChild(ov);
  ov.addEventListener("click",e=>{
    if(e.target===ov||e.target.closest(".cd-close")){closeFavDrawer();return;}
    const add=e.target.closest("[data-fav-add]"); if(add){addToCart(add.dataset.favAdd);return;}
    const del=e.target.closest("[data-fav-del]"); if(del){toggleFav(del.dataset.favDel);return;}
  });
  /* Clavier : traitement commun (dialogueOuvert). */
  return ov;
}
function renderFavDrawer(){
  const box=document.getElementById("favItems"); if(!box)return;
  if(!favs.length){box.innerHTML=`<div class="cd-empty"><div class="ava-big">💚</div><p class="muted">Aucun coup de cœur… pour l'instant. Touche le ❤ sur une fleur pour la garder sous le coude.</p><a href="fleurs.html" class="btn btn-primary">Voir les fleurs →</a></div>`;return;}
  box.innerHTML=favs.map(s=>{const f=byId(s);if(!f)return"";
    /* ⚠️ 15/11 — DEUX DÉFAUTS DANS CETTE LIGNE.
       1. Le prix ne s'affichait que si `f.p` existait : les OFFRES (qui
          peuvent être mises en coup de cœur, leur carte a le cœur) étaient
          listées sans aucun prix.
       2. « + Pochon » appelait `cartAdd()` sur une offre -> TypeError, rien
          ajouté, aucun retour. Une offre a des formats : on envoie vers sa
          fiche, là où on les choisit. */
    const estOffre = f.kind === "simple";
    const prix = estOffre
      ? (f.opts ? "dès " + euro(simplePrice(f)) : euro(f.price))
      : (f.p && f.p[1] ? euro(f.p[1]) + " · 3 g" : "");
    const nature = estOffre ? "Offre" : (f.type === "resine" ? "Résine CBD" : "Fleur CBD");
    return `<div class="fav-row">
      <a class="fav-media" href="produit.html?f=${s}">${NOIMG.has(s)?`<div class="fav-art">${window.__cloche(s)}</div>`:`<img class="${visu(s).trim()}" src="assets/products/${s}.webp${IMGV}" alt="${f.nom}" onerror="this.style.visibility='hidden'">`}</a>
      <div class="fav-info"><a class="fav-name" href="produit.html?f=${s}">${f.nom}</a><span class="muted">${nature}${f.desc?' · '+f.desc:''}</span><span class="fav-price">${prix}</span></div>
      <div class="fav-acts">${estOffre
        ? `<a class="btn btn-primary btn-sm" href="produit.html?f=${s}">Voir l'offre</a>`
        : `<button class="btn btn-primary btn-sm" data-fav-add="${s}">+ Pochon</button>`}<button class="fav-x" data-fav-del="${s}" aria-label="Retirer ${f.nom} de tes coups de cœur">✕</button></div>
    </div>`;}).join("");
}
function openFavDrawer(){
  const ov=ensureFavDrawer();renderFavDrawer();
  requestAnimationFrame(()=>ov.classList.add("open"));
  document.body.style.overflow="hidden";
  dialogueOuvert(ov, ".cd-panel", closeFavDrawer, ".cd-close");
}
function closeFavDrawer(){
  const ov=document.getElementById("favDrawer");
  if(!ov)return;
  ov.classList.remove("open");document.body.style.overflow="";
  dialogueFerme(ov);
}

/* ===================== APERÇU RAPIDE (quick-view) ===================== */
function openQuickView(slug){
  const f=byId(slug); if(!f)return;
  const t=TIER[f.tier], pr=PROFILE[slug]||{};
  const aroma=pr.a&&LBL.aroma[pr.a]?LBL.aroma[pr.a]:"", inten=pr.i&&LBL.intensity[pr.i]?LBL.intensity[pr.i]:"";
  let ov=document.getElementById("qvOv");
  if(!ov){ov=document.createElement("div"); ov.id="qvOv"; ov.className="qv-ov"; document.body.appendChild(ov);
    ov.addEventListener("click",e=>{
      if(e.target===ov||e.target.closest(".qv-close")){closeQuickView();return;}
      const add=e.target.closest("[data-qv-add]"); if(add){addToCart(add.dataset.qvAdd,+add.dataset.g||1);closeQuickView();return;}
      const fv=e.target.closest("[data-fav]"); if(fv){e.preventDefault();toggleFav(fv.dataset.fav);return;}
      const g=e.target.closest("[data-qv-g]"); if(g){const grid=ov.querySelector("#qvGrams"),addBtn=ov.querySelector("#qvAdd");
        grid.querySelectorAll(".qv-g").forEach(b=>b.classList.remove("on"));g.classList.add("on");
        const i=+g.dataset.qvG;addBtn.dataset.g=GRAMS[i];addBtn.innerHTML="+ Ajouter · <b>"+f.p[i]+" €</b>";}
    });
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ov.classList.contains("open"))closeQuickView();});
  }
  /* ⚠️ ON N'AFFICHE QUE LES GRAMMAGES QUI ONT UN PRIX.
     Sans ce filtre, les 10 résines — dont la colonne 10 G est coupée sur la
     photo de la carte, donc `p[3] === null` — affichaient un format
     « 10 g null € », cliquable, qui mettait au pochon une ligne à
     `unit: null`. Elle comptait donc **zéro** dans le total que le client
     dicte au téléphone : un article remis sans être payé.
     La fiche produit filtrait déjà (`if(f.p[gi]==null) return ""`) ; c'est
     l'aperçu rapide qui ne le faisait pas. Même défaut à deux endroits, un
     seul corrigé : exactement le motif déjà vu avec le bouton copier.
     Le vrai verrou est dans `cartAdd()`, qui refuse désormais toute ligne
     sans prix, quel que soit l'appelant.                                   */
  const chips=f.p.map((p,i)=>p==null?"":`<button class="qv-g${i===0?' on':''}" data-qv-g="${i}">${GRAMS[i]} g<span>${p} €</span></button>`).join("");
  ov.innerHTML=`<div class="qv-panel" role="dialog" aria-label="${f.nom}">
    <button class="qv-close" aria-label="Fermer">✕</button>
    <div class="qv-media"><div class="halo" style="background:radial-gradient(circle,${f.c[0]}66,transparent 70%)"></div>
      ${NOIMG.has(slug)
        ? `<div class="cloche big">${window.__cloche(slug)}</div>`
        : `<img class="${visu(slug).trim()}" src="assets/products/${slug}.webp${IMGV}" alt="${f.type==='resine'?'Résine':'Fleur'} CBD ${f.nom}" onerror="this.outerHTML='<div class=&quot;cloche big&quot;>'+window.__cloche('${slug}')+'</div>'">`}</div>
    <div class="qv-body">
      <div class="qv-top"><span class="badge ${t.cls}">${t.label}</span><button class="card-fav${isFav(slug)?' on':''}" data-fav="${slug}" aria-pressed="${isFav(slug)}" aria-label="${isFav(slug)?`Retirer ${f.nom} de tes coups de cœur`:`Ajouter ${f.nom} à tes coups de cœur`}">${isFav(slug)?'♥':'♡'}</button></div>
      <h3 class="qv-name">${f.nom}</h3>
      <p class="qv-desc muted">${f.desc} — ${f.type==='resine'?'résine':'fleur'} CBD choisie avec soin.</p>
      ${(aroma||inten)?`<div class="qv-tags">${aroma?`<span class="qv-tag">🌿 ${aroma}</span>`:""}${inten?`<span class="qv-tag">🔥 ${inten}</span>`:""}</div>`:""}
      <div class="qv-glabel muted">Choisis ton format</div>
      <div class="qv-grams" id="qvGrams">${chips}</div>
      <div class="qv-actions"><button class="btn btn-primary" data-qv-add="${slug}" data-g="1" id="qvAdd">+ Ajouter · <b>${f.p[0]} €</b></button>
        <a class="btn btn-ghost" href="produit.html?f=${slug}">Fiche complète →</a></div>
      <p class="qv-note muted">🏪 Retrait en boutique · 🔬 testé en labo</p>
    </div></div>`;
  requestAnimationFrame(()=>ov.classList.add("open")); document.body.style.overflow="hidden";
  dialogueOuvert(ov, ".qv-panel", closeQuickView, ".qv-close");
}
function closeQuickView(){const ov=document.getElementById("qvOv");if(ov){ov.classList.remove("open");document.body.style.overflow="";dialogueFerme(ov);}}

/* ===================== MENU MOBILE (drawer) ===================== */
/* 25/11/2026 — Florent, capture du menu sur son téléphone : « quand j'ouvre le
   menu en haut à droite les 3 barres ça me fait ça ». Deux défauts, déjà en
   ligne depuis longtemps, que l'audit du jour avait RATÉS (il sondait 5
   panneaux, pas celui-ci) :
   · illisible : panneau sombre avec les couleurs sombres du thème clair
     (corrigé dans light.css : le panneau passe en blanc, comme le pochon
     et la recherche — et le logotype vert foncé redevient lisible) ;
   · « Résines BIENTÔT » vers bientot.html : FAUX, les 10 résines sont en
     vente depuis le 13/11. Même lien que l'en-tête et le pied de page. */
function openMobileMenu(){
  let ov=document.getElementById("mnuOv");
  if(!ov){ov=document.createElement("div"); ov.id="mnuOv"; ov.className="mnu-ov";
    ov.innerHTML=`<aside class="mnu-panel" role="dialog" aria-label="Menu">
      <div class="mnu-head"><a class="logo" href="index.html"><img class="logo-img" src="assets/icons/wood-logo-blanc.png?v=1" alt="WOOD" height="28"></a><button class="mnu-close" aria-label="Fermer">✕</button></div>
      <nav class="mnu-nav">
        <a href="fleurs.html"><span>🌿 Fleurs CBD</span><span class="arr">→</span></a>
        <a href="fleurs.html?tier=boostes"><span>⚡ Boostés</span><span class="arr">→</span></a>
        <a href="fleurs.html?type=resine"><span>🟤 Résines</span><span class="arr">→</span></a>
        <a href="bestsellers.html"><span>🏆 Best-sellers</span><span class="arr">→</span></a>
        <a href="promos.html"><span>🏷️ Promos</span><span class="arr">→</span></a>
        <a href="index.html#boutiques"><span>📍 Nos boutiques</span><span class="arr">→</span></a>
        <a href="index.html#histoire"><span>✳ L'histoire WOOD</span><span class="arr">→</span></a>
      </nav>
      <div class="mnu-quick">
        <button class="mnu-q" data-mnu="search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>Rechercher</button>
        <button class="mnu-q" data-mnu="fav"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z"/></svg>Coups de cœur</button>
        <button class="mnu-q" data-mnu="cart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/></svg>Mon pochon</button>
      </div>
      <div class="mnu-foot"><span class="mnu-tag">Si c'est WOOD, c'est GOOD ✳</span><div class="socials"><a href="https://instagram.com/wood.cbdshop" target="_blank" rel="noopener">◎ Instagram</a><a href="https://facebook.com/Woodcbdshopnice" target="_blank" rel="noopener">ƒ Facebook</a></div></div>
    </aside>`;
    document.body.appendChild(ov);
    ov.addEventListener("click",e=>{
      if(e.target===ov||e.target.closest(".mnu-close")){closeMobileMenu();return;}
      const q=e.target.closest("[data-mnu]");
      if(q){closeMobileMenu();const k=q.dataset.mnu;setTimeout(()=>{if(k==="search")openSearch();else if(k==="fav")openFavDrawer();else if(k==="cart")openCartDrawer();},180);}
    });
  }
  dialogueOuvert(ov, ".mnu-panel", closeMobileMenu, ".mnu-close");
  requestAnimationFrame(()=>ov.classList.add("open")); document.body.style.overflow="hidden";
}
function closeMobileMenu(){const ov=document.getElementById("mnuOv");if(ov){ov.classList.remove("open");document.body.style.overflow="";dialogueFerme(ov);}}

/* ===================== PWA (manifest, meta iOS, service worker) ===================== */
(function(){
  try{
    var head=document.head;
    if(!document.querySelector('link[rel="manifest"]')){var l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';head.appendChild(l);}
    [['apple-mobile-web-app-capable','yes'],['mobile-web-app-capable','yes'],['apple-mobile-web-app-status-bar-style','black-translucent'],['apple-mobile-web-app-title','WOOD']].forEach(function(p){
      if(!document.querySelector('meta[name="'+p[0]+'"]')){var m=document.createElement('meta');m.name=p[0];m.content=p[1];head.appendChild(m);}
    });
    if(!document.querySelector('link[rel="apple-touch-icon"]')){var a=document.createElement('link');a.rel='apple-touch-icon';a.href='assets/icons/apple-touch.png';head.appendChild(a);}
    if(!document.querySelector('link[rel="icon"]')){var ic=document.createElement('link');ic.rel='icon';ic.type='image/png';ic.href='assets/icons/favicon.png';head.appendChild(ic);}
  }catch(e){}
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
})();

/* 25/11/2026 — le mur de stickers de l'accueil se charge à l'approche
   (styles2.css : .sticker-wall-img.vu). Sans IntersectionObserver : tout de suite. */
(function(){
  function armer(){
    var w = document.querySelector(".sticker-wall-img"); if(!w) return;
    var voir = function(){ w.classList.add("vu"); };
    if(!("IntersectionObserver" in window)) return voir();
    var io = new IntersectionObserver(function(es){
      if(es.some(function(e){ return e.isIntersecting; })){ voir(); io.disconnect(); }
    }, { rootMargin: "800px 0px" });
    io.observe(w);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", armer); else armer();
})();

/* ===================== VÉRIFICATION D'ÂGE (25/11/2026) =====================
   Décision de Florent : « Oui » à une vérification d'âge à l'entrée. Pas
   obligatoire aujourd'hui (2 propositions de loi non adoptées) : c'est un
   choix de sérieux. Une fois, à la première visite ; la réponse est retenue
   (localStorage « wood_18 »). « Non » : la fenêtre reste, avec un message.
   Les navigateurs AUTOMATISÉS (navigator.webdriver) ne la voient pas : sinon
   aucun outil d'audit ne pourrait plus parcourir le site. Elle a son propre
   test, qui se présente comme un vrai visiteur :
   wood-api/tools/test-site-age.py. */
(function(){
  var CLE = "wood_18";
  function dejaOk(){ try { return localStorage.getItem(CLE) === "oui"; } catch(e){ return false; } }
  function retenir(){ try { localStorage.setItem(CLE, "oui"); } catch(e){} }
  function ouvrir(){
    if (dejaOk() || (typeof navigator !== "undefined" && navigator.webdriver)) return;
    if (!document.body || typeof document.createElement !== "function") return;  /* DOM simulé des tests */
    var d = document.createElement("div");
    d.className = "age-gate";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "ageTitre");
    d.innerHTML =
      '<div class="age-box">' +
        '<img class="age-logo" src="assets/icons/wood-logo-blanc.png?v=1" alt="WOOD" width="150" height="30">' +
        '<p class="age-eyebrow">Vente réservée aux +18 ans</p>' +
        '<h2 id="ageTitre">As-tu 18 ans ou plus ?</h2>' +
        '<p class="age-sub">Le site WOOD présente des produits à base de CBD, réservés aux personnes majeures.</p>' +
        '<div class="age-actions">' +
          '<button type="button" class="btn btn-primary" data-age="oui">Oui, j\'ai 18 ans</button>' +
          '<button type="button" class="btn btn-ghost" data-age="non">Non</button>' +
        '</div>' +
        '<p class="age-non" hidden>Le site WOOD est réservé aux personnes majeures. À bientôt !</p>' +
      '</div>';
    document.body.appendChild(d);
    document.documentElement.classList.add("age-ouvert");
    var oui = d.querySelector('[data-age="oui"]');
    try { oui.focus(); } catch(e){}
    d.addEventListener("click", function(e){
      var b = e.target.closest("[data-age]"); if (!b) return;
      if (b.dataset.age === "oui") {
        retenir(); d.remove(); document.documentElement.classList.remove("age-ouvert");
      } else {
        d.querySelector(".age-non").hidden = false;
      }
    });
    /* le clavier reste DANS la fenêtre (Tab / Maj+Tab) */
    d.addEventListener("keydown", function(e){
      if (e.key !== "Tab") return;
      var f = [].slice.call(d.querySelectorAll("button"));
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { f[f.length - 1].focus(); e.preventDefault(); }
      else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault(); }
    });
  }
  function lancer(){ try { ouvrir(); } catch(e){} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lancer); else lancer();
})();

/* §50 T4 (25/11/2026) : la fresque se charge APRÈS le premier affichage (voir styles2.css). */
(function(){
  function ok(){ document.documentElement.classList.add("mural-ok"); }
  /* défensif : les tests du site tournent dans un DOM simulé sans window.addEventListener */
  if (document.readyState === "complete" || typeof window.addEventListener !== "function") ok(); else window.addEventListener("load", ok);
})();
