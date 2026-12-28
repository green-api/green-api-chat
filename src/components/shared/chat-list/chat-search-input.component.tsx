import React, { useCallback } from 'react';

import { Search } from 'components/UI/search.component';
import { useActions, useAppSelector } from 'hooks';
import { selectSearchQuery } from 'store/slices/chat.slice';
import { IS_MINI_VERSION } from 'utils/query-params';

interface ChatSearchInputProps {
  setPage: (page: number) => void;
}

const ChatSearchInput: React.FC<ChatSearchInputProps> = ({ setPage }) => {
  const searchQuery = useAppSelector(selectSearchQuery);

  const { setSearchQuery } = useActions();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchQuery(value);
      setPage(1);
    },
    [setPage]
  );

  if (IS_MINI_VERSION) {
    return null;
  }

  return <Search searchQuery={searchQuery} handleChange={handleChange} />;
};

export default ChatSearchInput;
