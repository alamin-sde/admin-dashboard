import { useCallback, useEffect, useRef, useState } from "react";
import { useSidebar } from "../../context/SidebarContext";
import { ChevronDownIcon, ChevronLeft } from "lucide-react";
import { MenuItemType } from "../../types/menu-item-type";
import { menuItems } from "../../assets/data";
import { Link, useLocation } from "react-router-dom";
import reactSvg from "../../assets/react.svg"
import { SubMenuType } from "../../types/sub-menu-type";

const AppSidebar = () => {
    const { isMobileOpen, setIsMobileOpen } = useSidebar()
    const [currenSubMenu, setCurrentSubMenu] = useState<SubMenuType | null>(null)
    const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({})
    const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const menuTypeRef = useRef<"menu" | "others">("menu");
    const location = useLocation();
    useEffect(() => {
        if (currenSubMenu) {
            const key = `${currenSubMenu.type}-${currenSubMenu.index}`
            if (subMenuRefs.current[key]) {
                setSubMenuHeight((prev) => ({
                    ...prev,
                    [key]: subMenuRefs.current[key]?.scrollHeight || 0

                }))
            }
        }
    }, [currenSubMenu])

    const isCurrentPath = useCallback((path: string) => {
        return location.pathname === path
    }, [location.pathname])

    useEffect(() => {
        const path = location.pathname;
        const mItems = menuTypeRef.current === "menu" ? menuItems : [];
        for (let i = 0; i < mItems.length; i++) {
            const nav = mItems[i];
            if (nav.subItems) {
                const subIndex = nav.subItems.findIndex((v) => v.path === path)
                if (subIndex !== -1) {
                    setCurrentSubMenu({ index: i, type: menuTypeRef.current })
                    break
                }
            } else {
                if (nav.path === path) {
                    setCurrentSubMenu({ index: i, type: menuTypeRef.current })
                    break;

                }
            }

        }
    }, [isCurrentPath, location])

    const handleSubMenuOpen = (menuType: "menu" | "others", index: number) => {
        menuTypeRef.current = menuType;
        setCurrentSubMenu((prev) => {
            if (prev && prev.type === menuType && prev.index === index) {
                return null
            }
            return { type: menuType, index }
        })

    }

    const renderMenuItems = (items: MenuItemType[], menuType: "menu" | "others") => {
        return (
            <ul className="flex flex-col gap-2">
                {items.map((nav, index) => (
                    <li key={index} className="flex flex-col">
                        {nav.subItems ?
                            <button
                                className={`flex-1 flex gap-2 justify-between px-3 py-2 
                                    rounded-xl  ${currenSubMenu?.index === index ? 'bg-blue-100' : 'hover:bg-gray-200'}`}
                                onClick={() => handleSubMenuOpen("menu", index)}
                            >
                                <div className="flex gap-2">
                                    <span className={`${currenSubMenu?.index === index ? 'text-blue-700' : 'text-gray-500'}`}>{<nav.icon />}</span>
                                    <span className={`${currenSubMenu?.index === index ? 'text-blue-700' : 'text-gray-500'}`}>{nav.name}</span>
                                </div>
                                <ChevronDownIcon className={`text-gray-500 w-5 h-5 ${currenSubMenu?.index === index ? 'rotate-180 text-blue-700' : 'rotate-0'} duration-300`} />
                            </button>
                            :
                            nav.path && (
                                <Link className={`flex-1 flex gap-2  px-3 py-2 rounded-xl ${isCurrentPath(nav.path) ? 'bg-blue-100' : 'hover:bg-gray-200'}`} to={nav.path}>
                                    <span className={`${isCurrentPath(nav.path) ? 'text-blue-700' : 'text-gray-500'}`}>{<nav.icon />}</span>
                                    <span className={`${isCurrentPath(nav.path) ? 'text-blue-700' : 'text-gray-500'}`}>{nav.name}</span>
                                </Link>
                            )}
                        {nav.subItems && (
                            <div
                                ref={(el) => {
                                    subMenuRefs.current[`${menuType}-${index}`] = el;
                                }}
                                className="overflow-hidden  transition-all duration-300 "
                                style={{
                                    height: currenSubMenu?.index === index && currenSubMenu.type === menuType ? `${subMenuHeight[`${menuType}-${index}`]}px` : "0px"
                                }}
                            >
                                <ul>
                                    {nav.subItems.map((subItem, _index) => (
                                        <li key={`${nav.name}-${_index}`}  >
                                            <Link
                                                className={`flex px-3 py-2 rounded-xl ml-9 first:mt-2 last:mb-2 ${isCurrentPath(subItem.path) ? 'bg-blue-100' : 'hover:bg-gray-100'}`}
                                                to={subItem.path}>
                                                <span className={`${isCurrentPath(subItem.path) ? 'text-blue-700' : 'text-gray-500'}`}>{subItem.name}</span>
                                            </Link>

                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </li>

                ))}
            </ul>

        )
    }
    return (
        <aside className={`fixed  w-72  h-screen border-r border-gray-200 bg-white z-50
         lg:static lg:translate-x-0 ${isMobileOpen ? "translate-x-0 h-full" : "-translate-x-full"
            } duration-300`}>
            <div className="flex flex-col px-2 py-3 gap-3">
                <div className="flex justify-between py-3">
                    <div className="flex gap-2">
                        <div>
                            <img
                                src={reactSvg}
                            />
                        </div>
                        <h3 className="text-2xl">Admin</h3>
                    </div>
                    <button
                        onClick={() => setIsMobileOpen((prev) => !prev)}
                        className="text-gray-500 lg:hidden"
                    >
                        <ChevronLeft />
                    </button>

                </div>
                <div>
                    <div>
                        <h1 className="mb-4 leading-[20px] text-gray-600">MENU</h1>
                        {renderMenuItems(menuItems, "menu")}
                    </div>
                </div>
            </div>
        </aside>
    )
}
export default AppSidebar;