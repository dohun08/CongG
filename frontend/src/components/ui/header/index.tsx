import {
  HeaderRoot,
  Icon,
  Nav,
  NavItem,
  NavLink,
  NavList,
} from "./style";
import { HEADER_MENUS } from "@/constants/header";

export default function Header() {
  return (
    <HeaderRoot>
      <Nav aria-label="헤더 메뉴">
        <NavList>
          {HEADER_MENUS.map((menu) => (
            <NavItem key={menu.label}>
              <NavLink to={menu.href}>
                <Icon src={menu.icon} size={menu.iconSize} alt="" aria-hidden="true" />
                <span>{menu.label}</span>
              </NavLink>
            </NavItem>
          ))}
        </NavList>
      </Nav>
    </HeaderRoot>
  );
}
