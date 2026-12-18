export function createQueryKeys(entity) {
    return {
        // La ressource elle-meme
        all: [entity],

        // Toutes les listes (sans les filtres)
        lists: () => [entity, "list"],

        // Une  liste spécifique avec ses filtres
        list: (params) => [entity, "list", params || {}],

        //Tous les détails
        details: () => [entity, "detail"],

        //Un détail spécifique
        detail: (id) => [entity, "detail", id]
    }
}