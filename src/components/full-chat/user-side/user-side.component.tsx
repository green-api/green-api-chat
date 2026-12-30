import { FC } from 'react';

import UserSideFooter from './user-side-footer.component';
import { USER_SIDE_ITEMS } from 'configs';
import { useAppSelector, useMediaQuery } from 'hooks';
import { selectActiveChat, selectUserSideActiveMode } from 'store/slices/chat.slice';
import { CHAT_TYPE } from 'utils/query-params';

const UserSide: FC = () => {
  const userSideActiveMode = useAppSelector(selectUserSideActiveMode);
  const activeChat = useAppSelector(selectActiveChat);

  const matchMedia = useMediaQuery('(max-width: 975px)');

  const content = USER_SIDE_ITEMS.find((item) => item.item === userSideActiveMode);

  return (
    <div
      className={`user-side relative ${matchMedia && activeChat ? 'display-none' : ''} ${CHAT_TYPE === 'tab' ? 'chat-border' : ''}`}
    >
      {content?.element}
      {CHAT_TYPE === 'tab' && <UserSideFooter />}
    </div>
  );
};

export default UserSide;
