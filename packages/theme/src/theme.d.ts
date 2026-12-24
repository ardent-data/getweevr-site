declare module '@theme/Availability' {
  import type {ReactNode} from 'react';

  export interface Props {
    readonly level: string;
  }
  export default function Availability(props: Props): ReactNode;
}
