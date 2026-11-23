import { Rainbow } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = ({ className }) => {
  return (
    <Link
      to="/dashboard"
      aria-label="FocusFlow home"
      className={`${className} flex items-center gap-2`}
    >
      <Rainbow size={32} />
      <span className="text-xl font-semibold tracking-tight text-black dark:text-white">
        FocusFlow
      </span>
    </Link>
  );
};

export default Logo;
