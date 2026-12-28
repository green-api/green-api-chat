import en_US from 'antd/es/locale/en_US';
import he_IL from 'antd/es/locale/he_IL';
import ru_RU from 'antd/es/locale/ru_RU';
import tr_TR from 'antd/es/locale/tr_TR';

export const APP_API_URL = import.meta.env.VITE_APP_API_URL || '__VITE_APP_API_URL__';

export const APP_API_TOKEN = 'gac.cb546085ecfd42f1a135480c82c9279e';

export const QR_HTTP_HOST = 'https://qr.green-api.com';

export const localisation = {
  ru: ru_RU,
  en: en_US,
  he: he_IL,
  tr: tr_TR,
};

// консоль в white-label режиме добавляет whiteLabel=true в адрес iframe
export const IS_WHITE_LABEL =
  new URLSearchParams(window.location.search).get('whiteLabel') === 'true';
