import { Layout, Menu, type MenuProps } from "antd";
import { useLocation, useNavigate } from "react-router";

import { type AppRoutes } from "~/routing/routes";

import { NAV_MENU } from "./navMenu";

const { Header } = Layout;

export const Navigation = () => {
  const { pathname } = useLocation(); // error boundary will catch invalid urls

  const navigate = useNavigate();

  const handlePageChange: MenuProps["onClick"] = (e) => {
    return navigate(e.key as AppRoutes);
  };

  // TODO: box shadow on the header ?

  return (
    <Header
      style={{
        alignItems: "center",
        background: "lightgray", // TODO: better color
        display: "flex",
        gap: "4px",
        position: "sticky",
        top: 0,
        zIndex: 1,
      }}
    >
      {/* <img src={logo} alt="logo" width="40px" height="32px" /> */}
      <Menu
        onClick={handlePageChange}
        selectedKeys={[pathname]}
        mode="horizontal"
        items={NAV_MENU}
      />
    </Header>
  );
};
