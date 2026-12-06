// Заголовок вкладки браузера

import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    if (title) {
      document.title = `${title} — DeviceHub`;
    }
  }, [title]);
}
