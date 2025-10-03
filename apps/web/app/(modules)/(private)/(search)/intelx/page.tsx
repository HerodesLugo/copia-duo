import SearchIntelx from "@/components/search/intelx/Searchintelx";
import SearchInfo from "@/components/search/searchInfo";
import { IntelxResultsList } from "@/components/search/intelx/IntelxResultCard";

const IntelxPage = () => {
  return (
    <div className="flex flex-col p-5  md:p-10">
      <div className="mb-5">
        <h2 className="text-2xl font-bold tracking-tight">Search Intelx</h2>
        <p className="text-muted-foreground">
          Manage your searches and view the results here.
        </p>
      </div>
      <SearchIntelx />
      <SearchInfo />
      <IntelxResultsList />
    </div>
  );
};

export default IntelxPage;
