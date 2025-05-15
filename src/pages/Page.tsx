import { Layout } from "antd";
import { type PropsWithChildren } from "react";

import { Navigation } from "~/components/Navigation";

const { Content, Footer } = Layout;

export const Page = ({ children }: PropsWithChildren) => (
  <Layout style={{ background: "white", height: "100vh" }}>
    <Navigation />

    <Content style={{ display: "flex", flexDirection: "column" }}>
      {children}
    </Content>

    {/* TODO: probably not needed */}
    {/* <Footer
      style={{
        position: "sticky",
        bottom: 0,
        width: "100%",
        padding: "10px",
      }}
    >
      <p>&copy; Corey Caskey</p>
    </Footer> */}
  </Layout>
);
