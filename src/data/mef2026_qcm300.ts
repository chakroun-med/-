import { QuestionItem } from './questions';

export const MEF_2026_QCM_300: QuestionItem[] = [
  {
    "id": 1,
    "displayId": "Q001",
    "domain": "SQL",
    "text": "Quel usage de SAVEPOINT ?",
    "choices": [
      "Créer un index",
      "Annuler une partie de la transaction avec ROLLBACK TO",
      "Sauvegarder le serveur sur disque",
      "Valider toutes les écritures"
    ],
    "answer": 2,
    "explanation": "Un point de sauvegarde repère un état intermédiaire dans la transaction active."
  },
  {
    "id": 2,
    "displayId": "Q002",
    "domain": "SQL",
    "text": "Quelle expression teste une date absente ?",
    "choices": [
      "date_fin <> NULL",
      "date_fin IS NULL",
      "date_fin = NULL",
      "date_fin = 0"
    ],
    "answer": 2,
    "explanation": "IS NULL teste l’absence de valeur. Une comparaison ordinaire à NULL donne UNKNOWN."
  },
  {
    "id": 3,
    "displayId": "Q003",
    "domain": "SQL",
    "text": "A contient 2 lignes, B en contient 3. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "2",
      "4",
      "3",
      "5"
    ],
    "answer": 4,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 2 + 3."
  },
  {
    "id": 4,
    "displayId": "Q004",
    "domain": "SQL",
    "text": "Avec les valeurs 2, 4, 9, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "6",
      "15",
      "0",
      "9"
    ],
    "answer": 2,
    "explanation": "SUM ignore NULL et additionne 2 + 4 + 9, soit 15."
  },
  {
    "id": 5,
    "displayId": "Q005",
    "domain": "SQL",
    "text": "note contient 8, 8, 11, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "2",
      "4",
      "3",
      "0"
    ],
    "answer": 1,
    "explanation": "NULL est ignoré et 8 est compté une seule fois. Les valeurs distinctes comptées sont 8 et 11."
  },
  {
    "id": 6,
    "displayId": "Q006",
    "domain": "SQL",
    "text": "Une table contient les codes 2, 3, 4, 5. Combien de lignes passent WHERE code BETWEEN 3 AND 4 ?",
    "choices": [
      "1",
      "2",
      "0",
      "4"
    ],
    "answer": 2,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 3 et 4 satisfont la condition."
  },
  {
    "id": 7,
    "displayId": "Q007",
    "domain": "SQL",
    "text": "A contient 6 lignes, B en contient 7. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "7",
      "13",
      "12",
      "6"
    ],
    "answer": 2,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 6 + 7."
  },
  {
    "id": 8,
    "displayId": "Q008",
    "domain": "SQL",
    "text": "Avec les valeurs 5, 7, 12, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "0",
      "12",
      "24",
      "25"
    ],
    "answer": 3,
    "explanation": "SUM ignore NULL et additionne 5 + 7 + 12, soit 24."
  },
  {
    "id": 9,
    "displayId": "Q009",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 6 lignes de A et 9 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "15",
      "9",
      "6",
      "54"
    ],
    "answer": 4,
    "explanation": "Chaque ligne de A correspond à chacune des 9 lignes de B : 6 × 9 = 54."
  },
  {
    "id": 10,
    "displayId": "Q010",
    "domain": "SQL",
    "text": "Produit.prix vaut 4, 6, 8, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "0",
      "6",
      "4",
      "8"
    ],
    "answer": 2,
    "explanation": "AVG ignore NULL. La moyenne de 4, 6 et 8 est 6."
  },
  {
    "id": 11,
    "displayId": "Q011",
    "domain": "SQL",
    "text": "Une table contient les codes 6, 7, 8, 9. Combien de lignes passent WHERE code BETWEEN 7 AND 8 ?",
    "choices": [
      "1",
      "4",
      "0",
      "2"
    ],
    "answer": 4,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 7 et 8 satisfont la condition."
  },
  {
    "id": 12,
    "displayId": "Q012",
    "domain": "SQL",
    "text": "Que donne une dépendance partielle dans une clé candidate composée ?",
    "choices": [
      "Elle transforme la table en vue",
      "Elle viole la 2FN si l’attribut dépendant est non premier",
      "Elle prouve la 3FN",
      "Elle impose un index unique"
    ],
    "answer": 2,
    "explanation": "En 2FN, aucun attribut non premier ne dépend d’une partie stricte d’une clé candidate."
  },
  {
    "id": 13,
    "displayId": "Q013",
    "domain": "SQL",
    "text": "Une table contient les codes 4, 5, 6, 7. Combien de lignes passent WHERE code BETWEEN 5 AND 6 ?",
    "choices": [
      "2",
      "0",
      "1",
      "4"
    ],
    "answer": 1,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 5 et 6 satisfont la condition."
  },
  {
    "id": 14,
    "displayId": "Q014",
    "domain": "SQL",
    "text": "Quelle jointure garde tous les candidats, même sans dossier ?",
    "choices": [
      "Candidat INNER JOIN Dossier",
      "Candidat JOIN Dossier avec filtre sur une colonne non nulle du dossier",
      "Candidat LEFT JOIN Dossier",
      "Candidat CROSS JOIN Dossier"
    ],
    "answer": 3,
    "explanation": "LEFT JOIN préserve la table de gauche et complète par NULL en l’absence de correspondance."
  },
  {
    "id": 15,
    "displayId": "Q015",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 7, 8 et 9 dossiers. Quels groupes passent HAVING COUNT(*) > 7 ?",
    "choices": [
      "A, B et C",
      "A seulement",
      "B et C",
      "A et B"
    ],
    "answer": 3,
    "explanation": "A est exactement au seuil 7. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 16,
    "displayId": "Q016",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 8 lignes de A et 11 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "88",
      "11",
      "19",
      "8"
    ],
    "answer": 1,
    "explanation": "Chaque ligne de A correspond à chacune des 11 lignes de B : 8 × 11 = 88."
  },
  {
    "id": 17,
    "displayId": "Q017",
    "domain": "SQL",
    "text": "Le stock vaut 8. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "11",
      "16",
      "8",
      "13"
    ],
    "answer": 4,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 18,
    "displayId": "Q018",
    "domain": "SQL",
    "text": "A contient 8 lignes, B en contient 9. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "8",
      "9",
      "17",
      "16"
    ],
    "answer": 3,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 8 + 9."
  },
  {
    "id": 19,
    "displayId": "Q019",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 4 lignes de A et 7 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "28",
      "11",
      "4",
      "7"
    ],
    "answer": 1,
    "explanation": "Chaque ligne de A correspond à chacune des 7 lignes de B : 4 × 7 = 28."
  },
  {
    "id": 20,
    "displayId": "Q020",
    "domain": "SQL",
    "text": "Quelle clause impose l’ordre des résultats ?",
    "choices": [
      "DISTINCT",
      "WHERE",
      "ORDER BY",
      "GROUP BY"
    ],
    "answer": 3,
    "explanation": "ORDER BY demande un ordre de restitution. Sans elle, aucun ordre n’est garanti."
  },
  {
    "id": 21,
    "displayId": "Q021",
    "domain": "SQL",
    "text": "Une table contient les codes 1, 2, 3, 4. Combien de lignes passent WHERE code BETWEEN 2 AND 3 ?",
    "choices": [
      "1",
      "0",
      "2",
      "4"
    ],
    "answer": 3,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 2 et 3 satisfont la condition."
  },
  {
    "id": 22,
    "displayId": "Q022",
    "domain": "SQL",
    "text": "À quoi sert une FOREIGN KEY ?",
    "choices": [
      "À supprimer tous les doublons",
      "À chiffrer une relation",
      "À générer des IDs",
      "À vérifier une référence vers une clé admissible"
    ],
    "answer": 4,
    "explanation": "La contrainte empêche une référence non permise vers la table cible."
  },
  {
    "id": 23,
    "displayId": "Q023",
    "domain": "SQL",
    "text": "Que garantit une PRIMARY KEY ?",
    "choices": [
      "Une clé obligatoirement entière",
      "La présence d’une clé étrangère",
      "Un tri garanti à l’affichage",
      "Unicité et absence de NULL pour la clé"
    ],
    "answer": 4,
    "explanation": "La clé primaire identifie chaque ligne. Elle peut être composée et son type dépend du modèle."
  },
  {
    "id": 24,
    "displayId": "Q024",
    "domain": "SQL",
    "text": "À quoi sert DROP TABLE ?",
    "choices": [
      "Vider seulement les lignes",
      "Retirer la table",
      "Modifier une colonne",
      "Créer un index"
    ],
    "answer": 2,
    "explanation": "DROP TABLE supprime l’objet table et ses lignes. DELETE FROM retire des lignes et conserve la table."
  },
  {
    "id": 25,
    "displayId": "Q025",
    "domain": "SQL",
    "text": "note contient 2, 2, 5, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "2",
      "0",
      "3",
      "4"
    ],
    "answer": 1,
    "explanation": "NULL est ignoré et 2 est compté une seule fois. Les valeurs distinctes comptées sont 2 et 5."
  },
  {
    "id": 26,
    "displayId": "Q026",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 3, 4 et 5 dossiers. Quels groupes passent HAVING COUNT(*) > 3 ?",
    "choices": [
      "B et C",
      "A, B et C",
      "A et B",
      "A seulement"
    ],
    "answer": 1,
    "explanation": "A est exactement au seuil 3. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 27,
    "displayId": "Q027",
    "domain": "SQL",
    "text": "Le stock vaut 9. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "17",
      "9",
      "12",
      "14"
    ],
    "answer": 4,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 28,
    "displayId": "Q028",
    "domain": "SQL",
    "text": "Une table contient les codes 5, 6, 7, 8. Combien de lignes passent WHERE code BETWEEN 6 AND 7 ?",
    "choices": [
      "0",
      "4",
      "1",
      "2"
    ],
    "answer": 4,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 6 et 7 satisfont la condition."
  },
  {
    "id": 29,
    "displayId": "Q029",
    "domain": "SQL",
    "text": "La FK dossier.candidat_id porte ON DELETE CASCADE. Si un candidat est supprimé ?",
    "choices": [
      "Tous les candidats disparaissent",
      "Ses dossiers référents sont supprimés",
      "Les dossiers deviennent toujours NULL",
      "Le candidat est automatiquement restauré"
    ],
    "answer": 2,
    "explanation": "La cascade suit la FK du parent supprimé vers les lignes enfants qui le référencent."
  },
  {
    "id": 30,
    "displayId": "Q030",
    "domain": "SQL",
    "text": "Que fait UNION ALL ?",
    "choices": [
      "Combine en supprimant tous les doublons",
      "Calcule seulement l’intersection",
      "Combine les résultats en conservant les doublons",
      "Force une jointure par clé"
    ],
    "answer": 3,
    "explanation": "ALL conserve les occurrences. UNION seul élimine les lignes répétées."
  },
  {
    "id": 31,
    "displayId": "Q031",
    "domain": "SQL",
    "text": "Avec les valeurs 4, 6, 11, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "10",
      "11",
      "21",
      "0"
    ],
    "answer": 3,
    "explanation": "SUM ignore NULL et additionne 4 + 6 + 11, soit 21."
  },
  {
    "id": 32,
    "displayId": "Q032",
    "domain": "SQL",
    "text": "Quel principe ACID décrit le tout-ou-rien ?",
    "choices": [
      "Atomicité",
      "Durabilité",
      "Cohérence",
      "Isolation"
    ],
    "answer": 1,
    "explanation": "Les opérations de la transaction forment une unité validée ou annulée ensemble."
  },
  {
    "id": 33,
    "displayId": "Q033",
    "domain": "SQL",
    "text": "Quel bénéfice habituel d’un index de recherche ?",
    "choices": [
      "Accélérer certaines lectures au prix d’un coût de maintenance",
      "Empêcher toutes les erreurs SQL",
      "Garantir la rapidité de chaque requête",
      "Supprimer le besoin de contraintes"
    ],
    "answer": 1,
    "explanation": "Le moteur peut utiliser l’index pour éviter certains parcours. Les écritures peuvent devoir le mettre à jour."
  },
  {
    "id": 34,
    "displayId": "Q034",
    "domain": "SQL",
    "text": "A contient 5 lignes, B en contient 6. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "10",
      "6",
      "5",
      "11"
    ],
    "answer": 4,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 5 + 6."
  },
  {
    "id": 35,
    "displayId": "Q035",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 4, 5 et 6 dossiers. Quels groupes passent HAVING COUNT(*) > 4 ?",
    "choices": [
      "B et C",
      "A, B et C",
      "A et B",
      "A seulement"
    ],
    "answer": 1,
    "explanation": "A est exactement au seuil 4. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 36,
    "displayId": "Q036",
    "domain": "SQL",
    "text": "Le stock vaut 4. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "4",
      "7",
      "9",
      "12"
    ],
    "answer": 3,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 37,
    "displayId": "Q037",
    "domain": "SQL",
    "text": "Une table contient les codes 3, 4, 5, 6. Combien de lignes passent WHERE code BETWEEN 4 AND 5 ?",
    "choices": [
      "2",
      "1",
      "4",
      "0"
    ],
    "answer": 1,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 4 et 5 satisfont la condition."
  },
  {
    "id": 38,
    "displayId": "Q038",
    "domain": "SQL",
    "text": "Un SELECT sans filtre sur une table vide avec COUNT(*) renvoie quoi ?",
    "choices": [
      "Une erreur",
      "Une ligne NULL",
      "Une ligne contenant 0",
      "Aucune ligne"
    ],
    "answer": 3,
    "explanation": "Sans GROUP BY, COUNT agrège l’ensemble de la sélection et compte zéro ligne."
  },
  {
    "id": 39,
    "displayId": "Q039",
    "domain": "SQL",
    "text": "note contient 4, 4, 7, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "0",
      "4",
      "2",
      "3"
    ],
    "answer": 3,
    "explanation": "NULL est ignoré et 4 est compté une seule fois. Les valeurs distinctes comptées sont 4 et 7."
  },
  {
    "id": 40,
    "displayId": "Q040",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 9 lignes de A et 12 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "12",
      "9",
      "108",
      "21"
    ],
    "answer": 3,
    "explanation": "Chaque ligne de A correspond à chacune des 12 lignes de B : 9 × 12 = 108."
  },
  {
    "id": 41,
    "displayId": "Q041",
    "domain": "SQL",
    "text": "Le stock vaut 3. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "6",
      "8",
      "11",
      "3"
    ],
    "answer": 2,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 42,
    "displayId": "Q042",
    "domain": "SQL",
    "text": "note contient 5, 5, 8, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "0",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "explanation": "NULL est ignoré et 5 est compté une seule fois. Les valeurs distinctes comptées sont 5 et 8."
  },
  {
    "id": 43,
    "displayId": "Q043",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 5, 6 et 7 dossiers. Quels groupes passent HAVING COUNT(*) > 5 ?",
    "choices": [
      "B et C",
      "A et B",
      "A seulement",
      "A, B et C"
    ],
    "answer": 1,
    "explanation": "A est exactement au seuil 5. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 44,
    "displayId": "Q044",
    "domain": "SQL",
    "text": "Quelle association décrit Candidat (0,N) — dépose — Dossier (1,1) ?",
    "choices": [
      "Chaque candidat doit avoir exactement un dossier",
      "Aucun dossier ne référence un candidat",
      "Chaque dossier accepte plusieurs candidats",
      "Un candidat peut n’avoir aucun dossier et chaque dossier dépend d’un candidat"
    ],
    "answer": 4,
    "explanation": "La cardinalité près de Candidat compte ses dossiers. Celle près de Dossier compte ses candidats."
  },
  {
    "id": 45,
    "displayId": "Q045",
    "domain": "SQL",
    "text": "Quelle clause sélectionne les groupes ayant plus de trois dossiers ?",
    "choices": [
      "ORDER BY COUNT(*) > 3",
      "HAVING COUNT(*) > 3",
      "WHERE COUNT(*) > 3",
      "GROUP BY COUNT(*) > 3"
    ],
    "answer": 2,
    "explanation": "Le nombre de dossiers est calculé par groupe. HAVING teste ce résultat."
  },
  {
    "id": 46,
    "displayId": "Q046",
    "domain": "SQL",
    "text": "Un LEFT JOIN part de deux candidats : A a 5 dossiers, B en a zéro. Après jointure, combien de lignes retourne WHERE dossier.id IS NULL si dossier.id est une PK ?",
    "choices": [
      "5",
      "0",
      "1",
      "6"
    ],
    "answer": 3,
    "explanation": "A produit 5 correspondances avec identifiant renseigné. B produit une ligne complétée par NULL, seule ligne retenue."
  },
  {
    "id": 47,
    "displayId": "Q047",
    "domain": "SQL",
    "text": "Le stock vaut 5. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "8",
      "13",
      "10",
      "5"
    ],
    "answer": 3,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 48,
    "displayId": "Q048",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 3 lignes de A et 6 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "9",
      "18",
      "6",
      "3"
    ],
    "answer": 2,
    "explanation": "Chaque ligne de A correspond à chacune des 6 lignes de B : 3 × 6 = 18."
  },
  {
    "id": 49,
    "displayId": "Q049",
    "domain": "SQL",
    "text": "Produit.prix vaut 3, 5, 7, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "3",
      "0",
      "7",
      "5"
    ],
    "answer": 4,
    "explanation": "AVG ignore NULL. La moyenne de 3, 5 et 7 est 5."
  },
  {
    "id": 50,
    "displayId": "Q050",
    "domain": "SQL",
    "text": "Un LEFT JOIN part de deux candidats : A a 4 dossiers, B en a zéro. Après jointure, combien de lignes retourne WHERE dossier.id IS NULL si dossier.id est une PK ?",
    "choices": [
      "5",
      "0",
      "4",
      "1"
    ],
    "answer": 4,
    "explanation": "A produit 4 correspondances avec identifiant renseigné. B produit une ligne complétée par NULL, seule ligne retenue."
  },
  {
    "id": 51,
    "displayId": "Q051",
    "domain": "SQL",
    "text": "Avec les valeurs 3, 5, 10, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "10",
      "8",
      "0",
      "18"
    ],
    "answer": 4,
    "explanation": "SUM ignore NULL et additionne 3 + 5 + 10, soit 18."
  },
  {
    "id": 52,
    "displayId": "Q052",
    "domain": "SQL",
    "text": "note contient 3, 3, 6, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "2",
      "4",
      "3",
      "0"
    ],
    "answer": 1,
    "explanation": "NULL est ignoré et 3 est compté une seule fois. Les valeurs distinctes comptées sont 3 et 6."
  },
  {
    "id": 53,
    "displayId": "Q053",
    "domain": "SQL",
    "text": "A contient 9 lignes, B en contient 10. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "19",
      "9",
      "18",
      "10"
    ],
    "answer": 1,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 9 + 10."
  },
  {
    "id": 54,
    "displayId": "Q054",
    "domain": "SQL",
    "text": "Quelle contrainte vérifier pour garantir qu’une note est renseignée et entre 0 et 20 ?",
    "choices": [
      "INDEX seul",
      "CHECK seul dans tous les cas",
      "DEFAULT seul",
      "NOT NULL et CHECK sur l’intervalle"
    ],
    "answer": 4,
    "explanation": "CHECK filtre les valeurs hors intervalle. NOT NULL exclut la valeur absente."
  },
  {
    "id": 55,
    "displayId": "Q055",
    "domain": "SQL",
    "text": "Un LEFT JOIN part de deux candidats : A a 2 dossiers, B en a zéro. Après jointure, combien de lignes retourne WHERE dossier.id IS NULL si dossier.id est une PK ?",
    "choices": [
      "3",
      "0",
      "1",
      "2"
    ],
    "answer": 3,
    "explanation": "A produit 2 correspondances avec identifiant renseigné. B produit une ligne complétée par NULL, seule ligne retenue."
  },
  {
    "id": 56,
    "displayId": "Q056",
    "domain": "SQL",
    "text": "Produit.prix vaut 7, 9, 11, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "11",
      "7",
      "9",
      "0"
    ],
    "answer": 3,
    "explanation": "AVG ignore NULL. La moyenne de 7, 9 et 11 est 9."
  },
  {
    "id": 57,
    "displayId": "Q057",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 5 lignes de A et 8 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "13",
      "40",
      "8",
      "5"
    ],
    "answer": 2,
    "explanation": "Chaque ligne de A correspond à chacune des 8 lignes de B : 5 × 8 = 40."
  },
  {
    "id": 58,
    "displayId": "Q058",
    "domain": "SQL",
    "text": "Une table contient les codes 7, 8, 9, 10. Combien de lignes passent WHERE code BETWEEN 8 AND 9 ?",
    "choices": [
      "0",
      "4",
      "1",
      "2"
    ],
    "answer": 4,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 8 et 9 satisfont la condition."
  },
  {
    "id": 59,
    "displayId": "Q059",
    "domain": "SQL",
    "text": "Une table contient les codes 8, 9, 10, 11. Combien de lignes passent WHERE code BETWEEN 9 AND 10 ?",
    "choices": [
      "1",
      "2",
      "0",
      "4"
    ],
    "answer": 2,
    "explanation": "BETWEEN inclut les deux bornes. Les codes 9 et 10 satisfont la condition."
  },
  {
    "id": 60,
    "displayId": "Q060",
    "domain": "SQL",
    "text": "Dans un trigger UPDATE par ligne, que contient OLD ?",
    "choices": [
      "La version après mise à jour",
      "Le nom de la table",
      "La version précédente de la ligne",
      "Le résultat de COMMIT"
    ],
    "answer": 3,
    "explanation": "OLD précède la modification. NEW désigne la nouvelle version."
  },
  {
    "id": 61,
    "displayId": "Q061",
    "domain": "SQL",
    "text": "Produit.prix vaut 9, 11, 13, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "0",
      "13",
      "11",
      "9"
    ],
    "answer": 3,
    "explanation": "AVG ignore NULL. La moyenne de 9, 11 et 13 est 11."
  },
  {
    "id": 62,
    "displayId": "Q062",
    "domain": "SQL",
    "text": "Quel est l’objectif principal de la normalisation ?",
    "choices": [
      "Réduire la redondance problématique et les anomalies",
      "Chiffrer les colonnes",
      "Accélérer absolument toutes les requêtes",
      "Éviter toutes les jointures"
    ],
    "answer": 1,
    "explanation": "Les dépendances guident la décomposition pour limiter les anomalies d’insertion, mise à jour et suppression."
  },
  {
    "id": 63,
    "displayId": "Q063",
    "domain": "SQL",
    "text": "Quelle jointure produit toutes les paires ?",
    "choices": [
      "LEFT JOIN sur la clé",
      "CROSS JOIN",
      "NATURAL JOIN",
      "INNER JOIN avec égalité des clés"
    ],
    "answer": 2,
    "explanation": "Le produit cartésien combine chaque ligne de gauche avec chaque ligne de droite."
  },
  {
    "id": 64,
    "displayId": "Q064",
    "domain": "SQL",
    "text": "Le stock vaut 6. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "9",
      "14",
      "11",
      "6"
    ],
    "answer": 3,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 65,
    "displayId": "Q065",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 6, 7 et 8 dossiers. Quels groupes passent HAVING COUNT(*) > 6 ?",
    "choices": [
      "A, B et C",
      "B et C",
      "A seulement",
      "A et B"
    ],
    "answer": 2,
    "explanation": "A est exactement au seuil 6. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 66,
    "displayId": "Q066",
    "domain": "SQL",
    "text": "note contient 7, 7, 10, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "0",
      "2",
      "4",
      "3"
    ],
    "answer": 2,
    "explanation": "NULL est ignoré et 7 est compté une seule fois. Les valeurs distinctes comptées sont 7 et 10."
  },
  {
    "id": 67,
    "displayId": "Q067",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 8, 9 et 10 dossiers. Quels groupes passent HAVING COUNT(*) > 8 ?",
    "choices": [
      "B et C",
      "A et B",
      "A, B et C",
      "A seulement"
    ],
    "answer": 1,
    "explanation": "A est exactement au seuil 8. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 68,
    "displayId": "Q068",
    "domain": "SQL",
    "text": "note contient 6, 6, 9, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "3",
      "0",
      "2",
      "4"
    ],
    "answer": 3,
    "explanation": "NULL est ignoré et 6 est compté une seule fois. Les valeurs distinctes comptées sont 6 et 9."
  },
  {
    "id": 69,
    "displayId": "Q069",
    "domain": "SQL",
    "text": "Quelle clause filtre les lignes avant l’agrégation ?",
    "choices": [
      "ORDER BY",
      "WHERE",
      "GROUP BY",
      "HAVING"
    ],
    "answer": 2,
    "explanation": "WHERE sélectionne les lignes individuelles. HAVING sélectionne les groupes ensuite."
  },
  {
    "id": 70,
    "displayId": "Q070",
    "domain": "SQL",
    "text": "Produit.prix vaut 6, 8, 10, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "6",
      "8",
      "0",
      "10"
    ],
    "answer": 2,
    "explanation": "AVG ignore NULL. La moyenne de 6, 8 et 10 est 8."
  },
  {
    "id": 71,
    "displayId": "Q071",
    "domain": "SQL",
    "text": "Avec les valeurs 6, 8, 13, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "13",
      "27",
      "0",
      "14"
    ],
    "answer": 2,
    "explanation": "SUM ignore NULL et additionne 6 + 8 + 13, soit 27."
  },
  {
    "id": 72,
    "displayId": "Q072",
    "domain": "SQL",
    "text": "A contient 3 lignes, B en contient 4. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "3",
      "6",
      "7",
      "4"
    ],
    "answer": 3,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 3 + 4."
  },
  {
    "id": 73,
    "displayId": "Q073",
    "domain": "SQL",
    "text": "À quoi sert une vue SQL ordinaire ?",
    "choices": [
      "Toujours stocker une copie physique",
      "Remplacer une sauvegarde",
      "Garantir un ordre de sortie",
      "Exposer le résultat d’une requête nommée"
    ],
    "answer": 4,
    "explanation": "Une vue ordinaire décrit une requête. Une vue matérialisée suit des règles de stockage distinctes."
  },
  {
    "id": 74,
    "displayId": "Q074",
    "domain": "SQL",
    "text": "Produit.prix vaut 8, 10, 12, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "10",
      "12",
      "8",
      "0"
    ],
    "answer": 1,
    "explanation": "AVG ignore NULL. La moyenne de 8, 10 et 12 est 10."
  },
  {
    "id": 75,
    "displayId": "Q075",
    "domain": "SQL",
    "text": "Un LEFT JOIN part de deux candidats : A a 3 dossiers, B en a zéro. Après jointure, combien de lignes retourne WHERE dossier.id IS NULL si dossier.id est une PK ?",
    "choices": [
      "1",
      "0",
      "4",
      "3"
    ],
    "answer": 1,
    "explanation": "A produit 3 correspondances avec identifiant renseigné. B produit une ligne complétée par NULL, seule ligne retenue."
  },
  {
    "id": 76,
    "displayId": "Q076",
    "domain": "SQL",
    "text": "Pourquoi NOT IN peut surprendre si la liste contient NULL ?",
    "choices": [
      "La clause trie les valeurs",
      "NULL est assimilé à zéro",
      "La comparaison peut valoir UNKNOWN",
      "NULL est traité comme chaîne vide"
    ],
    "answer": 3,
    "explanation": "Quand aucune valeur connue ne correspond, la présence de NULL peut rendre le prédicat inconnu et WHERE ne conserve pas la ligne."
  },
  {
    "id": 77,
    "displayId": "Q077",
    "domain": "SQL",
    "text": "Produit.prix vaut 5, 7, 9, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "9",
      "5",
      "7",
      "0"
    ],
    "answer": 3,
    "explanation": "AVG ignore NULL. La moyenne de 5, 7 et 9 est 7."
  },
  {
    "id": 78,
    "displayId": "Q078",
    "domain": "SQL",
    "text": "Avec les valeurs 9, 11, 16, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "20",
      "36",
      "0",
      "16"
    ],
    "answer": 2,
    "explanation": "SUM ignore NULL et additionne 9 + 11 + 16, soit 36."
  },
  {
    "id": 79,
    "displayId": "Q079",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 2 lignes de A et 5 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "10",
      "7",
      "5",
      "2"
    ],
    "answer": 1,
    "explanation": "Chaque ligne de A correspond à chacune des 5 lignes de B : 2 × 5 = 10."
  },
  {
    "id": 80,
    "displayId": "Q080",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 2, 3 et 4 dossiers. Quels groupes passent HAVING COUNT(*) > 2 ?",
    "choices": [
      "A et B",
      "B et C",
      "A, B et C",
      "A seulement"
    ],
    "answer": 2,
    "explanation": "A est exactement au seuil 2. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 81,
    "displayId": "Q081",
    "domain": "SQL",
    "text": "A contient 7 lignes, B en contient 8. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "14",
      "8",
      "7",
      "15"
    ],
    "answer": 4,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 7 + 8."
  },
  {
    "id": 82,
    "displayId": "Q082",
    "domain": "SQL",
    "text": "Le stock vaut 2. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "7",
      "2",
      "10",
      "5"
    ],
    "answer": 1,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 83,
    "displayId": "Q083",
    "domain": "SQL",
    "text": "Que distingue le MLD du MCD ?",
    "choices": [
      "Le MCD définit les types SQL physiques",
      "Le MLD exige une marque de disque",
      "Les deux sont des sauvegardes",
      "Le MLD identifie relations et clés"
    ],
    "answer": 4,
    "explanation": "Le MCD exprime entités et cardinalités, puis le MLD traduit les relations et clés."
  },
  {
    "id": 84,
    "displayId": "Q084",
    "domain": "SQL",
    "text": "Une jointure interne par code relie 7 lignes de A et 10 lignes de B qui portent toutes le même code. Combien de paires ?",
    "choices": [
      "70",
      "7",
      "10",
      "17"
    ],
    "answer": 1,
    "explanation": "Chaque ligne de A correspond à chacune des 10 lignes de B : 7 × 10 = 70."
  },
  {
    "id": 85,
    "displayId": "Q085",
    "domain": "SQL",
    "text": "Quel test sélectionne les candidats sans dossier ?",
    "choices": [
      "EXISTS avec la même corrélation",
      "INNER JOIN sur leur ID",
      "NOT EXISTS avec sous-requête corrélée à l’ID du candidat",
      "COUNT(*) > 0 sur leurs dossiers"
    ],
    "answer": 3,
    "explanation": "NOT EXISTS est vrai si la sous-requête ne trouve aucun dossier du candidat courant."
  },
  {
    "id": 86,
    "displayId": "Q086",
    "domain": "SQL",
    "text": "Dans une association N:N avec une date propre au couple, où ranger la date ?",
    "choices": [
      "Dans une des deux tables au hasard",
      "Dans un index sans colonne",
      "Dans le nom de la FK",
      "Dans la table d’association"
    ],
    "answer": 4,
    "explanation": "La date dépend du couple de clés. La table d’association enregistre ce couple et ses attributs."
  },
  {
    "id": 87,
    "displayId": "Q087",
    "domain": "SQL",
    "text": "Que fait DISTINCT sur SELECT ville, quartier ?",
    "choices": [
      "Élimine les villes seules",
      "Regroupe tous les quartiers d’une ville",
      "Élimine les couples ville-quartier répétés",
      "Trie par quartier"
    ],
    "answer": 3,
    "explanation": "DISTINCT compare l’ensemble des colonnes projetées pour chaque ligne."
  },
  {
    "id": 88,
    "displayId": "Q088",
    "domain": "SQL",
    "text": "note contient 9, 9, 12, NULL. Que renvoie COUNT(DISTINCT note) ?",
    "choices": [
      "2",
      "3",
      "4",
      "0"
    ],
    "answer": 1,
    "explanation": "NULL est ignoré et 9 est compté une seule fois. Les valeurs distinctes comptées sont 9 et 12."
  },
  {
    "id": 89,
    "displayId": "Q089",
    "domain": "SQL",
    "text": "A contient 4 lignes, B en contient 5. Combien en renvoie SELECT id FROM A UNION ALL SELECT id FROM B ?",
    "choices": [
      "8",
      "4",
      "5",
      "9"
    ],
    "answer": 4,
    "explanation": "UNION ALL conserve toutes les occurrences. Le total vaut 4 + 5."
  },
  {
    "id": 90,
    "displayId": "Q090",
    "domain": "SQL",
    "text": "Avec les valeurs 7, 9, 14, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "16",
      "30",
      "14",
      "0"
    ],
    "answer": 2,
    "explanation": "SUM ignore NULL et additionne 7 + 9 + 14, soit 30."
  },
  {
    "id": 91,
    "displayId": "Q091",
    "domain": "SQL",
    "text": "Dans une relation Candidat–Dossier 1:N, où placer la FK ?",
    "choices": [
      "Dans Dossier",
      "Dans Candidat sous forme de liste d’IDs",
      "Dans aucune table",
      "Dans les deux tables obligatoirement"
    ],
    "answer": 1,
    "explanation": "Chaque dossier pointe vers un seul candidat. Plusieurs dossiers peuvent partager le même candidat_id."
  },
  {
    "id": 92,
    "displayId": "Q092",
    "domain": "SQL",
    "text": "COMMIT fait quoi ?",
    "choices": [
      "Annule la transaction",
      "Valide la transaction",
      "Bloque toutes les tables à vie",
      "Crée un point de sauvegarde"
    ],
    "answer": 2,
    "explanation": "COMMIT rend définitives les écritures de la transaction selon les garanties du moteur."
  },
  {
    "id": 93,
    "displayId": "Q093",
    "domain": "SQL",
    "text": "Les groupes A, B, C comptent 9, 10 et 11 dossiers. Quels groupes passent HAVING COUNT(*) > 9 ?",
    "choices": [
      "A et B",
      "A, B et C",
      "A seulement",
      "B et C"
    ],
    "answer": 4,
    "explanation": "A est exactement au seuil 9. Seuls B et C ont un total strictement supérieur."
  },
  {
    "id": 94,
    "displayId": "Q094",
    "domain": "SQL",
    "text": "Le stock vaut 7. Dans une transaction, UPDATE ajoute 5, SAVEPOINT s, UPDATE ajoute 3, ROLLBACK TO s, COMMIT. Quel stock final ?",
    "choices": [
      "15",
      "12",
      "7",
      "10"
    ],
    "answer": 2,
    "explanation": "L’ajout de 3 est postérieur à s et est annulé. COMMIT valide l’ajout de 5."
  },
  {
    "id": 95,
    "displayId": "Q095",
    "domain": "SQL",
    "text": "Avec les valeurs 8, 10, 15, NULL dans note, quel résultat pour SUM(note) ?",
    "choices": [
      "33",
      "18",
      "0",
      "15"
    ],
    "answer": 1,
    "explanation": "SUM ignore NULL et additionne 8 + 10 + 15, soit 33."
  },
  {
    "id": 96,
    "displayId": "Q096",
    "domain": "SQL",
    "text": "Produit.prix vaut 2, 4, 6, NULL. Que renvoie AVG(prix) ?",
    "choices": [
      "0",
      "2",
      "6",
      "4"
    ],
    "answer": 4,
    "explanation": "AVG ignore NULL. La moyenne de 2, 4 et 6 est 4."
  },
  {
    "id": 97,
    "displayId": "Q097",
    "domain": "WEB",
    "text": "En JavaScript, que donne [3, 4, 5].reduce((s,n) => s+n, 0) ?",
    "choices": [
      "9",
      "5",
      "0",
      "12"
    ],
    "answer": 4,
    "explanation": "L’accumulateur part de 0 et additionne 3, 4 puis 5."
  },
  {
    "id": 98,
    "displayId": "Q098",
    "domain": "WEB",
    "text": "En JavaScript, [3, 4, 5, 6].slice(1,3) renvoie quoi ?",
    "choices": [
      "[4, 5, 6]",
      "[5]",
      "[4, 5]",
      "[3, 4]"
    ],
    "answer": 3,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 4 et 5."
  },
  {
    "id": 99,
    "displayId": "Q099",
    "domain": "WEB",
    "text": "En JavaScript, que donne [5, 6, 7].reduce((s,n) => s+n, 0) ?",
    "choices": [
      "0",
      "7",
      "15",
      "18"
    ],
    "answer": 4,
    "explanation": "L’accumulateur part de 0 et additionne 5, 6 puis 7."
  },
  {
    "id": 100,
    "displayId": "Q100",
    "domain": "WEB",
    "text": "Que sélectionne document.querySelector si aucun élément ne correspond ?",
    "choices": [
      "Le body",
      "null",
      "undefined",
      "Un tableau vide"
    ],
    "answer": 2,
    "explanation": "null signifie qu’aucun élément n’a été trouvé."
  },
  {
    "id": 101,
    "displayId": "Q101",
    "domain": "WEB",
    "text": "En JavaScript, const t = [4, 5, 6]. Que contient t après t.splice(1,1,9) ?",
    "choices": [
      "[4, 5, 6]",
      "[5]",
      "[4, 9, 6]",
      "[4, 6]"
    ],
    "answer": 3,
    "explanation": "splice retire l’élément d’indice 1 et insère 9 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 102,
    "displayId": "Q102",
    "domain": "WEB",
    "text": "Quel élément référence une feuille CSS externe ?",
    "choices": [
      "style",
      "link",
      "script",
      "meta"
    ],
    "answer": 2,
    "explanation": "link avec rel=stylesheet et href relie la ressource externe."
  },
  {
    "id": 103,
    "displayId": "Q103",
    "domain": "WEB",
    "text": "Quelle commande Laravel liste les routes ?",
    "choices": [
      "npm run dev",
      "php artisan make:model",
      "php artisan route:list",
      "php artisan migrate:status"
    ],
    "answer": 3,
    "explanation": "route:list affiche les routes enregistrées et leurs méthodes."
  },
  {
    "id": 104,
    "displayId": "Q104",
    "domain": "WEB",
    "text": "Pour une création confirmée en HTTP, quel statut ?",
    "choices": [
      "404",
      "201",
      "204 uniquement",
      "500"
    ],
    "answer": 2,
    "explanation": "201 Created signale la création d’une ressource."
  },
  {
    "id": 105,
    "displayId": "Q105",
    "domain": "WEB",
    "text": "En JavaScript, [7, 8, 9, 10].slice(1,3) renvoie quoi ?",
    "choices": [
      "[8, 9, 10]",
      "[9]",
      "[8, 9]",
      "[7, 8]"
    ],
    "answer": 3,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 8 et 9."
  },
  {
    "id": 106,
    "displayId": "Q106",
    "domain": "WEB",
    "text": "Avec CSS content-box, width: 120px, padding horizontal de 10px par côté et bordure de 2px par côté, quelle largeur hors marge ?",
    "choices": [
      "144 px",
      "120 px",
      "132 px",
      "140 px"
    ],
    "answer": 1,
    "explanation": "La largeur de contenu vaut 120. On ajoute deux fois 10 px et deux fois 2 px."
  },
  {
    "id": 107,
    "displayId": "Q107",
    "domain": "WEB",
    "text": "Un input nommé et disabled est-il envoyé lors d’une soumission HTML native ?",
    "choices": [
      "Oui sous la clé disabled",
      "Non",
      "Oui seulement en POST",
      "Oui avec sa valeur"
    ],
    "answer": 2,
    "explanation": "Un contrôle désactivé ne contribue pas aux données de soumission."
  },
  {
    "id": 108,
    "displayId": "Q108",
    "domain": "WEB",
    "text": "En JavaScript, const t = [6, 7, 8]. Que contient t après t.splice(1,1,11) ?",
    "choices": [
      "[6, 7, 8]",
      "[6, 11, 8]",
      "[7]",
      "[6, 8]"
    ],
    "answer": 2,
    "explanation": "splice retire l’élément d’indice 1 et insère 11 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 109,
    "displayId": "Q109",
    "domain": "WEB",
    "text": "Quel événement suit les modifications utilisateur d’un champ texte pendant la saisie ?",
    "choices": [
      "load",
      "reset",
      "input",
      "resize"
    ],
    "answer": 3,
    "explanation": "input réagit aux modifications de valeur. change est lié à la validation du changement."
  },
  {
    "id": 110,
    "displayId": "Q110",
    "domain": "WEB",
    "text": "Que renvoie JSON.parse('{\"n\":3}').n ?",
    "choices": [
      "La chaîne JSON originale",
      "3",
      "Une fonction",
      "null"
    ],
    "answer": 2,
    "explanation": "JSON.parse construit un objet JavaScript et n est la valeur numérique 3."
  },
  {
    "id": 111,
    "displayId": "Q111",
    "domain": "WEB",
    "text": "Comment concatène-t-on deux chaînes en PHP ?",
    "choices": [
      "Avec +",
      "Avec ::",
      "Avec le point",
      "Avec &&"
    ],
    "answer": 3,
    "explanation": "Le point est l’opérateur PHP de concaténation."
  },
  {
    "id": 112,
    "displayId": "Q112",
    "domain": "WEB",
    "text": "En JavaScript, que donne [2, 3, 4].reduce((s,n) => s+n, 0) ?",
    "choices": [
      "9",
      "4",
      "0",
      "6"
    ],
    "answer": 1,
    "explanation": "L’accumulateur part de 0 et additionne 2, 3 puis 4."
  },
  {
    "id": 113,
    "displayId": "Q113",
    "domain": "WEB",
    "text": "En JavaScript, const t = [8, 9, 10]. Que contient t après t.splice(1,1,13) ?",
    "choices": [
      "[9]",
      "[8, 10]",
      "[8, 13, 10]",
      "[8, 9, 10]"
    ],
    "answer": 3,
    "explanation": "splice retire l’élément d’indice 1 et insère 13 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 114,
    "displayId": "Q114",
    "domain": "WEB",
    "text": "En JavaScript, [8, 9, 10, 11].slice(1,3) renvoie quoi ?",
    "choices": [
      "[10]",
      "[9, 10]",
      "[9, 10, 11]",
      "[8, 9]"
    ],
    "answer": 2,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 9 et 10."
  },
  {
    "id": 115,
    "displayId": "Q115",
    "domain": "WEB",
    "text": "En JavaScript, [5, 6, 7, 8].slice(1,3) renvoie quoi ?",
    "choices": [
      "[6, 7, 8]",
      "[7]",
      "[6, 7]",
      "[5, 6]"
    ],
    "answer": 3,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 6 et 7."
  },
  {
    "id": 116,
    "displayId": "Q116",
    "domain": "WEB",
    "text": "Dans PHP, que représente [[2,3],[4,5]] ?",
    "choices": [
      "Un tableau à clés texte explicites",
      "Un objet PHP",
      "Une chaîne JSON",
      "Un tableau indexé à deux niveaux"
    ],
    "answer": 4,
    "explanation": "Les clés implicites sont numériques et chaque ligne est un tableau."
  },
  {
    "id": 117,
    "displayId": "Q117",
    "domain": "WEB",
    "text": "Quelle méthode annule l’action par défaut d’un événement annulable ?",
    "choices": [
      "stopPropagation()",
      "stopImmediatePropagation()",
      "querySelector()",
      "preventDefault()"
    ],
    "answer": 4,
    "explanation": "preventDefault annule l’action, alors que stopPropagation agit sur le parcours de l’événement."
  },
  {
    "id": 118,
    "displayId": "Q118",
    "domain": "WEB",
    "text": "En JavaScript, [4, 5, 6, 7].slice(1,3) renvoie quoi ?",
    "choices": [
      "[6]",
      "[5, 6]",
      "[5, 6, 7]",
      "[4, 5]"
    ],
    "answer": 2,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 5 et 6."
  },
  {
    "id": 119,
    "displayId": "Q119",
    "domain": "WEB",
    "text": "Quelle méthode transforme chaque élément en gardant une position par élément ?",
    "choices": [
      "filter",
      "some",
      "find",
      "map"
    ],
    "answer": 4,
    "explanation": "map applique la fonction à chaque élément visité et produit les valeurs transformées."
  },
  {
    "id": 120,
    "displayId": "Q120",
    "domain": "WEB",
    "text": "Quelle méthode renvoie le premier élément qui satisfait un test ?",
    "choices": [
      "find",
      "every",
      "findIndex",
      "filter"
    ],
    "answer": 1,
    "explanation": "find donne l’élément. findIndex donne son indice et filter rassemble toutes les correspondances."
  },
  {
    "id": 121,
    "displayId": "Q121",
    "domain": "WEB",
    "text": "Avec $t = [[5, 6], [7, 8]], combien vaut $t[1][0] en PHP ?",
    "choices": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": 1,
    "explanation": "L’indice externe 1 choisit la seconde ligne. L’indice interne 0 sélectionne son premier élément."
  },
  {
    "id": 122,
    "displayId": "Q122",
    "domain": "WEB",
    "text": "En Flexbox, sur quel axe agit justify-content ?",
    "choices": [
      "L’axe z",
      "Toujours l’axe horizontal",
      "L’axe transversal",
      "L’axe principal"
    ],
    "answer": 4,
    "explanation": "flex-direction détermine l’axe principal et justify-content distribue l’espace sur cet axe."
  },
  {
    "id": 123,
    "displayId": "Q123",
    "domain": "WEB",
    "text": "Qu’associe for sur un label ?",
    "choices": [
      "L’id du contrôle",
      "Le type du formulaire",
      "La méthode HTTP",
      "Le nom de la feuille CSS"
    ],
    "answer": 1,
    "explanation": "Le navigateur identifie le champ par son id correspondant."
  },
  {
    "id": 124,
    "displayId": "Q124",
    "domain": "WEB",
    "text": "Pourquoi vérifier response.ok après fetch ?",
    "choices": [
      "JSON garantit la réussite",
      "Un statut HTTP d’erreur peut produire une promesse résolue",
      "fetch rejette toujours pour HTTP 404",
      "response.ok lance la requête"
    ],
    "answer": 2,
    "explanation": "Le rejet signale certaines erreurs de transport. response.ok vérifie la plage 200 à 299."
  },
  {
    "id": 125,
    "displayId": "Q125",
    "domain": "WEB",
    "text": "Avec CSS content-box, width: 150px, padding horizontal de 10px par côté et bordure de 2px par côté, quelle largeur hors marge ?",
    "choices": [
      "174 px",
      "150 px",
      "170 px",
      "162 px"
    ],
    "answer": 1,
    "explanation": "La largeur de contenu vaut 150. On ajoute deux fois 10 px et deux fois 2 px."
  },
  {
    "id": 126,
    "displayId": "Q126",
    "domain": "WEB",
    "text": "Avec CSS content-box, width: 210px, padding horizontal de 10px par côté et bordure de 2px par côté, quelle largeur hors marge ?",
    "choices": [
      "210 px",
      "234 px",
      "222 px",
      "230 px"
    ],
    "answer": 2,
    "explanation": "La largeur de contenu vaut 210. On ajoute deux fois 10 px et deux fois 2 px."
  },
  {
    "id": 127,
    "displayId": "Q127",
    "domain": "WEB",
    "text": "Quel sélecteur cible les enfants directs p de main ?",
    "choices": [
      "main + p",
      "main ~ p",
      "main.p",
      "main > p"
    ],
    "answer": 4,
    "explanation": "Le combinator > vise les enfants directs, alors que l’espace inclut les descendants."
  },
  {
    "id": 128,
    "displayId": "Q128",
    "domain": "WEB",
    "text": "Quel attribut fournit la clé envoyée par un champ de formulaire ?",
    "choices": [
      "name",
      "placeholder",
      "id",
      "class"
    ],
    "answer": 1,
    "explanation": "name devient la clé de la donnée. id sert notamment à cibler l’élément."
  },
  {
    "id": 129,
    "displayId": "Q129",
    "domain": "WEB",
    "text": "Quelle propriété définit les pistes de colonnes d’une grille ?",
    "choices": [
      "align-self",
      "font-size",
      "grid-template-columns",
      "flex-wrap"
    ],
    "answer": 3,
    "explanation": "grid-template-columns fixe la liste des pistes de colonnes."
  },
  {
    "id": 130,
    "displayId": "Q130",
    "domain": "WEB",
    "text": "En JavaScript, const t = [9, 10, 11]. Que contient t après t.splice(1,1,14) ?",
    "choices": [
      "[10]",
      "[9, 14, 11]",
      "[9, 11]",
      "[9, 10, 11]"
    ],
    "answer": 2,
    "explanation": "splice retire l’élément d’indice 1 et insère 14 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 131,
    "displayId": "Q131",
    "domain": "WEB",
    "text": "Quel élément intègre un document dans une page ?",
    "choices": [
      "label",
      "iframe",
      "header",
      "span"
    ],
    "answer": 2,
    "explanation": "iframe crée un contexte de navigation imbriqué."
  },
  {
    "id": 132,
    "displayId": "Q132",
    "domain": "WEB",
    "text": "En JavaScript, const t = [2, 3, 4]. Que contient t après t.splice(1,1,7) ?",
    "choices": [
      "[2, 3, 4]",
      "[2, 7, 4]",
      "[3]",
      "[2, 4]"
    ],
    "answer": 2,
    "explanation": "splice retire l’élément d’indice 1 et insère 7 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 133,
    "displayId": "Q133",
    "domain": "WEB",
    "text": "Que renvoie push après ajout réussi ?",
    "choices": [
      "Un booléen",
      "Le tableau d’origine",
      "La nouvelle longueur",
      "Le dernier élément"
    ],
    "answer": 3,
    "explanation": "push mute le tableau et renvoie sa longueur après insertion."
  },
  {
    "id": 134,
    "displayId": "Q134",
    "domain": "WEB",
    "text": "Quelle opération PDO lit la prochaine ligne ?",
    "choices": [
      "prepare()",
      "fetch()",
      "rollBack()",
      "fetchAll()"
    ],
    "answer": 2,
    "explanation": "fetch lit une ligne. fetchAll collecte toutes les lignes restantes."
  },
  {
    "id": 135,
    "displayId": "Q135",
    "domain": "WEB",
    "text": "Que vise event.currentTarget pendant l’écoute ?",
    "choices": [
      "Le nœud portant l’écouteur exécuté",
      "Le type de l’événement",
      "Toujours l’élément le plus profond",
      "L’URL courante"
    ],
    "answer": 1,
    "explanation": "currentTarget identifie le nœud qui traite l’événement, même si target est un descendant."
  },
  {
    "id": 136,
    "displayId": "Q136",
    "domain": "WEB",
    "text": "Avec $t = [[4, 5], [6, 7]], combien vaut $t[1][0] en PHP ?",
    "choices": [
      "5",
      "4",
      "6",
      "7"
    ],
    "answer": 3,
    "explanation": "L’indice externe 1 choisit la seconde ligne. L’indice interne 0 sélectionne son premier élément."
  },
  {
    "id": 137,
    "displayId": "Q137",
    "domain": "WEB",
    "text": "Avec $t = [[2, 3], [4, 5]], combien vaut $t[1][0] en PHP ?",
    "choices": [
      "2",
      "4",
      "5",
      "3"
    ],
    "answer": 2,
    "explanation": "L’indice externe 1 choisit la seconde ligne. L’indice interne 0 sélectionne son premier élément."
  },
  {
    "id": 138,
    "displayId": "Q138",
    "domain": "WEB",
    "text": "Avec CSS content-box, width: 90px, padding horizontal de 10px par côté et bordure de 2px par côté, quelle largeur hors marge ?",
    "choices": [
      "114 px",
      "102 px",
      "110 px",
      "90 px"
    ],
    "answer": 1,
    "explanation": "La largeur de contenu vaut 90. On ajoute deux fois 10 px et deux fois 2 px."
  },
  {
    "id": 139,
    "displayId": "Q139",
    "domain": "WEB",
    "text": "Quel composant MVC orchestre la requête ?",
    "choices": [
      "Vue",
      "Navigateur seul",
      "Feuille CSS",
      "Contrôleur"
    ],
    "answer": 4,
    "explanation": "Le contrôleur coordonne l’action et prépare la réponse."
  },
  {
    "id": 140,
    "displayId": "Q140",
    "domain": "WEB",
    "text": "Quel champ force le contrôle de présence avant soumission native ?",
    "choices": [
      "autocomplete",
      "placeholder",
      "autofocus",
      "required"
    ],
    "answer": 4,
    "explanation": "required demande une valeur compatible avant la soumission native."
  },
  {
    "id": 141,
    "displayId": "Q141",
    "domain": "WEB",
    "text": "En JavaScript, const t = [5, 6, 7]. Que contient t après t.splice(1,1,10) ?",
    "choices": [
      "[5, 6, 7]",
      "[5, 7]",
      "[6]",
      "[5, 10, 7]"
    ],
    "answer": 4,
    "explanation": "splice retire l’élément d’indice 1 et insère 10 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 142,
    "displayId": "Q142",
    "domain": "WEB",
    "text": "Quel usage peut avoir un cookie ?",
    "choices": [
      "Remplacer la base SQL",
      "Conserver une préférence de langue",
      "Exécuter directement une fonction serveur",
      "Rendre HTTP chiffré"
    ],
    "answer": 2,
    "explanation": "Une application peut relire une préférence transmise dans un cookie."
  },
  {
    "id": 143,
    "displayId": "Q143",
    "domain": "WEB",
    "text": "En JavaScript, [9, 10, 11, 12].slice(1,3) renvoie quoi ?",
    "choices": [
      "[10, 11]",
      "[10, 11, 12]",
      "[11]",
      "[9, 10]"
    ],
    "answer": 1,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 10 et 11."
  },
  {
    "id": 144,
    "displayId": "Q144",
    "domain": "WEB",
    "text": "En JavaScript, que donne [6, 7, 8].reduce((s,n) => s+n, 0) ?",
    "choices": [
      "18",
      "8",
      "0",
      "21"
    ],
    "answer": 4,
    "explanation": "L’accumulateur part de 0 et additionne 6, 7 puis 8."
  },
  {
    "id": 145,
    "displayId": "Q145",
    "domain": "WEB",
    "text": "En JavaScript, const t = [3, 4, 5]. Que contient t après t.splice(1,1,8) ?",
    "choices": [
      "[4]",
      "[3, 5]",
      "[3, 8, 5]",
      "[3, 4, 5]"
    ],
    "answer": 3,
    "explanation": "splice retire l’élément d’indice 1 et insère 8 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 146,
    "displayId": "Q146",
    "domain": "WEB",
    "text": "En JavaScript, que donne [4, 5, 6].reduce((s,n) => s+n, 0) ?",
    "choices": [
      "12",
      "0",
      "6",
      "15"
    ],
    "answer": 4,
    "explanation": "L’accumulateur part de 0 et additionne 4, 5 puis 6."
  },
  {
    "id": 147,
    "displayId": "Q147",
    "domain": "WEB",
    "text": "Quel attribut montre un indice dans un champ vide ?",
    "choices": [
      "value",
      "method",
      "required",
      "placeholder"
    ],
    "answer": 4,
    "explanation": "placeholder affiche une indication. Il ne définit pas la valeur saisie."
  },
  {
    "id": 148,
    "displayId": "Q148",
    "domain": "WEB",
    "text": "Avec CSS content-box, width: 60px, padding horizontal de 10px par côté et bordure de 2px par côté, quelle largeur hors marge ?",
    "choices": [
      "72 px",
      "84 px",
      "80 px",
      "60 px"
    ],
    "answer": 2,
    "explanation": "La largeur de contenu vaut 60. On ajoute deux fois 10 px et deux fois 2 px."
  },
  {
    "id": 149,
    "displayId": "Q149",
    "domain": "WEB",
    "text": "À quoi sert session_start() ?",
    "choices": [
      "Compiler JavaScript",
      "Démarrer ou reprendre une session PHP",
      "Vider le cookie DNS",
      "Supprimer toutes les sessions"
    ],
    "answer": 2,
    "explanation": "PHP ouvre l’état de session correspondant ou en crée un selon la configuration."
  },
  {
    "id": 150,
    "displayId": "Q150",
    "domain": "WEB",
    "text": "Avec $t = [[7, 8], [9, 10]], combien vaut $t[1][0] en PHP ?",
    "choices": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": 1,
    "explanation": "L’indice externe 1 choisit la seconde ligne. L’indice interne 0 sélectionne son premier élément."
  },
  {
    "id": 151,
    "displayId": "Q151",
    "domain": "WEB",
    "text": "En JavaScript, que donne [7, 8, 9].reduce((s,n) => s+n, 0) ?",
    "choices": [
      "21",
      "0",
      "24",
      "9"
    ],
    "answer": 3,
    "explanation": "L’accumulateur part de 0 et additionne 7, 8 puis 9."
  },
  {
    "id": 152,
    "displayId": "Q152",
    "domain": "WEB",
    "text": "En JavaScript, [2, 3, 4, 5].slice(1,3) renvoie quoi ?",
    "choices": [
      "[3, 4]",
      "[2, 3]",
      "[4]",
      "[3, 4, 5]"
    ],
    "answer": 1,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 3 et 4."
  },
  {
    "id": 153,
    "displayId": "Q153",
    "domain": "WEB",
    "text": "Avec $t = [[3, 4], [5, 6]], combien vaut $t[1][0] en PHP ?",
    "choices": [
      "4",
      "3",
      "6",
      "5"
    ],
    "answer": 4,
    "explanation": "L’indice externe 1 choisit la seconde ligne. L’indice interne 0 sélectionne son premier élément."
  },
  {
    "id": 154,
    "displayId": "Q154",
    "domain": "WEB",
    "text": "Quelle comparaison JavaScript est vraie ?",
    "choices": [
      "null === undefined",
      "0 === \"0\"",
      "false === 0",
      "0 == \"0\""
    ],
    "answer": 4,
    "explanation": "L’égalité non stricte convertit ici la chaîne en nombre. L’égalité stricte distingue les types."
  },
  {
    "id": 155,
    "displayId": "Q155",
    "domain": "WEB",
    "text": "Quel choix permet un groupe exclusif dans un formulaire ?",
    "choices": [
      "Des checkbox de même classe",
      "Un input type text",
      "Des radios de même name dans le même groupe",
      "Deux boutons submit"
    ],
    "answer": 3,
    "explanation": "Les radios du même groupe imposent une seule sélection."
  },
  {
    "id": 156,
    "displayId": "Q156",
    "domain": "WEB",
    "text": "En JavaScript, const t = [7, 8, 9]. Que contient t après t.splice(1,1,12) ?",
    "choices": [
      "[7, 8, 9]",
      "[7, 12, 9]",
      "[8]",
      "[7, 9]"
    ],
    "answer": 2,
    "explanation": "splice retire l’élément d’indice 1 et insère 12 à sa place. La valeur retournée est le tableau des éléments retirés."
  },
  {
    "id": 157,
    "displayId": "Q157",
    "domain": "WEB",
    "text": "Quelle commande Vite prépare le build de production du modèle standard ?",
    "choices": [
      "npm run dev",
      "npm run build",
      "npm ci",
      "npm run preview"
    ],
    "answer": 2,
    "explanation": "Le script build produit les fichiers compilés. preview sert à examiner ce résultat."
  },
  {
    "id": 158,
    "displayId": "Q158",
    "domain": "WEB",
    "text": "Quel sélecteur cible un champ coché ?",
    "choices": [
      "input::placeholder",
      "input:checked",
      "input:root",
      "input::before"
    ],
    "answer": 2,
    "explanation": ":checked est une pseudo-classe d’état pour les contrôles concernés."
  },
  {
    "id": 159,
    "displayId": "Q159",
    "domain": "WEB",
    "text": "Quel est le résultat de [2,10,1].sort() ?",
    "choices": [
      "[1,10,2]",
      "[2,10,1]",
      "Une erreur",
      "[1,2,10]"
    ],
    "answer": 1,
    "explanation": "Par défaut, sort compare les représentations textuelles. Un comparateur numérique change l’ordre."
  },
  {
    "id": 160,
    "displayId": "Q160",
    "domain": "WEB",
    "text": "Quelle méthode HTTP vise une modification partielle ?",
    "choices": [
      "OPTIONS",
      "GET",
      "PATCH",
      "HEAD"
    ],
    "answer": 3,
    "explanation": "PATCH applique une modification partielle à la ressource."
  },
  {
    "id": 161,
    "displayId": "Q161",
    "domain": "WEB",
    "text": "Avec $t = [[6, 7], [8, 9]], combien vaut $t[1][0] en PHP ?",
    "choices": [
      "8",
      "7",
      "9",
      "6"
    ],
    "answer": 1,
    "explanation": "L’indice externe 1 choisit la seconde ligne. L’indice interne 0 sélectionne son premier élément."
  },
  {
    "id": 162,
    "displayId": "Q162",
    "domain": "WEB",
    "text": "Quelle affectation est possible après const a = [] ?",
    "choices": [
      "a = [4]",
      "a = a.slice()",
      "a.push(4)",
      "a = null"
    ],
    "answer": 3,
    "explanation": "const interdit de réassigner le nom. Il laisse possible la mutation du tableau référencé."
  },
  {
    "id": 163,
    "displayId": "Q163",
    "domain": "WEB",
    "text": "En React, quel outil stocke un état local ?",
    "choices": [
      "useState",
      "JSON.parse",
      "className",
      "key"
    ],
    "answer": 1,
    "explanation": "useState renvoie la valeur d’état et son setter."
  },
  {
    "id": 164,
    "displayId": "Q164",
    "domain": "WEB",
    "text": "Avec CSS content-box, width: 180px, padding horizontal de 10px par côté et bordure de 2px par côté, quelle largeur hors marge ?",
    "choices": [
      "200 px",
      "192 px",
      "180 px",
      "204 px"
    ],
    "answer": 4,
    "explanation": "La largeur de contenu vaut 180. On ajoute deux fois 10 px et deux fois 2 px."
  },
  {
    "id": 165,
    "displayId": "Q165",
    "domain": "WEB",
    "text": "Pourquoi utiliser une key stable dans une liste React ?",
    "choices": [
      "Déclencher HTTP",
      "Chiffrer les éléments",
      "Identifier un élément parmi ses frères entre les rendus",
      "Réécrire les props du parent"
    ],
    "answer": 3,
    "explanation": "React utilise la clé pour associer les éléments d’un rendu à l’autre."
  },
  {
    "id": 166,
    "displayId": "Q166",
    "domain": "WEB",
    "text": "En JavaScript, [6, 7, 8, 9].slice(1,3) renvoie quoi ?",
    "choices": [
      "[6, 7]",
      "[7, 8, 9]",
      "[7, 8]",
      "[8]"
    ],
    "answer": 3,
    "explanation": "slice inclut l’indice 1 et exclut 3. Les indices 1 et 2 donnent 7 et 8."
  },
  {
    "id": 167,
    "displayId": "Q167",
    "domain": "POO",
    "text": "Que compare == entre deux objets String en Java ?",
    "choices": [
      "Leur longueur",
      "Le contenu systématiquement",
      "Leur ordre alphabétique",
      "Leurs références"
    ],
    "answer": 4,
    "explanation": "== teste si les références désignent le même objet. equals compare le contenu pour String."
  },
  {
    "id": 168,
    "displayId": "Q168",
    "domain": "POO",
    "text": "Quelle classe est la racine des classes Java ?",
    "choices": [
      "String",
      "Class",
      "System",
      "Object"
    ],
    "answer": 4,
    "explanation": "Toute classe Java autre que Object hérite directement ou indirectement de Object."
  },
  {
    "id": 169,
    "displayId": "Q169",
    "domain": "POO",
    "text": "Quel mot-clé Java relie une classe à une interface ?",
    "choices": [
      "extends pour une classe",
      "throw",
      "imports",
      "implements"
    ],
    "answer": 4,
    "explanation": "implements déclare que la classe réalise le contrat de l’interface."
  },
  {
    "id": 170,
    "displayId": "Q170",
    "domain": "POO",
    "text": "En Java, int a=7; une méthode void f(int n) fait n+=2. Après f(a), combien vaut a ?",
    "choices": [
      "7",
      "2",
      "9",
      "5"
    ],
    "answer": 1,
    "explanation": "Le paramètre primitif n reçoit une copie. L’affectation dans f laisse a à 7."
  },
  {
    "id": 171,
    "displayId": "Q171",
    "domain": "POO",
    "text": "En Java, int x=3; int y=++x; Que vaut y ?",
    "choices": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": 2,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 4."
  },
  {
    "id": 172,
    "displayId": "Q172",
    "domain": "POO",
    "text": "En Java, int x=3; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "4 et 3",
      "3 et 4",
      "3 et 3",
      "4 et 4"
    ],
    "answer": 1,
    "explanation": "La post-incrémentation fournit 3 à y puis fait passer x à 4."
  },
  {
    "id": 173,
    "displayId": "Q173",
    "domain": "POO",
    "text": "Dans A x = new B(), avec B héritant de A et redéfinissant f(), quelle méthode d’instance est appelée par x.f() ?",
    "choices": [
      "Aucune",
      "f()",
      "Toujours A.f()",
      "Les deux automatiquement"
    ],
    "answer": 2,
    "explanation": "La liaison dynamique utilise la classe réelle de l’objet pour une méthode d’instance redéfinie."
  },
  {
    "id": 174,
    "displayId": "Q174",
    "domain": "POO",
    "text": "En Java, int x=4; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "5 et 5",
      "4 et 4",
      "5 et 4",
      "4 et 5"
    ],
    "answer": 3,
    "explanation": "La post-incrémentation fournit 4 à y puis fait passer x à 5."
  },
  {
    "id": 175,
    "displayId": "Q175",
    "domain": "POO",
    "text": "Dans une méthode Java, affecter un autre objet à un paramètre référence change-t-il la variable référence de l’appelant ?",
    "choices": [
      "Oui si l’objet est public",
      "Oui systématiquement",
      "Oui si la méthode est statique",
      "Non"
    ],
    "answer": 4,
    "explanation": "Java transmet la référence par valeur. Réaffecter la copie locale ne réaffecte pas la variable de l’appelant."
  },
  {
    "id": 176,
    "displayId": "Q176",
    "domain": "POO",
    "text": "En Java, int x=5; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "5 et 6",
      "6 et 5",
      "5 et 5",
      "6 et 6"
    ],
    "answer": 2,
    "explanation": "La post-incrémentation fournit 5 à y puis fait passer x à 6."
  },
  {
    "id": 177,
    "displayId": "Q177",
    "domain": "POO",
    "text": "En Java, int x=8; int y=++x; Que vaut y ?",
    "choices": [
      "10",
      "8",
      "9",
      "7"
    ],
    "answer": 3,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 9."
  },
  {
    "id": 178,
    "displayId": "Q178",
    "domain": "POO",
    "text": "En Java, int a=8; une méthode void f(int n) fait n+=2. Après f(a), combien vaut a ?",
    "choices": [
      "10",
      "6",
      "2",
      "8"
    ],
    "answer": 4,
    "explanation": "Le paramètre primitif n reçoit une copie. L’affectation dans f laisse a à 8."
  },
  {
    "id": 179,
    "displayId": "Q179",
    "domain": "POO",
    "text": "Dans quel cas une classe du même package accède-t-elle à un membre protected via une instance accessible ?",
    "choices": [
      "Jamais",
      "Uniquement si elle est sous-classe",
      "Uniquement si le membre est static",
      "Même sans héritage"
    ],
    "answer": 4,
    "explanation": "En Java, protected autorise aussi l’accès depuis le package de déclaration."
  },
  {
    "id": 180,
    "displayId": "Q180",
    "domain": "POO",
    "text": "Quel outil exécute le bytecode Java ?",
    "choices": [
      "javac",
      "Git",
      "JVM",
      "Javadoc"
    ],
    "answer": 3,
    "explanation": "javac compile le source en bytecode, que la JVM charge et exécute."
  },
  {
    "id": 181,
    "displayId": "Q181",
    "domain": "POO",
    "text": "En Java, int x=4; int y=++x; Que vaut y ?",
    "choices": [
      "6",
      "4",
      "3",
      "5"
    ],
    "answer": 4,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 5."
  },
  {
    "id": 182,
    "displayId": "Q182",
    "domain": "POO",
    "text": "En Java, int x=6; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "7 et 6",
      "6 et 7",
      "6 et 6",
      "7 et 7"
    ],
    "answer": 1,
    "explanation": "La post-incrémentation fournit 6 à y puis fait passer x à 7."
  },
  {
    "id": 183,
    "displayId": "Q183",
    "domain": "POO",
    "text": "Quel bloc exécute le nettoyage à la sortie normale de try ou après une exception ?",
    "choices": [
      "throw",
      "finally",
      "import",
      "throws"
    ],
    "answer": 2,
    "explanation": "finally s’exécute lors de la sortie du bloc dans le déroulement ordinaire. Un arrêt brutal de la JVM peut l’empêcher."
  },
  {
    "id": 184,
    "displayId": "Q184",
    "domain": "POO",
    "text": "En Java, int a=6; une méthode void f(int n) fait n+=2. Après f(a), combien vaut a ?",
    "choices": [
      "4",
      "8",
      "2",
      "6"
    ],
    "answer": 4,
    "explanation": "Le paramètre primitif n reçoit une copie. L’affectation dans f laisse a à 6."
  },
  {
    "id": 185,
    "displayId": "Q185",
    "domain": "POO",
    "text": "En Java, int x=7; int y=++x; Que vaut y ?",
    "choices": [
      "9",
      "6",
      "7",
      "8"
    ],
    "answer": 4,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 8."
  },
  {
    "id": 186,
    "displayId": "Q186",
    "domain": "POO",
    "text": "En Java, int x=9; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "10 et 9",
      "10 et 10",
      "9 et 10",
      "9 et 9"
    ],
    "answer": 1,
    "explanation": "La post-incrémentation fournit 9 à y puis fait passer x à 10."
  },
  {
    "id": 187,
    "displayId": "Q187",
    "domain": "POO",
    "text": "Quelle collection élimine les doublons selon son contrat ?",
    "choices": [
      "List",
      "StringBuilder",
      "ArrayList",
      "Set"
    ],
    "answer": 4,
    "explanation": "Un Set n’admet pas de doublons au sens de son contrat. Une liste peut accepter plusieurs occurrences."
  },
  {
    "id": 188,
    "displayId": "Q188",
    "domain": "POO",
    "text": "Quelle différence entre surcharge et redéfinition ?",
    "choices": [
      "Les deux imposent une nouvelle classe",
      "La surcharge modifie seulement le type de retour",
      "La surcharge change la signature et la redéfinition remplace un comportement hérité",
      "La redéfinition interdit le polymorphisme"
    ],
    "answer": 3,
    "explanation": "Deux surcharges se distinguent notamment par leurs paramètres. Une redéfinition fournit une nouvelle implémentation d’une méthode compatible héritée."
  },
  {
    "id": 189,
    "displayId": "Q189",
    "domain": "POO",
    "text": "En Java, int x=7; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "8 et 8",
      "8 et 7",
      "7 et 8",
      "7 et 7"
    ],
    "answer": 2,
    "explanation": "La post-incrémentation fournit 7 à y puis fait passer x à 8."
  },
  {
    "id": 190,
    "displayId": "Q190",
    "domain": "POO",
    "text": "Que signifie final pour une référence Java locale initialisée ?",
    "choices": [
      "La référence ne peut pas être réassignée",
      "La référence devient publique",
      "L’objet est supprimé après lecture",
      "L’objet devient toujours immuable"
    ],
    "answer": 1,
    "explanation": "final empêche la réaffectation de la variable. La mutabilité de l’objet dépend de sa classe."
  },
  {
    "id": 191,
    "displayId": "Q191",
    "domain": "POO",
    "text": "En Java, int a=5; une méthode void f(int n) fait n+=2. Après f(a), combien vaut a ?",
    "choices": [
      "3",
      "2",
      "7",
      "5"
    ],
    "answer": 4,
    "explanation": "Le paramètre primitif n reçoit une copie. L’affectation dans f laisse a à 5."
  },
  {
    "id": 192,
    "displayId": "Q192",
    "domain": "POO",
    "text": "En Java, int x=6; int y=++x; Que vaut y ?",
    "choices": [
      "8",
      "5",
      "7",
      "6"
    ],
    "answer": 3,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 7."
  },
  {
    "id": 193,
    "displayId": "Q193",
    "domain": "POO",
    "text": "En Java, int a=4; une méthode void f(int n) fait n+=2. Après f(a), combien vaut a ?",
    "choices": [
      "4",
      "2",
      "7",
      "6"
    ],
    "answer": 1,
    "explanation": "Le paramètre primitif n reçoit une copie. L’affectation dans f laisse a à 4."
  },
  {
    "id": 194,
    "displayId": "Q194",
    "domain": "POO",
    "text": "En Java, int a=3; une méthode void f(int n) fait n+=2. Après f(a), combien vaut a ?",
    "choices": [
      "5",
      "1",
      "3",
      "2"
    ],
    "answer": 3,
    "explanation": "Le paramètre primitif n reçoit une copie. L’affectation dans f laisse a à 3."
  },
  {
    "id": 195,
    "displayId": "Q195",
    "domain": "POO",
    "text": "En Java, int x=5; int y=++x; Que vaut y ?",
    "choices": [
      "6",
      "4",
      "7",
      "5"
    ],
    "answer": 1,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 6."
  },
  {
    "id": 196,
    "displayId": "Q196",
    "domain": "POO",
    "text": "En C++, quelle syntaxe déclare une référence à un entier ?",
    "choices": [
      "int ref = n;",
      "int* ref = &n;",
      "int[] ref = n;",
      "int& ref = n;"
    ],
    "answer": 4,
    "explanation": "int& désigne une référence. int* désigne un pointeur et int seul copie la valeur."
  },
  {
    "id": 197,
    "displayId": "Q197",
    "domain": "POO",
    "text": "Quelle propriété caractérise une classe abstraite Java ?",
    "choices": [
      "Toutes ses méthodes sont statiques",
      "Elle ne peut pas avoir de constructeur",
      "Elle ne peut pas contenir de champs",
      "Elle ne peut pas être instanciée directement"
    ],
    "answer": 4,
    "explanation": "Une sous-classe concrète peut appeler son constructeur. La classe abstraite peut posséder des champs et méthodes concrètes."
  },
  {
    "id": 198,
    "displayId": "Q198",
    "domain": "POO",
    "text": "En Java, int x=8; int y=x++; Que valent x et y ensuite ?",
    "choices": [
      "8 et 9",
      "9 et 9",
      "9 et 8",
      "8 et 8"
    ],
    "answer": 3,
    "explanation": "La post-incrémentation fournit 8 à y puis fait passer x à 9."
  },
  {
    "id": 199,
    "displayId": "Q199",
    "domain": "POO",
    "text": "Comment s’appelle un constructeur Java ?",
    "choices": [
      "Comme main",
      "Toujours init",
      "Avec void obligatoire",
      "Comme sa classe, sans type de retour"
    ],
    "answer": 4,
    "explanation": "La syntaxe d’un constructeur reprend le nom de classe et ne déclare aucun retour."
  },
  {
    "id": 200,
    "displayId": "Q200",
    "domain": "POO",
    "text": "En Java, int x=9; int y=++x; Que vaut y ?",
    "choices": [
      "9",
      "11",
      "10",
      "8"
    ],
    "answer": 3,
    "explanation": "La pré-incrémentation augmente x avant de produire la valeur. y reçoit 10."
  },
  {
    "id": 201,
    "displayId": "Q201",
    "domain": "POO",
    "text": "Quelle déclaration réduit l’accès direct à un attribut ?",
    "choices": [
      "extends",
      "import",
      "public",
      "private"
    ],
    "answer": 4,
    "explanation": "private restreint l’accès et permet de contrôler la modification par des méthodes."
  },
  {
    "id": 202,
    "displayId": "Q202",
    "domain": "POO",
    "text": "Quel mot-clé appelle le constructeur de la superclasse en Java ?",
    "choices": [
      "super(...)",
      "this(...) vers la superclasse",
      "new Object systématiquement",
      "extends(...)"
    ],
    "answer": 1,
    "explanation": "super appelle un constructeur du parent. this(...) appelle un autre constructeur de la même classe."
  },
  {
    "id": 203,
    "displayId": "Q203",
    "domain": "POO",
    "text": "Quelle collection associe une valeur à chaque clé ?",
    "choices": [
      "Queue uniquement",
      "Map",
      "Set",
      "String"
    ],
    "answer": 2,
    "explanation": "Une Map associe des clés à des valeurs. Une nouvelle valeur pour une clé remplace normalement l’ancienne association."
  },
  {
    "id": 204,
    "displayId": "Q204",
    "domain": "POO",
    "text": "Que doit généralement faire une méthode avec une IOException susceptible de sortir ?",
    "choices": [
      "La déclarer ou la traiter",
      "L’ignorer obligatoirement",
      "La faire hériter de RuntimeException",
      "La mettre dans import"
    ],
    "answer": 1,
    "explanation": "IOException est une exception vérifiée. Le compilateur contrôle la capture ou la déclaration."
  },
  {
    "id": 205,
    "displayId": "Q205",
    "domain": "SYS",
    "text": "Quel réseau contient 192.168.4.82/26 ?",
    "choices": [
      "192.168.4.128",
      "192.168.4.0",
      "192.168.4.64",
      "192.168.4.82"
    ],
    "answer": 3,
    "explanation": "Un /26 crée des blocs de taille 64. 82 est dans 64–127 et l’adresse réseau se termine donc par 64."
  },
  {
    "id": 206,
    "displayId": "Q206",
    "domain": "SYS",
    "text": "Quel réseau contient 192.168.6.90/26 ?",
    "choices": [
      "192.168.6.90",
      "192.168.6.64",
      "192.168.6.0",
      "192.168.6.128"
    ],
    "answer": 2,
    "explanation": "Un /26 crée des blocs de taille 64. 90 est dans 64–127 et l’adresse réseau se termine donc par 64."
  },
  {
    "id": 207,
    "displayId": "Q207",
    "domain": "SYS",
    "text": "Quelle propriété TCP fournit à l’application ?",
    "choices": [
      "Des datagrammes sans connexion",
      "Une adresse MAC permanente",
      "Un flux d’octets ordonné et fiable",
      "Le chiffrement de tout le trafic"
    ],
    "answer": 3,
    "explanation": "TCP garantit l’ordre du flux et gère pertes et retransmissions. Le chiffrement relève d’un autre mécanisme."
  },
  {
    "id": 208,
    "displayId": "Q208",
    "domain": "SYS",
    "text": "Combien d’adresses hôtes utilisables dans un sous-réseau IPv4 usuel /27 ?",
    "choices": [
      "31",
      "62",
      "32",
      "30"
    ],
    "answer": 4,
    "explanation": "Il reste 5 bits d’hôte, soit 32 adresses. Retirer l’adresse réseau et la diffusion donne 30."
  },
  {
    "id": 209,
    "displayId": "Q209",
    "domain": "SYS",
    "text": "Quel enregistrement DNS indique une IPv6 ?",
    "choices": [
      "AAAA",
      "MX",
      "A",
      "TXT"
    ],
    "answer": 1,
    "explanation": "AAAA fournit une adresse IPv6. A fournit une adresse IPv4."
  },
  {
    "id": 210,
    "displayId": "Q210",
    "domain": "SYS",
    "text": "Quelle couche OSI route les paquets IP ?",
    "choices": [
      "Physique",
      "Présentation",
      "Session",
      "Réseau"
    ],
    "answer": 4,
    "explanation": "L’adressage logique et l’acheminement IP relèvent de la couche réseau."
  },
  {
    "id": 211,
    "displayId": "Q211",
    "domain": "SYS",
    "text": "Combien d’adresses hôtes utilisables dans un sous-réseau IPv4 usuel /26 ?",
    "choices": [
      "63",
      "126",
      "62",
      "64"
    ],
    "answer": 3,
    "explanation": "Il reste 6 bits d’hôte, soit 64 adresses. Retirer l’adresse réseau et la diffusion donne 62."
  },
  {
    "id": 212,
    "displayId": "Q212",
    "domain": "SYS",
    "text": "À quoi sert une table des pages ?",
    "choices": [
      "Associer des pages virtuelles à des cadres physiques et leurs droits",
      "Indexer des sites Web",
      "Attribuer des ports TCP",
      "Enregistrer des fichiers JPEG"
    ],
    "answer": 1,
    "explanation": "La traduction d’adresses s’appuie sur des structures décrivant les pages virtuelles."
  },
  {
    "id": 213,
    "displayId": "Q213",
    "domain": "SYS",
    "text": "Sous Linux, quelle commande filtre des lignes par motif ?",
    "choices": [
      "grep",
      "mkdir",
      "chmod",
      "pwd"
    ],
    "answer": 1,
    "explanation": "grep sélectionne les lignes correspondant au motif fourni."
  },
  {
    "id": 214,
    "displayId": "Q214",
    "domain": "SYS",
    "text": "Combien d’adresses hôtes utilisables dans un sous-réseau IPv4 usuel /24 ?",
    "choices": [
      "254",
      "255",
      "510",
      "256"
    ],
    "answer": 1,
    "explanation": "Il reste 8 bits d’hôte, soit 256 adresses. Retirer l’adresse réseau et la diffusion donne 254."
  },
  {
    "id": 215,
    "displayId": "Q215",
    "domain": "SYS",
    "text": "Combien de bits dans une adresse MAC Ethernet usuelle ?",
    "choices": [
      "128",
      "32",
      "64",
      "48"
    ],
    "answer": 4,
    "explanation": "Une adresse MAC Ethernet standard comporte 6 octets, soit 48 bits."
  },
  {
    "id": 216,
    "displayId": "Q216",
    "domain": "SYS",
    "text": "Quelle méthode sépare les valeurs du texte SQL ?",
    "choices": [
      "Concaténation d’une chaîne libre",
      "Base64",
      "Masquer le bouton",
      "Requête préparée avec paramètres"
    ],
    "answer": 4,
    "explanation": "Les paramètres transmettent les valeurs séparément du modèle SQL. La validation et le moindre privilège complètent la défense."
  },
  {
    "id": 217,
    "displayId": "Q217",
    "domain": "SYS",
    "text": "Quel service attribue un bail IPv4 et peut fournir une passerelle ?",
    "choices": [
      "SSH",
      "DNS",
      "SMTP",
      "DHCP"
    ],
    "answer": 4,
    "explanation": "DHCP peut communiquer adresse, masque, passerelle et autres paramètres."
  },
  {
    "id": 218,
    "displayId": "Q218",
    "domain": "SYS",
    "text": "Quel réseau contient 192.168.3.78/26 ?",
    "choices": [
      "192.168.3.128",
      "192.168.3.0",
      "192.168.3.64",
      "192.168.3.78"
    ],
    "answer": 3,
    "explanation": "Un /26 crée des blocs de taille 64. 78 est dans 64–127 et l’adresse réseau se termine donc par 64."
  },
  {
    "id": 219,
    "displayId": "Q219",
    "domain": "SYS",
    "text": "Quel réseau contient 192.168.2.74/26 ?",
    "choices": [
      "192.168.2.74",
      "192.168.2.128",
      "192.168.2.0",
      "192.168.2.64"
    ],
    "answer": 4,
    "explanation": "Un /26 crée des blocs de taille 64. 74 est dans 64–127 et l’adresse réseau se termine donc par 64."
  },
  {
    "id": 220,
    "displayId": "Q220",
    "domain": "SYS",
    "text": "Combien d’adresses hôtes utilisables dans un sous-réseau IPv4 usuel /29 ?",
    "choices": [
      "6",
      "7",
      "8",
      "14"
    ],
    "answer": 1,
    "explanation": "Il reste 3 bits d’hôte, soit 8 adresses. Retirer l’adresse réseau et la diffusion donne 6."
  },
  {
    "id": 221,
    "displayId": "Q221",
    "domain": "SYS",
    "text": "Que partage généralement un groupe de threads du même processus ?",
    "choices": [
      "Le tas",
      "Les registres d’exécution",
      "La pile de chaque thread",
      "Le compteur ordinal"
    ],
    "answer": 1,
    "explanation": "Les threads partagent l’espace mémoire du processus mais gardent leur propre pile et leur contexte."
  },
  {
    "id": 222,
    "displayId": "Q222",
    "domain": "SYS",
    "text": "Quel mécanisme vérifie qu’un utilisateur identifié peut ouvrir un dossier précis ?",
    "choices": [
      "L’authentification",
      "L’autorisation",
      "Le hachage",
      "Le DNS"
    ],
    "answer": 2,
    "explanation": "L’autorisation vérifie le droit sur une ressource et une action après identification."
  },
  {
    "id": 223,
    "displayId": "Q223",
    "domain": "SYS",
    "text": "Quelle opération garantit la confidentialité avec une clé ?",
    "choices": [
      "La compression",
      "L’encodage Base64",
      "Le hachage seul",
      "Le chiffrement"
    ],
    "answer": 4,
    "explanation": "Le chiffrement protège la lecture du contenu. L’encodage modifie seulement sa représentation."
  },
  {
    "id": 224,
    "displayId": "Q224",
    "domain": "SYS",
    "text": "Quel protocole est utilisé par ping ?",
    "choices": [
      "HTTP",
      "FTP",
      "SMTP",
      "ICMP"
    ],
    "answer": 4,
    "explanation": "ping classique envoie des requêtes ICMP Echo."
  },
  {
    "id": 225,
    "displayId": "Q225",
    "domain": "SYS",
    "text": "Quel réseau contient 192.168.1.70/26 ?",
    "choices": [
      "192.168.1.128",
      "192.168.1.70",
      "192.168.1.64",
      "192.168.1.0"
    ],
    "answer": 3,
    "explanation": "Un /26 crée des blocs de taille 64. 70 est dans 64–127 et l’adresse réseau se termine donc par 64."
  },
  {
    "id": 226,
    "displayId": "Q226",
    "domain": "SYS",
    "text": "Combien d’adresses hôtes utilisables dans un sous-réseau IPv4 usuel /25 ?",
    "choices": [
      "127",
      "254",
      "128",
      "126"
    ],
    "answer": 4,
    "explanation": "Il reste 7 bits d’hôte, soit 128 adresses. Retirer l’adresse réseau et la diffusion donne 126."
  },
  {
    "id": 227,
    "displayId": "Q227",
    "domain": "SYS",
    "text": "Quel choix DOM affiche une donnée comme texte ?",
    "choices": [
      "document.write",
      "textContent",
      "innerHTML",
      "eval"
    ],
    "answer": 2,
    "explanation": "textContent insère un texte sans interpréter ses caractères comme du HTML."
  },
  {
    "id": 228,
    "displayId": "Q228",
    "domain": "SYS",
    "text": "Sous CMD, quel outil affiche le détail de la configuration IP ?",
    "choices": [
      "ipconfig /all",
      "sc query",
      "tasklist",
      "dir /a"
    ],
    "answer": 1,
    "explanation": "ipconfig /all affiche notamment adresses, passerelles et serveurs DNS configurés."
  },
  {
    "id": 229,
    "displayId": "Q229",
    "domain": "SYS",
    "text": "Quelle commande Linux affiche l’espace des systèmes de fichiers ?",
    "choices": [
      "whoami",
      "head -n 5",
      "du -sh",
      "df -h"
    ],
    "answer": 4,
    "explanation": "df présente l’espace du système de fichiers. du estime l’espace occupé par un arbre de fichiers."
  },
  {
    "id": 230,
    "displayId": "Q230",
    "domain": "SYS",
    "text": "Quel port est associé par défaut à HTTPS ?",
    "choices": [
      "53",
      "443",
      "21",
      "110"
    ],
    "answer": 2,
    "explanation": "443 est le port HTTPS usuel. Pour HTTP/3, le transport est QUIC sur UDP."
  },
  {
    "id": 231,
    "displayId": "Q231",
    "domain": "SYS",
    "text": "Un défaut de page implique-t-il systématiquement une lecture disque ?",
    "choices": [
      "Oui",
      "Non",
      "Seulement à la compilation",
      "Seulement sur Linux"
    ],
    "answer": 2,
    "explanation": "Certaines pages sont déjà en RAM ou peuvent être allouées sans accès au disque."
  },
  {
    "id": 232,
    "displayId": "Q232",
    "domain": "SYS",
    "text": "Quel geste face à une demande suspecte de code MFA ?",
    "choices": [
      "Vérifier par un canal fiable indépendant",
      "Ouvrir la pièce jointe",
      "Désactiver le MFA",
      "Répondre avec le code"
    ],
    "answer": 1,
    "explanation": "Un canal déjà connu permet de confirmer la demande sans utiliser le contact indiqué dans le message."
  },
  {
    "id": 233,
    "displayId": "Q233",
    "domain": "SYS",
    "text": "Quelle commande PowerShell lit la fin d’un fichier texte ?",
    "choices": [
      "Get-Location fichier.txt",
      "Get-Content fichier.txt -Tail 10",
      "Get-Service fichier.txt",
      "Get-Process fichier.txt"
    ],
    "answer": 2,
    "explanation": "Le paramètre Tail choisit les dernières lignes du fichier."
  },
  {
    "id": 234,
    "displayId": "Q234",
    "domain": "SYS",
    "text": "Quelle adresse appartient au bloc privé IPv4 172.16.0.0/12 ?",
    "choices": [
      "127.20.4.7",
      "172.40.4.7",
      "171.20.4.7",
      "172.20.4.7"
    ],
    "answer": 4,
    "explanation": "Le second octet va de 16 à 31 dans ce bloc."
  },
  {
    "id": 235,
    "displayId": "Q235",
    "domain": "SYS",
    "text": "Quel outil PowerShell affiche les processus ?",
    "choices": [
      "Get-ChildItem",
      "Get-Service",
      "Get-Process",
      "Get-Location"
    ],
    "answer": 3,
    "explanation": "Get-Process fournit les processus et leurs identifiants."
  },
  {
    "id": 236,
    "displayId": "Q236",
    "domain": "SYS",
    "text": "Quel réseau contient 192.168.5.86/26 ?",
    "choices": [
      "192.168.5.128",
      "192.168.5.86",
      "192.168.5.64",
      "192.168.5.0"
    ],
    "answer": 3,
    "explanation": "Un /26 crée des blocs de taille 64. 86 est dans 64–127 et l’adresse réseau se termine donc par 64."
  },
  {
    "id": 237,
    "displayId": "Q237",
    "domain": "SYS",
    "text": "À quoi sert principalement un sel de mot de passe ?",
    "choices": [
      "Différencier les résultats pour des mots de passe identiques et limiter le précalcul",
      "Atteindre automatiquement l’anonymat",
      "Permettre le déchiffrement des mots de passe",
      "Remplacer la fonction de dérivation"
    ],
    "answer": 1,
    "explanation": "Un sel distinct change l’entrée du calcul. Il accompagne une fonction adaptée comme Argon2id."
  },
  {
    "id": 238,
    "displayId": "Q238",
    "domain": "SYS",
    "text": "Combien d’adresses hôtes utilisables dans un sous-réseau IPv4 usuel /28 ?",
    "choices": [
      "15",
      "30",
      "16",
      "14"
    ],
    "answer": 4,
    "explanation": "Il reste 4 bits d’hôte, soit 16 adresses. Retirer l’adresse réseau et la diffusion donne 14."
  },
  {
    "id": 239,
    "displayId": "Q239",
    "domain": "ALGO",
    "text": "Quelle complexité pour parcourir une fois n valeurs ?",
    "choices": [
      "O(n)",
      "O(log n)",
      "O(1)",
      "O(n²)"
    ],
    "answer": 1,
    "explanation": "Chaque élément entraîne un coût constant, répété n fois."
  },
  {
    "id": 240,
    "displayId": "Q240",
    "domain": "ALGO",
    "text": "Deux boucles imbriquées ont respectivement 6 et 8 itérations. La seconde est exécutée entièrement à chaque passage de la première. Combien d’exécutions du corps interne ?",
    "choices": [
      "6",
      "48",
      "14",
      "8"
    ],
    "answer": 2,
    "explanation": "Chaque passage externe entraîne 8 passages internes. Multiplier par 6."
  },
  {
    "id": 241,
    "displayId": "Q241",
    "domain": "ALGO",
    "text": "Deux boucles imbriquées ont respectivement 8 et 10 itérations. La seconde est exécutée entièrement à chaque passage de la première. Combien d’exécutions du corps interne ?",
    "choices": [
      "80",
      "18",
      "10",
      "8"
    ],
    "answer": 1,
    "explanation": "Chaque passage externe entraîne 10 passages internes. Multiplier par 8."
  },
  {
    "id": 242,
    "displayId": "Q242",
    "domain": "ALGO",
    "text": "On initialise S à 5. Une boucle ajoute les entiers de 1 à 7 inclus. Quelle valeur finale ?",
    "choices": [
      "26",
      "12",
      "33",
      "28"
    ],
    "answer": 3,
    "explanation": "La somme de 1 à 7 vaut 28. Ajouter la valeur initiale 5."
  },
  {
    "id": 243,
    "displayId": "Q243",
    "domain": "ALGO",
    "text": "Deux boucles imbriquées ont respectivement 7 et 9 itérations. La seconde est exécutée entièrement à chaque passage de la première. Combien d’exécutions du corps interne ?",
    "choices": [
      "9",
      "16",
      "7",
      "63"
    ],
    "answer": 4,
    "explanation": "Chaque passage externe entraîne 9 passages internes. Multiplier par 7."
  },
  {
    "id": 244,
    "displayId": "Q244",
    "domain": "ALGO",
    "text": "On additionne les impairs de 1 à 15 inclus. Quel résultat ?",
    "choices": [
      "120",
      "49",
      "64",
      "15"
    ],
    "answer": 3,
    "explanation": "Il y a 8 impairs. La somme des k premiers impairs vaut k², car le k-ième est k²−(k−1)²."
  },
  {
    "id": 245,
    "displayId": "Q245",
    "domain": "ALGO",
    "text": "On additionne les impairs de 1 à 11 inclus. Quel résultat ?",
    "choices": [
      "25",
      "11",
      "36",
      "66"
    ],
    "answer": 3,
    "explanation": "Il y a 6 impairs. La somme des k premiers impairs vaut k², car le k-ième est k²−(k−1)²."
  },
  {
    "id": 246,
    "displayId": "Q246",
    "domain": "ALGO",
    "text": "On additionne les impairs de 1 à 5 inclus. Quel résultat ?",
    "choices": [
      "5",
      "15",
      "9",
      "4"
    ],
    "answer": 3,
    "explanation": "Il y a 3 impairs. La somme des k premiers impairs vaut k², car le k-ième est k²−(k−1)²."
  },
  {
    "id": 247,
    "displayId": "Q247",
    "domain": "ALGO",
    "text": "Quel effet a un passage complet du tri à bulles croissant de gauche à droite ?",
    "choices": [
      "Le minimum atteint toujours la première position",
      "Un maximum atteint la dernière position du segment",
      "Toutes les valeurs sont garanties triées",
      "Les doublons disparaissent"
    ],
    "answer": 2,
    "explanation": "Les comparaisons adjacentes déplacent progressivement une valeur maximale vers la droite."
  },
  {
    "id": 248,
    "displayId": "Q248",
    "domain": "ALGO",
    "text": "Deux boucles imbriquées ont respectivement 3 et 5 itérations. La seconde est exécutée entièrement à chaque passage de la première. Combien d’exécutions du corps interne ?",
    "choices": [
      "8",
      "15",
      "5",
      "3"
    ],
    "answer": 2,
    "explanation": "Chaque passage externe entraîne 5 passages internes. Multiplier par 3."
  },
  {
    "id": 249,
    "displayId": "Q249",
    "domain": "ALGO",
    "text": "On initialise S à 6. Une boucle ajoute les entiers de 1 à 8 inclus. Quelle valeur finale ?",
    "choices": [
      "42",
      "36",
      "14",
      "34"
    ],
    "answer": 1,
    "explanation": "La somme de 1 à 8 vaut 36. Ajouter la valeur initiale 6."
  },
  {
    "id": 250,
    "displayId": "Q250",
    "domain": "ALGO",
    "text": "On additionne les impairs de 1 à 13 inclus. Quel résultat ?",
    "choices": [
      "91",
      "49",
      "36",
      "13"
    ],
    "answer": 2,
    "explanation": "Il y a 7 impairs. La somme des k premiers impairs vaut k², car le k-ième est k²−(k−1)²."
  },
  {
    "id": 251,
    "displayId": "Q251",
    "domain": "ALGO",
    "text": "Quelle structure visite les éléments dans l’ordre FIFO ?",
    "choices": [
      "Pile",
      "File",
      "Arbre de recherche",
      "Matrice"
    ],
    "answer": 2,
    "explanation": "FIFO signifie premier entré, premier sorti. Une pile suit LIFO."
  },
  {
    "id": 252,
    "displayId": "Q252",
    "domain": "ALGO",
    "text": "Deux boucles imbriquées ont respectivement 5 et 7 itérations. La seconde est exécutée entièrement à chaque passage de la première. Combien d’exécutions du corps interne ?",
    "choices": [
      "7",
      "35",
      "5",
      "12"
    ],
    "answer": 2,
    "explanation": "Chaque passage externe entraîne 7 passages internes. Multiplier par 5."
  },
  {
    "id": 253,
    "displayId": "Q253",
    "domain": "ALGO",
    "text": "On additionne les impairs de 1 à 7 inclus. Quel résultat ?",
    "choices": [
      "9",
      "16",
      "7",
      "28"
    ],
    "answer": 2,
    "explanation": "Il y a 4 impairs. La somme des k premiers impairs vaut k², car le k-ième est k²−(k−1)²."
  },
  {
    "id": 254,
    "displayId": "Q254",
    "domain": "ALGO",
    "text": "Deux boucles imbriquées ont respectivement 4 et 6 itérations. La seconde est exécutée entièrement à chaque passage de la première. Combien d’exécutions du corps interne ?",
    "choices": [
      "4",
      "24",
      "10",
      "6"
    ],
    "answer": 2,
    "explanation": "Chaque passage externe entraîne 6 passages internes. Multiplier par 4."
  },
  {
    "id": 255,
    "displayId": "Q255",
    "domain": "ALGO",
    "text": "On additionne les impairs de 1 à 9 inclus. Quel résultat ?",
    "choices": [
      "25",
      "16",
      "9",
      "45"
    ],
    "answer": 1,
    "explanation": "Il y a 5 impairs. La somme des k premiers impairs vaut k², car le k-ième est k²−(k−1)²."
  },
  {
    "id": 256,
    "displayId": "Q256",
    "domain": "ALGO",
    "text": "Pour échanger A et B sans perdre leurs valeurs, quelle suite est correcte ?",
    "choices": [
      "B←A ; A←B",
      "T←A ; B←T ; A←B",
      "A←B ; B←A",
      "T←A ; A←B ; B←T"
    ],
    "answer": 4,
    "explanation": "La variable T sauvegarde l’ancienne valeur de A avant son écrasement."
  },
  {
    "id": 257,
    "displayId": "Q257",
    "domain": "ALGO",
    "text": "On initialise S à 4. Une boucle ajoute les entiers de 1 à 6 inclus. Quelle valeur finale ?",
    "choices": [
      "10",
      "21",
      "19",
      "25"
    ],
    "answer": 4,
    "explanation": "La somme de 1 à 6 vaut 21. Ajouter la valeur initiale 4."
  },
  {
    "id": 258,
    "displayId": "Q258",
    "domain": "ALGO",
    "text": "À quoi sert le cas de base d’une fonction récursive ?",
    "choices": [
      "Produire une réponse sans nouvel appel récursif",
      "Augmenter la profondeur",
      "Réinitialiser le système",
      "Trier les paramètres"
    ],
    "answer": 1,
    "explanation": "Le cas de base arrête la descente quand la fonction l’atteint."
  },
  {
    "id": 259,
    "displayId": "Q259",
    "domain": "ALGO",
    "text": "On initialise S à 7. Une boucle ajoute les entiers de 1 à 9 inclus. Quelle valeur finale ?",
    "choices": [
      "16",
      "45",
      "52",
      "43"
    ],
    "answer": 3,
    "explanation": "La somme de 1 à 9 vaut 45. Ajouter la valeur initiale 7."
  },
  {
    "id": 260,
    "displayId": "Q260",
    "domain": "ALGO",
    "text": "On initialise S à 2. Une boucle ajoute les entiers de 1 à 4 inclus. Quelle valeur finale ?",
    "choices": [
      "12",
      "8",
      "6",
      "10"
    ],
    "answer": 1,
    "explanation": "La somme de 1 à 4 vaut 10. Ajouter la valeur initiale 2."
  },
  {
    "id": 261,
    "displayId": "Q261",
    "domain": "ALGO",
    "text": "On initialise S à 3. Une boucle ajoute les entiers de 1 à 5 inclus. Quelle valeur finale ?",
    "choices": [
      "18",
      "13",
      "8",
      "15"
    ],
    "answer": 1,
    "explanation": "La somme de 1 à 5 vaut 15. Ajouter la valeur initiale 3."
  },
  {
    "id": 262,
    "displayId": "Q262",
    "domain": "ALGO",
    "text": "Que garantit une recherche dichotomique classique ?",
    "choices": [
      "Une modification du tableau",
      "Un temps constant dans tous les cas",
      "Un résultat correct si le tableau est trié selon l’ordre utilisé",
      "Un résultat correct dans n’importe quel ordre"
    ],
    "answer": 3,
    "explanation": "À chaque étape, l’ordre permet d’éliminer toute une moitié."
  },
  {
    "id": 263,
    "displayId": "Q263",
    "domain": "ALGO",
    "text": "Quelle mémoire se vide normalement quand l’alimentation est coupée ?",
    "choices": [
      "RAM",
      "ROM",
      "Mémoire flash",
      "SSD"
    ],
    "answer": 1,
    "explanation": "La RAM de travail usuelle est volatile. Les autres supports conservent normalement leurs données."
  },
  {
    "id": 264,
    "displayId": "Q264",
    "domain": "ALGO",
    "text": "Quel est l’équivalent décimal de 1011 ₂ ?",
    "choices": [
      "11",
      "12",
      "14",
      "10"
    ],
    "answer": 1,
    "explanation": "Additionner les puissances de 2 correspondant aux positions contenant 1. On obtient 11."
  },
  {
    "id": 265,
    "displayId": "Q265",
    "domain": "ALGO",
    "text": "Quel est l’équivalent décimal de 1101 ₂ ?",
    "choices": [
      "16",
      "12",
      "13",
      "14"
    ],
    "answer": 3,
    "explanation": "Additionner les puissances de 2 correspondant aux positions contenant 1. On obtient 13."
  },
  {
    "id": 266,
    "displayId": "Q266",
    "domain": "ALGO",
    "text": "Un fichier contient 3 Kio. Combien contient-il de bits ?",
    "choices": [
      "24576",
      "3072",
      "24",
      "24000"
    ],
    "answer": 1,
    "explanation": "Un Kio vaut 1024 octets et un octet vaut 8 bits. Calcul : 3 × 1024 × 8."
  },
  {
    "id": 267,
    "displayId": "Q267",
    "domain": "ALGO",
    "text": "Quel est l’équivalent décimal de 1110 ₂ ?",
    "choices": [
      "15",
      "17",
      "14",
      "13"
    ],
    "answer": 3,
    "explanation": "Additionner les puissances de 2 correspondant aux positions contenant 1. On obtient 14."
  },
  {
    "id": 268,
    "displayId": "Q268",
    "domain": "ALGO",
    "text": "Quel rôle a un système d’exploitation ?",
    "choices": [
      "Exécuter seulement les feuilles CSS",
      "Gérer les ressources et fournir des services aux programmes",
      "Créer uniquement des PDF",
      "Remplacer le processeur"
    ],
    "answer": 2,
    "explanation": "Le système arbitre l’accès au CPU, à la mémoire et aux périphériques."
  },
  {
    "id": 269,
    "displayId": "Q269",
    "domain": "ALGO",
    "text": "Quel est l’effet d’un bit de parité simple ?",
    "choices": [
      "Corriger chaque bit inversé",
      "Détecter un nombre impair d’inversions de bits",
      "Détecter toujours deux inversions",
      "Chiffrer un message"
    ],
    "answer": 2,
    "explanation": "Un nombre impair d’inversions change la parité. Deux inversions la conservent."
  },
  {
    "id": 270,
    "displayId": "Q270",
    "domain": "ALGO",
    "text": "Un fichier contient 4 Kio. Combien contient-il de bits ?",
    "choices": [
      "4096",
      "32768",
      "32",
      "32000"
    ],
    "answer": 2,
    "explanation": "Un Kio vaut 1024 octets et un octet vaut 8 bits. Calcul : 4 × 1024 × 8."
  },
  {
    "id": 271,
    "displayId": "Q271",
    "domain": "ALGO",
    "text": "Un fichier contient 2 Kio. Combien contient-il de bits ?",
    "choices": [
      "16",
      "2048",
      "16384",
      "16000"
    ],
    "answer": 3,
    "explanation": "Un Kio vaut 1024 octets et un octet vaut 8 bits. Calcul : 2 × 1024 × 8."
  },
  {
    "id": 272,
    "displayId": "Q272",
    "domain": "ALGO",
    "text": "Un fichier contient 5 Kio. Combien contient-il de bits ?",
    "choices": [
      "40000",
      "40",
      "5120",
      "40960"
    ],
    "answer": 4,
    "explanation": "Un Kio vaut 1024 octets et un octet vaut 8 bits. Calcul : 5 × 1024 × 8."
  },
  {
    "id": 273,
    "displayId": "Q273",
    "domain": "ALGO",
    "text": "Quel est l’équivalent décimal de 1010 ₂ ?",
    "choices": [
      "10",
      "9",
      "13",
      "11"
    ],
    "answer": 1,
    "explanation": "Additionner les puissances de 2 correspondant aux positions contenant 1. On obtient 10."
  },
  {
    "id": 274,
    "displayId": "Q274",
    "domain": "ALGO",
    "text": "Un fichier contient 6 Kio. Combien contient-il de bits ?",
    "choices": [
      "49152",
      "6144",
      "48000",
      "48"
    ],
    "answer": 1,
    "explanation": "Un Kio vaut 1024 octets et un octet vaut 8 bits. Calcul : 6 × 1024 × 8."
  },
  {
    "id": 275,
    "displayId": "Q275",
    "domain": "ALGO",
    "text": "Un fichier contient 7 Kio. Combien contient-il de bits ?",
    "choices": [
      "7168",
      "56000",
      "57344",
      "56"
    ],
    "answer": 3,
    "explanation": "Un Kio vaut 1024 octets et un octet vaut 8 bits. Calcul : 7 × 1024 × 8."
  },
  {
    "id": 276,
    "displayId": "Q276",
    "domain": "ALGO",
    "text": "Quel est l’équivalent décimal de 1001 ₂ ?",
    "choices": [
      "12",
      "8",
      "9",
      "10"
    ],
    "answer": 3,
    "explanation": "Additionner les puissances de 2 correspondant aux positions contenant 1. On obtient 9."
  },
  {
    "id": 277,
    "displayId": "Q277",
    "domain": "ALGO",
    "text": "Que représente UTF-8 ?",
    "choices": [
      "Un encodage Unicode de longueur variable",
      "Un système de fichiers",
      "Un format de processeur",
      "Un algorithme de compression d’images"
    ],
    "answer": 1,
    "explanation": "UTF-8 représente un point de code avec un à quatre octets selon sa valeur."
  },
  {
    "id": 278,
    "displayId": "Q278",
    "domain": "ALGO",
    "text": "Quel est l’équivalent décimal de 1100 ₂ ?",
    "choices": [
      "15",
      "11",
      "13",
      "12"
    ],
    "answer": 4,
    "explanation": "Additionner les puissances de 2 correspondant aux positions contenant 1. On obtient 12."
  },
  {
    "id": 279,
    "displayId": "Q279",
    "domain": "ALGO",
    "text": "Combien d’octets dans 1 Kio ?",
    "choices": [
      "8192",
      "128",
      "1000",
      "1024"
    ],
    "answer": 4,
    "explanation": "Le préfixe kibi vaut 2^10. Le kilo décimal vaut 1000."
  },
  {
    "id": 280,
    "displayId": "Q280",
    "domain": "ALGO",
    "text": "Qu’indique l’extension .csv en général ?",
    "choices": [
      "Données tabulaires textuelles délimitées",
      "Image vectorielle",
      "Programme exécutable natif",
      "Base chiffrée"
    ],
    "answer": 1,
    "explanation": "Le fichier CSV contient des lignes de champs. Le séparateur dépend du dialecte employé."
  },
  {
    "id": 281,
    "displayId": "Q281",
    "domain": "UML",
    "text": "Quel diagramme met l’accent sur l’ordre des messages ?",
    "choices": [
      "Déploiement",
      "Paquetages",
      "Séquence",
      "Classes"
    ],
    "answer": 3,
    "explanation": "Les lignes de vie et les messages ordonnés décrivent un scénario dans le temps."
  },
  {
    "id": 282,
    "displayId": "Q282",
    "domain": "UML",
    "text": "Quel fragment représente des branches alternatives ?",
    "choices": [
      "loop",
      "alt",
      "ref",
      "break uniquement"
    ],
    "answer": 2,
    "explanation": "alt combine plusieurs opérandes dont les gardes déterminent le scénario."
  },
  {
    "id": 283,
    "displayId": "Q283",
    "domain": "UML",
    "text": "Quel diagramme détaille la structure statique des objets ?",
    "choices": [
      "Activité",
      "Cas d’utilisation",
      "Classes",
      "Séquence"
    ],
    "answer": 3,
    "explanation": "Les classes, attributs et relations décrivent la structure du modèle."
  },
  {
    "id": 284,
    "displayId": "Q284",
    "domain": "UML",
    "text": "Que représente un acteur dans un diagramme de cas d’utilisation ?",
    "choices": [
      "Un objet interne obligatoirement",
      "Une table SQL",
      "Un rôle externe à la frontière du système",
      "Un attribut protégé"
    ],
    "answer": 3,
    "explanation": "Un acteur peut être une personne ou un autre système qui interagit avec le système modélisé."
  },
  {
    "id": 285,
    "displayId": "Q285",
    "domain": "UML",
    "text": "En UML, que décrit une interface ?",
    "choices": [
      "Un héritage d’attributs imposé",
      "Une classe abstraite nécessairement",
      "Une table de jointure",
      "Un contrat de services ou obligations"
    ],
    "answer": 4,
    "explanation": "Une interface précise un contrat que d’autres éléments peuvent réaliser. Une classe abstraite peut aussi porter état et implémentation."
  },
  {
    "id": 286,
    "displayId": "Q286",
    "domain": "UML",
    "text": "Quel symbole représente une composition ?",
    "choices": [
      "Losange plein du côté du tout",
      "Losange vide du côté de la partie",
      "Un cercle sur chaque classe",
      "Triangle plein du côté de la partie"
    ],
    "answer": 1,
    "explanation": "La composition indique une relation tout-partie forte et place le losange plein côté composite."
  },
  {
    "id": 287,
    "displayId": "Q287",
    "domain": "UML",
    "text": "Quel symbole indique un membre privé ?",
    "choices": [
      "+",
      "−",
      "#",
      "~"
    ],
    "answer": 2,
    "explanation": "Le signe − indique privé. + signifie public, # protégé et ~ visibilité de paquet."
  },
  {
    "id": 288,
    "displayId": "Q288",
    "domain": "UML",
    "text": "Où pointe extend ?",
    "choices": [
      "Vers le cas d’extension",
      "Vers le cas de base étendu",
      "Vers l’acteur",
      "Vers le système externe"
    ],
    "answer": 2,
    "explanation": "La relation part du cas qui ajoute un comportement et arrive au cas de base."
  },
  {
    "id": 289,
    "displayId": "Q289",
    "domain": "UML",
    "text": "Quelle relation relie une classe à une interface qu’elle implémente ?",
    "choices": [
      "Composition",
      "Agrégation",
      "Réalisation",
      "Multiplicité"
    ],
    "answer": 3,
    "explanation": "La classe réalise le contrat d’interface. Le triangle vide sur trait discontinu pointe vers l’interface."
  },
  {
    "id": 290,
    "displayId": "Q290",
    "domain": "UML",
    "text": "Où pointe include ?",
    "choices": [
      "Vers le cas principal",
      "Vers le cas inclus",
      "Vers l’acteur",
      "Vers une classe"
    ],
    "answer": 2,
    "explanation": "La dépendance va du cas qui réutilise le comportement vers celui qui le fournit."
  },
  {
    "id": 291,
    "displayId": "Q291",
    "domain": "UML",
    "text": "Qui est responsable de l’ordonnancement du Product Backlog ?",
    "choices": [
      "Scrum Master",
      "Sponsor",
      "Un développeur choisi chaque jour",
      "Product Owner"
    ],
    "answer": 4,
    "explanation": "Le Product Owner est responsable de la gestion efficace du Product Backlog, y compris de son ordre."
  },
  {
    "id": 292,
    "displayId": "Q292",
    "domain": "UML",
    "text": "Quelle commande compare l’index au dernier commit courant ?",
    "choices": [
      "git diff --staged",
      "git fetch",
      "git status --short uniquement",
      "git clone"
    ],
    "answer": 1,
    "explanation": "--staged montre les modifications indexées qui entreront dans le prochain commit."
  },
  {
    "id": 293,
    "displayId": "Q293",
    "domain": "UML",
    "text": "Que fait git fetch origin ?",
    "choices": [
      "Publie les commits locaux",
      "Fusionne obligatoirement dans la branche courante",
      "Crée un commit d’annulation",
      "Récupère les données distantes et actualise les références de suivi"
    ],
    "answer": 4,
    "explanation": "fetch met à jour le suivi du distant. L’intégration se choisit ensuite."
  },
  {
    "id": 294,
    "displayId": "Q294",
    "domain": "UML",
    "text": "Quelle activité améliore les pratiques de l’équipe après inspection du Sprint ?",
    "choices": [
      "Sprint Retrospective",
      "Product Goal",
      "Daily Scrum",
      "Sprint Review"
    ],
    "answer": 1,
    "explanation": "La rétrospective examine comment le travail a été réalisé. La Review inspecte le résultat du Sprint et les adaptations produit."
  },
  {
    "id": 295,
    "displayId": "Q295",
    "domain": "UML",
    "text": "À quel artefact est associée la Definition of Done ?",
    "choices": [
      "Product Backlog",
      "Sprint Backlog",
      "Increment",
      "Roadmap"
    ],
    "answer": 3,
    "explanation": "La Definition of Done précise l’état attendu de l’incrément concernant les mesures de qualité."
  },
  {
    "id": 296,
    "displayId": "Q296",
    "domain": "UML",
    "text": "À quoi sert principalement le Daily Scrum ?",
    "choices": [
      "Inspecter la progression vers le Sprint Goal et adapter le plan",
      "Faire un rapport hiérarchique au Scrum Master",
      "Remplacer la rétrospective",
      "Valider le budget annuel"
    ],
    "answer": 1,
    "explanation": "Cet événement de quinze minutes aide les Developers à ajuster leur travail."
  },
  {
    "id": 297,
    "displayId": "Q297",
    "domain": "UML",
    "text": "Quel test vérifie la coopération entre service et base ?",
    "choices": [
      "Test de syntaxe uniquement",
      "Test de couleur",
      "Test d’intégration",
      "Test unitaire isolé"
    ],
    "answer": 3,
    "explanation": "Le test d’intégration vérifie la collaboration de composants et leurs interfaces."
  },
  {
    "id": 298,
    "displayId": "Q298",
    "domain": "UML",
    "text": "Quel objectif a un test de régression ?",
    "choices": [
      "Déterminer le Product Owner",
      "Détecter un comportement existant cassé après un changement",
      "Supprimer les tests précédents",
      "Mesurer uniquement la RAM"
    ],
    "answer": 2,
    "explanation": "La régression est la dégradation d’un comportement qui fonctionnait auparavant."
  },
  {
    "id": 299,
    "displayId": "Q299",
    "domain": "UML",
    "text": "Quelle commande inverse un commit ordinaire partagé en créant un nouveau commit ?",
    "choices": [
      "git add",
      "git switch",
      "git restore --staged",
      "git revert"
    ],
    "answer": 4,
    "explanation": "revert enregistre l’inversion sans réécrire l’historique précédent."
  },
  {
    "id": 300,
    "displayId": "Q300",
    "domain": "UML",
    "text": "Dans une pull request, que signifie la branche base ?",
    "choices": [
      "La branche destinée à recevoir les modifications",
      "La branche contenant obligatoirement le diff",
      "L’index Git local",
      "Le nom du développeur"
    ],
    "answer": 1,
    "explanation": "La branche base est la destination de la proposition. La branche compare contient les changements proposés."
  }
];
