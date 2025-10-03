import { users } from "@/components/users/data/users";
import { UsersPrimaryButtons } from "@/components/users/users-primary-button";
import { UsersTable } from "@/components/users/users-table";

const Users = () => {
  return (
    <div className="p-10">
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">User List</h2>
          <p className="text-muted-foreground">
            Manage your users and their roles here.
          </p>
        </div>
        <UsersPrimaryButtons />
      </div>
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
        <UsersTable data={users} search={{}} />
      </div>
    </div>
  );
};

export default Users;
