import { useEffect } from "react";
import { Outlet } from "react-router-dom";

// import store from "../../app/store";

const Prefetch = () => {
  useEffect(() => {
    // store.dispatch(
    //   userSlice.util.prefetch("getUser", "user-data", {
    //     force: true,
    //   })
    // );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Outlet />;
};

export default Prefetch;
