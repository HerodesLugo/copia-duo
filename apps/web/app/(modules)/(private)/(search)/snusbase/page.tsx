import SearchInfo from "@/components/search/searchInfo"
import SearchSnusbase from "@/components/search/snusbase/SearchSnusbase"
import SnusbaseTable from "@/components/search/snusbase/table/SnusbaseTable"

const SnusbasePage = () => {
  return (
  <div className="flex flex-col md:p-10 p-5">
       <div className="mb-5">
        <h2 className="text-2xl font-bold tracking-tight">Snusbase Search</h2>
        <p className="text-muted-foreground">
          Manage your searches and view the results here.
        </p>
      </div>
      <SearchSnusbase />
      <SearchInfo />
      <SnusbaseTable />
    </div>
  )
}

export default SnusbasePage