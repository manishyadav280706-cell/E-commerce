import React from "react";
import { useUsers } from "../customHooks/useUsersApisHook";
import UserCard from "../components/UserCard";

const Users = () => {
  const { data, isPending } = useUsers();

  if (isPending) return <h1>Loading users...</h1>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Users</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {data?.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Users;