import { FC, useEffect, useLayoutEffect, useState } from 'react';

import { Layout, message } from 'antd';
import { useTranslation } from 'react-i18next';

import emptyAvatar from 'assets/avatar/emptyAvatar.svg';
import emptyAvatarButAvailable from 'assets/avatar/emptyAvatarButAvailable.svg';
import emptyAvatarGroup from 'assets/avatar/emptyAvatarGroup.png';
import FullChat from 'components/full-chat/chat.component';
import MiniChat from 'components/mini-chat/chat.component';
import { useActions, useAppSelector } from 'hooks';
import {
  useLazyGetAvatarQuery,
  useLazyGetChatsQuery,
  useLazyGetContactInfoQuery,
  useLazyGetGroupDataQuery,
  useLazyGetSettingsQuery,
} from 'services/green-api/endpoints';
import { selectInstance, selectInstanceList } from 'store/slices/instances.slice';
import { selectUser } from 'store/slices/user.slice';
import { GetChatsResponseInterface, MessageEventTypeEnum, TariffsEnum } from 'types';
import {
  isAuth,
  isConsoleMessageData,
  getIsChatWorkingFromStorage,
  isPageInIframe,
  getErrorMessage,
  getPhoneNumberFromChatId,
} from 'utils';
import {
  IS_MINI_VERSION,
  IS_PARTNER_CHAT,
  PARTNER_CREDENTIALS,
  QUERY_CHAT_ID,
  QUERY_THEME,
  QUERY_TYPE_INSTANCE,
  getTypeInstanceFromQuery,
} from 'utils/query-params';

