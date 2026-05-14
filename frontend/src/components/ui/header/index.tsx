import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HeaderRoot,
  Icon,
  Nav,
  NavItem,
  NavLink,
  NavList,
} from "./style";
import { HEADER_MENUS } from "@/constants/header";
import PlayerNameModal from "@/components/ui/player-name-modal";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { GameTransitionContext } from "@/components/ui/game-transition/context";

export default function Header() {
  const navigate = useNavigate();
  const { transitionTo } = useContext(GameTransitionContext);
  const { playerName, setPlayerName } = usePlayerStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!playerName) {
      setIsModalOpen(true);
    } else {
      transitionTo("/play");
    }
  };

  const handleNameSubmit = (name: string) => {
    setPlayerName(name);
    setIsModalOpen(false);
    transitionTo("/play");
  };

  return (
    <>
      <HeaderRoot>
        <Nav aria-label="헤더 메뉴">
          <NavList>
            {HEADER_MENUS.map((menu) => (
              <NavItem key={menu.label}>
                {menu.href === "/play" ? (
                  <NavLink 
                    to={menu.href} 
                    onClick={handlePlayClick}
                  >
                    <Icon src={menu.icon} size={menu.iconSize} alt="" aria-hidden="true" />
                    <span>{menu.label}</span>
                  </NavLink>
                ) : (
                  <NavLink to={menu.href}>
                    <Icon src={menu.icon} size={menu.iconSize} alt="" aria-hidden="true" />
                    <span>{menu.label}</span>
                  </NavLink>
                )}
              </NavItem>
            ))}
          </NavList>
        </Nav>
      </HeaderRoot>
      
      <PlayerNameModal 
        isOpen={isModalOpen} 
        onSubmit={handleNameSubmit}
      />
    </>
  );
}

