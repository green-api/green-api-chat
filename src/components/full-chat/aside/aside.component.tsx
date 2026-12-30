import { FC } from 'react';

import { Flex } from 'antd';

import AsideItem from './aside-item.component';
import { asideBottomIconItems, asideTopIconItems } from 'configs';
import { useAppSelector } from 'hooks';
import { selectTypeInstance } from 'store/slices/instances.slice';
import { CHAT_TYPE } from 'utils/query-params';

const Aside: FC = () => {
  const typeInstance = useAppSelector(selectTypeInstance);

  const items = asideTopIconItems(CHAT_TYPE, typeInstance);

  return (
    <aside className="aside">
      <Flex vertical style={{ flexGrow: 1 }} gap={12}>
        {items.map((item) => !!item && <AsideItem key={item.item} asideItem={item} />)}
      </Flex>
      <Flex justify="center" align="center" vertical gap={12}>
        {asideBottomIconItems.map((item) => (
          <AsideItem key={item.item} asideItem={item} />
        ))}
      </Flex>
    </aside>
  );
};

export default Aside;
