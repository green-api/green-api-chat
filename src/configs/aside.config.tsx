import { SettingOutlined } from '@ant-design/icons';

import ChatIcon from 'assets/icons/chat.svg?react';
import ContactIcon from 'assets/icons/contact-icon.svg?react';
import InstanceIcon from 'assets/icons/instance-icon.svg?react';
import StatusIcon from 'assets/icons/status.svg?react';
import Chats from 'components/full-chat/user-side/chats/chats.component';
import Contacts from 'components/full-chat/user-side/contacts/contacts.component';
import { InstanceSettings } from 'components/full-chat/user-side/settings/instance.component';
import { Language } from 'components/full-chat/user-side/settings/language.componet';
import { Logout } from 'components/full-chat/user-side/settings/logout.component';
import { Profile } from 'components/full-chat/user-side/settings/profile.component';
import { Statuses } from 'components/full-chat/user-side/statuses/statuses.component';
import { SettingsSelect } from 'components/UI/select/select-settigs.component';
import { AsideItem, ChatType, TypeInstance, UserSideItem } from 'types';
import { IS_WHITE_LABEL } from 'utils/query-params';

export const asideTopIconItems: (
  type: ChatType,
  typeInstance: TypeInstance
) => (AsideItem | null)[] = (type, typeInstance) => [
  type !== 'partner-iframe' && type !== 'one-chat-only'
    ? { item: 'instance', title: 'INSTANCE', icon: <InstanceIcon /> }
    : null,
  { item: 'chats', title: 'CHATS_TITLE', icon: <ChatIcon /> },
  !IS_WHITE_LABEL && typeInstance === 'whatsapp'
    ? { item: 'statuses', title: 'STATUSES', icon: <StatusIcon />, waOnly: true }
    : null,
  !IS_WHITE_LABEL &&
  type !== 'one-chat-only' &&
  (typeInstance === 'whatsapp' || typeInstance === 'v3')
    ? { item: 'contacts', title: 'CONTACTS', icon: <ContactIcon /> }
    : null,
];

export const asideBottomIconItems: AsideItem[] = [
  // { item: 'archive', title: 'ARCHIVE_TITLE', icon: <ArchiveIcon /> },
  {
    item: 'settings',
    title: 'SETTINGS_TITLE',
    icon: <SettingsSelect />,
  },
  { item: 'profile', title: 'PROFILE_TITLE', icon: <SettingOutlined width={20} height={20} /> },
];

export const USER_SIDE_ITEMS: UserSideItem[] = [
  { item: 'chats', element: <Chats /> },
  { item: 'contacts', element: <Contacts /> },
  { item: 'instance', element: <InstanceSettings /> },
  { item: 'profile', element: <Profile /> },
  { item: 'language', element: <Language /> },
  { item: 'logout', element: <Logout /> },
  { item: 'statuses', element: <Statuses /> },
];
