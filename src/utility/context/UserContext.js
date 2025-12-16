// import { createContext, useContext } from "react";
// import { useOverviewQuery } from "../../redux/rtkQuery/admin";

// const UserContext = createContext(null);

// export const UserProvider = ({ children }) => {
//     const token = localStorage.getItem("token");
//     const { data, isLoading, isError } = useOverviewQuery(undefined, {
//         skip: !token,
//         refetchOnMountOrArgChange: true,
//     });

//     return (
//         <UserContext.Provider value={{ user: data?.data?.user, isLoading, isError }}>
//             {children}
//         </UserContext.Provider>
//     );
// };

// export const useUser = () => useContext(UserContext);
