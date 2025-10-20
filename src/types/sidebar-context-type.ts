import { SetStateAction } from "react";

export type SidebarContextType = {
  isExpanded: boolean;
  isMobileOpen: boolean;
  isHovered: boolean;
  activeItem: string | null;
  openSubmenu: string | null;
  setIsMobileOpen:React.Dispatch<SetStateAction<boolean>>,
  setIsExpanded:React.Dispatch<SetStateAction<boolean>>
};