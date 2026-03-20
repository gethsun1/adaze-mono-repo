'use client';

import createCache from '@emotion/cache';
import { useServerInsertedHTML } from 'next/navigation';
import { CacheProvider } from '@emotion/react';
import { useState } from 'react';

export default function NextAppDirEmotionCacheProvider(props) {
  const { options, CacheProvider: Provider = CacheProvider, children } = props;

  const [cache] = useState(() => {
    const cache = createCache(options);
    cache.compat = true;
    const prevInsert = cache.insert;
    let inserted = [];
    cache.insert = (...args) => {
      const [selector, serialized] = args;
      if (cache.inserted[serialized.name] === undefined) {
        inserted.push({
          name: serialized.name,
          isGlobal: !selector,
        });
      }
      return prevInsert(...args);
    };
    const flush = () => {
      const prevInserted = inserted;
      inserted = [];
      return prevInserted;
    };
    return { cache, flush };
  });

  useServerInsertedHTML(() => {
    const names = cache.flush();
    if (names.length === 0) {
      return null;
    }
    let styles = '';
    for (const { name, isGlobal } of names) {
      const style = cache.cache.inserted[name];
      if (typeof style !== 'boolean') {
        if (isGlobal) {
          styles += `\n${style}`;
        } else {
          styles += `\n${options.key}-${name}{${style}}`;
        }
      }
    }
    return (
      <style
        key={options.key}
        data-emotion={`${options.key} ${names.map((n) => n.name).join(' ')}`}
        dangerouslySetInnerHTML={{
          __html: styles,
        }}
      />
    );

  });

  return <Provider value={cache.cache}>{children}</Provider>;
}
