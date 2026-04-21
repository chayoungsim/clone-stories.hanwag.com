import { Link } from "react-router-dom"
import { routes } from "../../routes/router"
import type { AppRoute } from "../../routes/router"

const Gnb =() => {

    const allChildren = (routes[0].children ?? []).flatMap((route: AppRoute) =>
        route.handle ? [route] : (route.children ?? [])
    );
    const menuItems = allChildren.filter((route: AppRoute) => route.handle?.title);

    return (
        <ul className="gnb">
            {
                menuItems.map((menu) => {
                    const firstSubmenu = menu.children?.[0];
                    let mainLink = `/${menu.path}`;
                    if (firstSubmenu && !firstSubmenu.index) {
                        mainLink += `/${firstSubmenu.path}`;
                    }
                    return(
                        <li key={menu.path}>
                            <Link to={mainLink}>
                                <span>{menu.handle!.title}</span>
                            </Link>
                        </li>
                    )
                })
            }
        </ul>
    )
}

export default Gnb;
