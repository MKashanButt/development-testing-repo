import type { ReactElement } from "react";

interface Props {
  children: ReactElement | string;
}

function PageHeading({ children }: Props) {
  return <h1 className="page-heading">{children}</h1>;
}

export default PageHeading;
