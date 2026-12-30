import { FC } from 'react';

import { Flex } from 'antd';

import Aside from './aside/aside.component';
import ContentSide from './content-side/content-side.component';
import MobileNav from './mobile-nav/mobile-nav.component';
import UserSide from './user-side/user-side.component';
import { CHAT_TYPE } from 'utils/query-params';

const Chat: FC = () => {
  const renderAside = CHAT_TYPE !== 'mobile-mode' && CHAT_TYPE !== 'one-chat-only';
  const renderUserSide = CHAT_TYPE !== 'one-chat-only';

  return (
    <Flex
      className={`full-chat ${CHAT_TYPE === 'console-page' ? 'console-page' : ''}`}
      style={{ overflowY: 'hidden' }}
    >
      {renderAside && <Aside />}
      {renderUserSide && <UserSide />}
      <ContentSide />
      {renderAside && <MobileNav />}
    </Flex>
  );
};

export default Chat;
