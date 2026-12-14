import dogImage from "@/assets/give-dog-rescue.jpg";
import mealsImage from "@/assets/give-meals.jpg";
import shelterImage from "@/assets/give-shelter.jpg";

// The causes shown on the homepage and on the GoiCure Give page.
export const GIVE_CAUSES = [
  {
    id: "dogs",
    tag: "Animals",
    title: "Dog rescue shelters",
    text: "Helping shelters give abandoned dogs a second chance and a home.",
    long: "Shelters take in dogs that have been lost, abandoned or rescued, and look after them until a home is found.",
    helps: ["Food and clean bedding", "Vet checks and vaccinations", "Finding new homes"],
    image: dogImage,
    alt: "A small rescued dog sitting on the floor of an animal shelter",
  },
  {
    id: "meals",
    tag: "Food",
    title: "Meals for people in need",
    text: "Supporting programmes that put good food on the table.",
    long: "Food banks and community kitchens collect, sort and share food so that fewer people go without a meal.",
    helps: ["Food parcels for families", "Hot meals from community kitchens", "Getting surplus food to where it is needed"],
    image: mealsImage,
    alt: "Volunteers sorting boxes of donated food in a food bank warehouse",
  },
  {
    id: "shelter",
    tag: "Shelter",
    title: "Shelters for the homeless",
    text: "Backing places that offer safety, warmth and dignity.",
    long: "Shelters give people a safe, warm place to sleep, and a first step towards something more settled.",
    helps: ["A bed for the night", "Blankets and warm clothing", "Help with next steps"],
    image: shelterImage,
    alt: "Rows of camp beds with blankets set up in an emergency shelter",
  },
];
