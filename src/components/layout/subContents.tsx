import { Outlet } from "react-router-dom";

// type RouteHandle = {
//     title?: string;
// };

const SubLayout = () => {
    //const matches = useMatches();
    //const currentMatch = matches[matches.length - 1];
    //const title = (currentMatch?.handle as RouteHandle)?.title;

    return (
        <div className="sub-layout">
            <Outlet />
        </div>
    );
};

export default SubLayout;
