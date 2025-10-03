import SearchC from "@/components/search/searchc/SearchC";
import SearchCTable from "@/components/search/searchc/table/searchCTable";
import SearchInfo from "@/components/search/searchInfo";

const SearchPageC = () => {
  return (
    <div className="flex flex-col md:p-10 p-5">
      <div className="mb-5">
        <h2 className="text-2xl font-bold tracking-tight">Search C</h2>
        <p className="text-muted-foreground">
          Manage your users and their roles here.
        </p>
      </div>
      <SearchC />
      <SearchInfo />
      <SearchCTable />
    </div>
  );
};

export default SearchPageC;
