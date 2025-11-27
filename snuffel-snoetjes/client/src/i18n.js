import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "Welcome to Snuffel Snoetjes!": "Welcome to Snuffel Snoetjes!",
          "Your one-stop shop for dog grooming.": "Your one-stop shop for dog grooming."
        }
      },
      nl: {
        translation: {
          "Welcome to Snuffel Snoetjes!": "Welkom bij Snuffel Snoetjes!",
          "Your one-stop shop for dog grooming.": "Jouw alles-in-één voor hondenverzorging."
        }
      },
      fr: {
        translation: {
          "Welcome to Snuffel Snoetjes!": "Bienvenue chez Snuffel Snoetjes!",
          "Your one-stop shop for dog grooming.": "Votre guichet unique pour le toilettage de chiens."
        }
      }
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
