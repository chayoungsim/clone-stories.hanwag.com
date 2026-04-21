import { createBrowserRouter, type RouteObject } from "react-router-dom";

import App from '../App'
import Main from '../pages/main/Main'
import Inspiration from "../pages/inspiration/Inspiration";
import KnowHow from "../pages/know-how/KnowHow";
import SolePeople from "../pages/sole-people/SolePeople";
import InsideHanwag from "../pages/inside-hanwag/InsideHanwag";
import ProductStories from "../pages/product-stories/ProductStories";
import SubLayout from "../components/layout/subContents";

export type RouteHandle = {
    title: string;
};

export type AppRoute = {
    path?: string;
    element?: React.ReactElement;
    handle?: RouteHandle;
    index?: boolean;
    children?: AppRoute[];
};

export const routes: AppRoute[] = [
    {
        path: "/",
        element: <App />,
        children : [
            {
                index: true,
                element: <Main />
            },
            {
                element: <SubLayout />,
                children: [
                    {
                        path: "inspiration",
                        element: <Inspiration />,
                        handle: {title : "INSPIRATION"}
                    },
                    {
                        path: "know-how",
                        element: <KnowHow />,
                        handle: {title : "KNOW-HOW"}
                    },
                    {
                        path: "sole-people",
                        element: <SolePeople />,
                        handle: {title : "SOLE PEOPLE"}
                    },
                    {
                        path: "inside-hanwag",
                        element: <InsideHanwag />,
                        handle: {title : "INSIDE HANWAG"}
                    },
                    {
                        path: "product-stories",
                        element: <ProductStories />,
                        handle: {title : "PRODUCT STORIES"}
                    }
                ]
            }
        ]
    }
]

const router = createBrowserRouter(routes as RouteObject[]);
export default router;
