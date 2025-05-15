import { Button, Flex } from "antd";
import { Link } from "react-router";
import { APP_ROUTES } from "~/routing/routes";

import caveman from "~/assets/error.gif";

import { Page } from "./Page";
import "./page-not-found.css";

export const PageNotFound = () => {
  return (
    <Page>
      <Flex
        vertical
        flex="100%"
        align="center"
        justify="center"
        className="error-404"
      >
        <h1 className="error-404-title">404</h1>
        {/* css will supply a background image */}
        Whoops! This page does not exist.
        <Link to={APP_ROUTES.HOME_PATH}>Return to Home</Link>
      </Flex>
    </Page>
  );
};
