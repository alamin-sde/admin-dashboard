
import type { MenuItemType } from "../types/menu-item-type";
import {
  LayoutGrid,
  Calendar,
  CircleUser,
  Rows3,
  Sheet

} from 'lucide-react';
export const menuItems: MenuItemType[] = [
  {
    icon: LayoutGrid,
    name: "Dashboard",
    subItems: [{ name: "Ecommerce", path: "/", pro: false }, { name: "TotalOrders", path: "/totalOrders", pro: false }],
  },
  {
    icon: Calendar,
    name: "Calendar",
    path: "/calendar",
  },
  {
    icon: CircleUser,
    name: "User Profile",
    path: "/profile",
  },
  {
    name: "Forms",
    icon: Rows3,
    subItems: [{ name: "Form Elements", path: "/form-elements", pro: false }],
  },
  {
    name: "Tables",
    icon: Sheet,
    subItems: [{ name: "Basic Tables", path: "/basic-tables", pro: false }],
  },
  //   {
  //     name: "Pages",
  //     icon: ,
  //     subItems: [
  //       { name: "Blank Page", path: "/blank", pro: false },
  //       { name: "404 Error", path: "/error-404", pro: false },
  //     ],
  //   }
]