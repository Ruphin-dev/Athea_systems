
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",

  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        categorie: resolve(import.meta.dirname, "categorie.html"),
        produit: resolve(import.meta.dirname, "produit.html"),
        recherche: resolve(import.meta.dirname, "recherche.html"),
        panier: resolve(import.meta.dirname, "panier.html"),
        inscription: resolve(import.meta.dirname, "inscription.html"),
        connexion: resolve(import.meta.dirname, "connexion.html")
      }
    }
  }
});