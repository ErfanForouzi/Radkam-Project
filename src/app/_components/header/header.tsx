import { Theme } from "../theme/theme"
import { TopNavigation } from "./top-navigation"

export const Header: React.FC = () => {
    return (
      <header className="border-b border-base-content/10 bg-base-75">
      <div className="container flex items-center justify-between h-full px-5 lg:px-0">
          <TopNavigation/>
          <Theme/>
      </div>
  </header>
    )
}