import "../../www/styles/tokens.css";
import "../../www/styles/app.css";

// Фон превью = канва Porcelain (контекст живой страницы).
export const parameters = {
  backgrounds: {
    default: "porcelain",
    values: [
      { name: "porcelain", value: "#fcf6ec" },
      { name: "espresso", value: "#2c2722" },
    ],
  },
};
