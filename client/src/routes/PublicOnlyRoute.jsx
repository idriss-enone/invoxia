import { Navigate, Outlet, useLocation } from "react-router-dom";
import {useAuth} from "@/hooks/useAuth";
import FullPageStatus from "@/components/ui/FullPageStatus";
import ServerUnreachable from "@/components/auth/ServerUnreachable";

const PublicOnlyRoute = () => {
  const { isAuthenticated, isChecking, isUnreachable, retry } = useAuth();
  const location = useLocation();

  if (isChecking) return <FullPageStatus />;
  if (isUnreachable) return <ServerUnreachable retry={retry} />;

  if (isAuthenticated) {
    const from = location.state?.from;
    return (
      <Navigate
        to={from ? from.pathname + from.search : "/dashboard"}
        replace
      />
    );
  }

  return <Outlet />;
};

export default PublicOnlyRoute;
