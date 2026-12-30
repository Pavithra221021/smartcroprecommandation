import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app": {
        "title": "Smart Crop Advising System",
        "nav": {
          "home": "Home",
          "pestControl": "Pest Control",
          "cropAdvisory": "Crop Advisory",
          "weather": "Weather Alerts",
          "voice": "Voice Support",
          "analytics": "Analytics"
        }
      }
    }
  },
  hi: {
    translation: {
      "app": {
        "title": "स्मार्ट फसल सलाह प्रणाली",
        "nav": {
          "home": "होम",
          "pestControl": "कीट नियंत्रण",
          "cropAdvisory": "फसल सलाह",
          "weather": "मौसम चेतावनी",
          "voice": "आवाज समर्थन",
          "analytics": "विश्लेषण"
        }
      }
    }
  },
  te: {
    translation: {
      "app": {
        "title": "స్మార్ట్ పంట సలహా వ్యవస్థ",
        "nav": {
          "home": "హోమ్",
          "pestControl": "పురుగుల నియంత్రణ",
          "cropAdvisory": "పంట సలహా",
          "weather": "వాతావరణ హెచ్చరికలు",
          "voice": "వాయిస్ మద్దతు",
          "analytics": "విశ్లేషణలు"
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