const BaseLayout: FC = () => {
  const user = useAppSelector(selectUser);
  const selectedInstance = useAppSelector(selectInstance);
  const instanceList = useAppSelector(selectInstanceList);
  const [isEventAdded, setIsEventAdded] = useState(false);
  const { t } = useTranslation();
  const [isThemeSet, setIsThemeSet] = useState(false);

  const { i18n } = useTranslation();

  const {
    setSelectedInstance,
    setBrandData,
    setTheme,
    login,
    setPlatform,
    setActiveChat,
    setInstanceList,
  } = useActions();

  const [getContactInfo] = useLazyGetContactInfoQuery();
  const [getChats] = useLazyGetChatsQuery();
  const [getGroupData] = useLazyGetGroupDataQuery();
  const [getAvatar] = useLazyGetAvatarQuery();
  const [getSettings] = useLazyGetSettingsQuery();

  useEffect(() => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: MessageEventTypeEnum.IFRAME_READY,
        },
        '*'
      );
    }
  }, []);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (!isConsoleMessageData(event.data)) return;

      switch (event.data.type) {
        case MessageEventTypeEnum.INIT:
          if (event.data.payload) {
            let isChatWorking: boolean | null = null;

            if (
              event.data.payload.idInstance &&
              event.data.payload.tariff === TariffsEnum.Developer
            ) {
              isChatWorking = getIsChatWorkingFromStorage(event.data.payload.idInstance);
            }

            setInstanceList(event.data.payload.instanceList);
            setSelectedInstance({
              idInstance: event.data.payload.idInstance,
              apiTokenInstance: event.data.payload.apiTokenInstance,
              apiUrl: event.data.payload.apiUrl,
              mediaUrl: event.data.payload.mediaUrl,
              tariff: event.data.payload.tariff,
              enableCalls: event.data.payload.enableCalls,
              isChatWorking: isChatWorking,
              typeInstance: event.data.payload.typeInstance,
            });
            setIsEventAdded(true);

            login({
              login: event.data.payload.login,
              idUser: event.data.payload.idUser,
              apiTokenUser: event.data.payload.apiTokenUser,
              remember: true,
              projectId: event.data.payload.projectId,
            });

            setPlatform(event.data.payload.platform);
            if (event.data.payload.theme) {
              setIsThemeSet(true);
              setTheme(event.data.payload.theme);
            }

            setBrandData({
              description: event.data.payload.brandDescription,
              brandImageUrl: event.data.payload.logo,
            });

            return i18n.changeLanguage(event.data.payload.locale);
          }
          return;

        case MessageEventTypeEnum.SET_CREDENTIALS:
          return setSelectedInstance(event.data.payload);

        case MessageEventTypeEnum.LOCALE_CHANGE:
          return i18n.changeLanguage(event.data.payload.locale);

        case MessageEventTypeEnum.SET_THEME:
          setIsThemeSet(true);
          setTheme(event.data.payload.theme);
          return;

        default:
          return;
      }
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (!selectedInstance?.idInstance && Array.isArray(instanceList) && instanceList.length > 0) {
      const firstInstance = instanceList[0];
      setSelectedInstance({
        idInstance: firstInstance.idInstance,
        apiTokenInstance: firstInstance.apiTokenInstance,
        apiUrl: firstInstance.apiUrl,
        mediaUrl: firstInstance.mediaUrl,
        tariff: firstInstance.tariff,
        typeInstance: firstInstance.typeInstance,
        isChatWorking: getIsChatWorkingFromStorage(firstInstance.idInstance),
      });
    }
  }, [instanceList, selectedInstance, setSelectedInstance]);

  useLayoutEffect(() => {
    if (PARTNER_CREDENTIALS) {
      const { idInstance, apiTokenInstance, apiUrl, mediaUrl } = PARTNER_CREDENTIALS;

      QUERY_THEME && setTheme(QUERY_THEME);

      (async () => {
        const { data: instanceSettings } = await getSettings({
          ...PARTNER_CREDENTIALS,
        });

        const typeInstance = getTypeInstanceFromQuery(
          instanceSettings?.typeInstance,
          QUERY_TYPE_INSTANCE
        );
        const isMaxOrTelegramInstance = typeInstance === 'v3' || typeInstance === 'telegram';

        setSelectedInstance({
          idInstance,
          apiTokenInstance,
          apiUrl,
          mediaUrl,
          tariff: TariffsEnum.Business,
          typeInstance,
        });

        if (QUERY_CHAT_ID !== null) {
          const chatId = QUERY_CHAT_ID;

          if (chatId) {
            let contactInfo = undefined;
            let groupInfo = undefined;
            let avatar = chatId.includes('g.us') ? emptyAvatarGroup : emptyAvatarButAvailable;
            let error = undefined;

            if (
              (chatId.includes('g.us') || chatId.startsWith('-')) &&
              !idInstance.toString().startsWith('7835')
            ) {
              const { data, error: groupDataError } = await getGroupData({
                ...(isMaxOrTelegramInstance ? { chatId } : { groupId: chatId }),
                apiUrl,
                mediaUrl,
                apiTokenInstance,
                idInstance,
              });

              if (data && data !== 'Error: item-not-found') groupInfo = data;
              error = groupDataError;

              const { data: avatarData } = await getAvatar({
                chatId,
                apiUrl,
                mediaUrl,
                apiTokenInstance,
                idInstance,
              });

              if (avatarData) {
                if (avatarData.urlAvatar) {
                  avatar = avatarData.urlAvatar;
                }
                if (!avatarData.available && !chatId.includes('g.us')) avatar = emptyAvatar;
              }
            }

            if (!chatId.includes('g.us') && !idInstance.toString().startsWith('7835')) {
              const { data, error: contactInfoError } = await getContactInfo({
                chatId,
                apiUrl,
                mediaUrl,
                apiTokenInstance,
                idInstance,
              });

              contactInfo = data;
              if (contactInfo?.avatar) avatar = contactInfo.avatar;
              error = contactInfoError;
            }

            let matchedChat;
            if (!idInstance.toString().startsWith('7835')) {
              const { data: chatsData } = await getChats({
                apiUrl,
                mediaUrl,
                apiTokenInstance,
                idInstance,
              });

              matchedChat = chatsData?.find(
                (chat: GetChatsResponseInterface) => chat.chatId === chatId
              );
            }

            const telegramChat = typeInstance === 'telegram' ? matchedChat : undefined;

            if (error) {
              message.error(getErrorMessage(error, t), 0);
              return;
            }

            const senderName =
              (typeof groupInfo === 'object' &&
                groupInfo !== null &&
                'subject' in groupInfo &&
                groupInfo.subject) ||
              contactInfo?.contactName ||
              contactInfo?.name ||
              telegramChat?.name ||
              getPhoneNumberFromChatId(chatId);

            setActiveChat({
              chatId,
              chatType: telegramChat?.type,
              senderName,
              avatar,
              contactInfo: groupInfo || contactInfo,
              newChatId: matchedChat?.newChatId,
            });
          }
        }
      })();
    }
  }, []);

  useEffect(() => {
    const isNotAuthorized = !isAuth(user);
    const isNotPartner = !IS_PARTNER_CHAT;
    const isNotIframe = !isPageInIframe();

    const shouldThrowOnMini = isNotAuthorized && !IS_MINI_VERSION && isNotPartner && isEventAdded;
    const shouldThrowOnTab = isNotAuthorized && isNotPartner && isNotIframe && !selectedInstance;

    if (shouldThrowOnMini || shouldThrowOnTab) {
      throw new Error('NO_INSTANCE_CREDENTIALS');
    }
  }, [user, isEventAdded, selectedInstance]);

  if (!isThemeSet && isPageInIframe() && !IS_PARTNER_CHAT) return null;

  return (
    <Layout className="app">
      <Layout.Content className={`main ${!IS_MINI_VERSION ? 'flex-center' : ''}`}>
        {IS_MINI_VERSION ? <MiniChat /> : <FullChat />}
      </Layout.Content>
    </Layout>
  );
};

export default BaseLayout;
