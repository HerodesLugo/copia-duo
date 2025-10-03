import SearchTelegramUser from "@/components/tools/telegramUsername/SearchTelegramUser";
import TelegramTable from "@/components/tools/telegramUsername/table/telegram-table";

const TelegramUsernamePage: React.FC = () => {
  return (
    <div className="p-10">
      <div className="mb-2 flex flex-col space-y-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Telegram Username Tool
          </h2>
          <p className="text-muted-foreground">
            Find your Telegram usernames here.
          </p>
        </div>
        <SearchTelegramUser />
        <TelegramTable />
      </div>
    </div>
  );
};

export default TelegramUsernamePage;
