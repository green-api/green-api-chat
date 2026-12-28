import { FC } from 'react';

import { Dropdown, MenuProps } from 'antd';
import { useTranslation } from 'react-i18next';

import AttachIcon from 'assets/icons/attach-icon.svg?react';
import ButtonsIcon from 'assets/icons/buttons-icon.svg?react';
import ContactIcon from 'assets/icons/contact-icon.svg?react';
import LocationIcon from 'assets/icons/location-icon.svg?react';
import MediaIcon from 'assets/icons/media-icon.svg?react';
import PollIcon from 'assets/icons/poll-icon.svg?react';
import PreviewIcon from 'assets/icons/preview-icon.svg?react';
import MessageServiceModal from 'components/modals/message-service-modal.component';
import SendingModal from 'components/modals/sending-modal.component';
import { useActions } from 'hooks';
import { useIsMaxInstance } from 'hooks/use-is-max-instance';
import { useIsWabaInstance } from 'hooks/use-is-waba-instance';
import i18n from 'i18n';
import { SendingMethodName } from 'types';
import { IS_WHITE_LABEL } from 'utils/query-params';

const HIDDEN_IN_WHITE_LABEL: SendingMethodName[] = [
  'sendContact',
  'sendLocation',
  'sendButtons',
  'sendPoll',
];

const SelectSendingMode: FC = () => {
  const { t } = useTranslation();
  const { setActiveSendingMode } = useActions();

  const dir = i18n.dir();

  const isMax = useIsMaxInstance();
  const isWaba = useIsWabaInstance();

  const items: MenuProps['items'] = [
    {
      key: 'sendFileByUpload',
      icon: <MediaIcon />,
      label: t('FILE'),
    },
    {
      key: 'sendContact',
      icon: <ContactIcon />,
      label: t('CONTACT'),
    },
    {
      key: 'sendLocation',
      icon: <LocationIcon />,
      label: t('LOCATION'),
    },
  ];

  if (!isMax) {
    items.push(
      {
        key: 'sendButtons',
        icon: <ButtonsIcon />,
        label: t('BUTTONS'),
      },
      {
        key: 'sendPoll',
        icon: <PollIcon />,
        label: t('POLL'),
      },
      {
        key: 'sendPreview',
        icon: <PreviewIcon />,
        label: t('PREVIEW'),
      }
    );
  }

  if (isWaba && !isMax) {
    items.push({
      key: 'sendTemplate',
      label: <span>{t('TEMPLATE')}</span>,
    });
  }

  const availableItems = IS_WHITE_LABEL
    ? items.filter((item) => !HIDDEN_IN_WHITE_LABEL.includes(item?.key as SendingMethodName))
    : items;

  return (
    <>
      <Dropdown
        menu={{
          items: availableItems,
          onClick: ({ key }) => setActiveSendingMode(key as SendingMethodName),
        }}
        placement={dir === 'rtl' ? 'topRight' : 'topLeft'}
        trigger={['click']}
      >
        <AttachIcon style={{ cursor: 'pointer' }} height={24} width={24} />
      </Dropdown>

      <SendingModal />
      <MessageServiceModal />
    </>
  );
};

export default SelectSendingMode;
