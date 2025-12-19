// Scegli un esercizio tra Il compleanno dello chef e Dashboard della città del Modulo 1 – Advanced JavaScript e riscrivilo utilizzando TypeScript.

// Tipizza tutte le variabili, funzioni e strutture dati in modo esplicito, e verifica che il comportamento finale sia identico alla versione in JavaScript.

// ✨ Puoi partire da un nuovo progetto Vite oppure aggiungere TypeScript a un progetto esistente.

// 🎯 Bonus
// Scegli un esercizio tra Carrello della Spesa, Lista di Politici, Autocomplete e Web Developer Signup del Modulo 2 – Advanced React e riscrivilo in React + TypeScript.

// Tipizza:

// le props dei componenti
// eventuali hook (useState, useReducer, useRef, useContext)

// Avvia il progetto e verifica che tutte le tipizzazioni siano corrette.

const linkRicetta: string = "https://dummyjson.com/recipes/";
const linkUsers: string = "https://dummyjson.com/users/";

// tipi di dati che useremo

type Recipe = {
  readonly id: number;
  name: string;
  userId: number;
  caloriesPerServing: number;
  cookTimeMinutes: number;
  prepTimeMinutes: number;
  servings: number;
  image: string;
  ingredients: string[];
  mealType: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
};

type Chef = {
  id: number;
  birthDate: string;
};

// type GUARDS

function isRecipe(dati: unknown): dati is Recipe {
  if (
    dati &&
    typeof dati === "object" &&
    "id" in dati &&
    typeof (dati as { id: unknown }).id === "number" &&
    "name" in dati &&
    typeof (dati as { name: unknown }).name === "string" &&
    "userId" in dati &&
    typeof (dati as { userId: unknown }).userId === "number" &&
    "caloriesPerServing" in dati &&
    typeof (dati as { caloriesPerServing: unknown }).caloriesPerServing ===
      "number" &&
    "cookTimeMinutes" in dati &&
    typeof (dati as { cookTimeMinutes: unknown }).cookTimeMinutes ===
      "number" &&
    "prepTimeMinutes" in dati &&
    typeof (dati as { prepTimeMinutes: unknown }).prepTimeMinutes ===
      "number" &&
    "servings" in dati &&
    typeof (dati as { servings: unknown }).servings === "number" &&
    "image" in dati &&
    typeof (dati as { image: unknown }).image === "string" &&
    "ingredients" in dati &&
    Array.isArray((dati as { ingredients: unknown }).ingredients) &&
    "mealType" in dati &&
    Array.isArray((dati as { mealType: unknown }).mealType) &&
    "tags" in dati &&
    Array.isArray((dati as { tags: unknown }).tags) &&
    "rating" in dati &&
    typeof (dati as { rating: unknown }).rating === "number" &&
    "reviewCount" in dati &&
    typeof (dati as { reviewCount: unknown }).reviewCount === "number"
  ) {
    return true;
  }

  return false;
}

function isChef(dati: unknown): dati is Chef {
  if (
    dati &&
    typeof dati === "object" &&
    "id" in dati &&
    typeof (dati as { id: unknown }).id === "number" &&
    "birthDate" in dati &&
    typeof (dati as { birthDate: unknown }).birthDate === "string"
  ) {
    return true;
  }

  return false;
}

// funzione per recuperare la ricetta

async function getChefBirthday(id: number): Promise<void> {
  try {
    // Recupero ricetta
    const recipeResponse = await fetch(`${linkRicetta}${id}`);

    if (!recipeResponse.ok) {
      throw new Error("Errore nel recupero della ricetta");
    }

    const recipeData: unknown = await recipeResponse.json();

    if (!isRecipe(recipeData)) {
      throw new Error("Dati ricetta non validi");
    }

    console.log("Ricetta:", recipeData);

    // 2 Recupero chef
    const chefResponse = await fetch(`${linkUsers}${recipeData.userId}`);

    if (!chefResponse.ok) {
      throw new Error("Errore nel recupero dello chef");
    }

    const chefData: unknown = await chefResponse.json();

    if (!isChef(chefData)) {
      throw new Error("Dati chef non validi");
    }

    console.log("Chef:", chefData);
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
  }
}

// CHiamo funzione
getChefBirthday(1);
