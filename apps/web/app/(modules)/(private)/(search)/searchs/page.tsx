import SearchInfo from "@/components/search/searchInfo";
import SearchS from "@/components/search/searchs/SearchS";
import SearchSTable from "@/components/search/searchs/table/searchSTable";

const SearchPageS = () => {
  return (
    <div className="flex flex-col p-5 md:p-10">
       <div className="mb-5">
        <h2 className="text-2xl font-bold tracking-tight">Search S</h2>
        <p className="text-muted-foreground">
          Manage your searches and view the results here.
        </p>
      </div>
      <SearchS />
      <SearchInfo />
      <SearchSTable />
    </div>
  );
};

export default SearchPageS;
