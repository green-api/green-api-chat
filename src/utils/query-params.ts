/**
 * Параметры адреса читаются один раз: пока приложение открыто, они не меняются.
 * Модуль вычисляется при импорте, поэтому зависит только от типов — иначе легко получить цикл.
 */
import { ChatType, Themes, TypeInstance } from 'types';

const params = new URLSearchParams(window.location.search);

export function getTypeInstanceFromQuery(
  typeInstance?: string | null,
  fallback: TypeInstance = 'whatsapp'
): TypeInstance {
  const normalized = typeInstance?.trim().toLowerCase();

  if (normalized === 'v3' || normalized === 'telegram' || normalized === 'whatsapp') {
    return normalized;
  }

  return fallback;
}

const CHAT_TYPES: ChatType[] = [
  'tab',
  'console-page',
  'instance-view-page',
  'partner-iframe',
  'one-chat-only',
  'mobile-mode',
];

const withTrailingSlash = (url: string) => (url.endsWith('/') ? url : `${url}/`);

/** Креды переданы в адресе — чат открыт партнёром напрямую, а не через консоль */
export const IS_PARTNER_CHAT = ['idInstance', 'apiTokenInstance', 'apiUrl', 'mediaUrl'].every(
  (name) => params.has(name)
);

const idInstance = params.get('idInstance');
const apiTokenInstance = params.get('apiTokenInstance');
const apiUrl = params.get('apiUrl');
const mediaUrl = params.get('mediaUrl');

export const PARTNER_CREDENTIALS =
  idInstance && apiTokenInstance && apiUrl && mediaUrl
    ? {
        idInstance: Number(idInstance),
        apiTokenInstance,
        apiUrl: withTrailingSlash(apiUrl),
        mediaUrl: withTrailingSlash(mediaUrl),
      }
    : null;

export const QUERY_TYPE_INSTANCE = getTypeInstanceFromQuery(
  params.get('typeInstance') ?? params.get('instanceType')
);

export const QUERY_CHAT_ID = params.get('chatId');

export const QUERY_THEME = [Themes.Default, Themes.Dark].find(
  (theme) => theme === params.get('theme')
);

export const BRAND_DESCRIPTION = params.get('dsc');

export const BRAND_IMAGE_URL = params.get('logo');

function getChatType(): ChatType {
  if (IS_PARTNER_CHAT && params.has('chatId')) return 'one-chat-only';

  const requested = CHAT_TYPES.find((type) => type === params.get('type'));

  return requested ?? (IS_PARTNER_CHAT ? 'partner-iframe' : 'tab');
}

export const CHAT_TYPE = getChatType();

export const IS_MINI_VERSION =
  CHAT_TYPE === 'instance-view-page' && window.location !== window.parent.location;

/** консоль в white-label режиме добавляет whiteLabel=true в адрес iframe */
export const IS_WHITE_LABEL = params.get('whiteLabel') === 'true';
