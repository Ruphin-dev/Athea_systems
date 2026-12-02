
export const REGLES_CODE = [
    { cle: 'regle-six', test: (c) => c.length === 6 },
    { cle: 'regle-chiffres', test: (c) => /^[0-9]+$/.test(c) },
];

export const manquantes = (c) =>
    REGLES_CODE
        .filter((r) => !r.test(c))
        .map((r) => r.cle);
