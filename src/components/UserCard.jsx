import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="w-64 rounded-xl border border-slate-700 bg-slate-900 p-4 text-white shadow-lg">
      
      <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-xl font-bold mx-auto">
        {user.name.firstname[0].toUpperCase()}
      </div>

      
      <div className="text-center mt-4">
        <h2 className="text-sm font-semibold capitalize">
          {user.name.firstname} {user.name.lastname}
        </h2>

        <p className="text-xs text-slate-400 mt-1">{user.email}</p>
      </div>

      
      <div className="mt-4 text-xs text-slate-400">
        <p>📍 {user.address.city}</p>
        <p>📞 {user.phone}</p>
      </div>

     
      <button className="mt-4 w-full rounded-lg bg-sky-500 py-2 text-sm font-medium hover:bg-sky-600 transition">
        View Profile
      </button>
    </div>
  );
};

export default UserCard;