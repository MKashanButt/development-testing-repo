import type { ReactElement } from "react";
import Header from "./header";
import Sidebar from "./sidebar";
import PageHeading from "./page-heading";

interface Props {
  children: ReactElement;
  pageHeading: string;
}

function Template({ children, pageHeading }: Props) {
  return (
    <section className="template-container">
      <Header />
      <main className="flex body-container">
        <Sidebar />
        <section className="content-area-container">
          <PageHeading>{pageHeading}</PageHeading>
          <section className="content-area">{children}</section>
        </section>
      </main>
    </section>
  );
}

export default Template;
