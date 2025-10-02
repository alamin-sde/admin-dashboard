import { Home, User } from "lucide-react";
import type { MenuItemType } from "../types/menu-item-type";

export const menuItems:MenuItemType[]=[
    {
        icon:Home,
        label:"overview",
        id:"overview",
        gradient:"from-purple-500 to-pink-500"

    },
    {
        icon:User,
        label:"customers",
        id:"customers",
        gradient:"from-green-500 to-teal-500"

    }
]