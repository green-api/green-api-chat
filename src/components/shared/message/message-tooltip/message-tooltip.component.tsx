import { FC, PropsWithChildren, useState } from 'react';

import { DownOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import useMessage from 'antd/es/message/useMessage';

import MessageInfo from './message-info.component';
import MessageTooltipMenu from './message-tooltip-menu.component';
import { useActions, useAppSelector } from 'hooks';
import { useBreakpoint } from 'hooks/use-breakpoint.hook';
import {
  selectActiveServiceMethod,
  selectMessageMenuActiveMode,
} from 'store/slices/message-menu.slice';
import { MessageDataForRender } from 'types';
import { IS_MINI_VERSION } from 'utils/query-params';

interface MessageTooltipProps {
  messageDataForRender: MessageDataForRender;
  jsonMessage: string;
  isQuotedMessage?: boolean;
}

const MessageTooltip: FC<PropsWithChildren<MessageTooltipProps>> = ({
  children,
  messageDataForRender,
  jsonMessage,
  isQuotedMessage,
}) => {
  const tooltipMode = useAppSelector(selectMessageMenuActiveMode);
  const activeServiceMethod = useAppSelector(selectActiveServiceMethod);

  const { setMessageDataForRender, setMessageMenuActiveMode } = useActions();

  const [_, contextMessageHolder] = useMessage();

  const [visible, setIsVisible] = useState(false);

  const { isMobile } = useBreakpoint();

  const onOpenChange = (visible: boolean) => {
    if (visible && !isQuotedMessage) {
      setMessageDataForRender(messageDataForRender);
    }

    if (!visible && !activeServiceMethod) {
      setMessageMenuActiveMode('menu');
    }

    setIsVisible(visible);
  };

  return (
    <Tooltip
      trigger={isQuotedMessage || IS_MINI_VERSION ? 'hover' : 'click'}
      title={
        isQuotedMessage || tooltipMode === 'messageInfo' || IS_MINI_VERSION ? (
          <MessageInfo jsonMessage={jsonMessage} />
        ) : (
          <MessageTooltipMenu onMenuItemClick={() => setIsVisible(false)} />
        )
      }
      overlayStyle={{
        maxWidth: isMobile ? 300 : 350,
        lineHeight: 'initial',
        fontSize: 13,
        marginInlineEnd: isMobile ? 20 : 0,
      }}
      onOpenChange={onOpenChange}
      arrow={isQuotedMessage || IS_MINI_VERSION}
      open={visible}
    >
      {!isQuotedMessage && (
        <DownOutlined
          className={`message-arrow ${visible ? 'visible' : ''}`}
          style={{ marginTop: 6 }}
        />
      )}
      {children}
      {contextMessageHolder}
    </Tooltip>
  );
};

export default MessageTooltip;
