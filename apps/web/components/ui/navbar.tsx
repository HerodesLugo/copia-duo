import { ModeToggle } from "./mode-toggle";
import { ProfileDropdown } from "./profile-dropdown";
import CreditIndicator from "./CreditIndicator";

const Navbar = () => {
  return (
    <div className="space-x-4 flex items-center">
      <CreditIndicator />
      <ModeToggle />
      <ProfileDropdown />
    </div>
  );
};

export default Navbar;
