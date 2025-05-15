import { Link } from "react-router";
import { Flex } from "antd";
import { APP_ROUTES } from "../routing/routes";
import { Page } from "./Page";

export const Home = () => {
  return (
    <Page>
      <Flex justify="center" align="center" gap="large">
        {/* TODO: change this page to an explanation */}
        <Link to={APP_ROUTES.PAGINATION_PATH}>Use Paging Example</Link>
        <Link to={APP_ROUTES.LOAD_MORE_PATH}>Use Load More Example</Link>
        <Link to={APP_ROUTES.INFINITE_SCROLL_PATH}>
          Use Infinite Scrolling Example
        </Link>
      </Flex>
    </Page>
  );
};
