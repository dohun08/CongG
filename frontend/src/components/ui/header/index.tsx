import {
  HeaderRoot,
  Icon,
  Nav,
  NavItem,
  NavLink,
  NavList,
} from "./style";

const menus = [
  { label: "홈", href: "#", icon: "/icons/home.svg", iconSize: 28 },
  { label: "콩쥐야 놀자", href: "#", icon: "/icons/open-book.svg", iconSize: 28 },
  { label: "좀비 기업 판독", href: "#", icon: "/icons/zombie.svg", iconSize: 34 },
] as const;

export default function Header() {
  return (
    <HeaderRoot>
      <Nav aria-label="헤더 메뉴">
        <NavList>
          {menus.map((menu) => (
            <NavItem key={menu.label}>
              <NavLink href={menu.href}>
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
