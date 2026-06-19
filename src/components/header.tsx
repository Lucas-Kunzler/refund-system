import { Link } from "react-router";
import Button from "./button";
import Logo from "../Logo.svg";

// interface HeaderProps extends React.ComponentProps<"div"> {
//   as?: keyof React.JSX.IntrinsicElements;
// }

export default function Header() {
  return (
    <div className="flex w-full h-12 items-center justify-between">
      <Link to="/">
        <img src={Logo} alt="Refund" className="h-8" />
      </Link>

      <div className="flex gap-4 h-full w-full justify-end">
        <Link to="/">
          <Button variant="secondary">Solicitações de Reembolso</Button>
        </Link>
        <Link to="/newrequest">
          <Button>Nova solicitação</Button>
        </Link>
      </div>
    </div>
  );
}
