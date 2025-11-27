import React from 'react';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <h1>{t('Welcome to Snuffel Snoetjes!')}</h1>
      <p>{t('Your one-stop shop for dog grooming.')}</p>
      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('nl')}>Nederlands</button>
      <button onClick={() => changeLanguage('fr')}>Français</button>
    </div>
  );
};

export default Home;
