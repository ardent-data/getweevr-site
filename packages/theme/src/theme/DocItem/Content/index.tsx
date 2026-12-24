import type {ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Content from '@theme-init/DocItem/Content';
import type {Props} from '@theme/DocItem/Content';
import Availability from '@theme/Availability';

export default function DocItemContent(props: Props): ReactNode {
  const {availability} = useDoc().frontMatter as {availability?: string};
  return (
    <>
      {availability !== undefined && <Availability level={availability} />}
      <Content {...props} />
    </>
  );
}
