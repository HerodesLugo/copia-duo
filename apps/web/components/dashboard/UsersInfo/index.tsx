import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@workspace/ui/components/card";

const UsersInfo = () => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>User Information</CardTitle>
        <CardDescription>
          This section contains user information.
        </CardDescription>
      </CardHeader>

      {Array.from({ length: 5 }).map((_, index) => {
        return (
          <CardContent key={index} className="flex items-center gap-2.5">
            {/* User information content goes here */}
            <Avatar className="h-12 w-12">
              <AvatarImage
                width={100}
                height={100}
                src="https://github.com/shadcn.png"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="flex items-center w-full justify-between">
              <div className="flex flex-col">
                <span className="text-sm leading-none font-medium">
                  Olivia Martin
                </span>
                <span className="text-muted-foreground text-sm">
                  <a href="mailto:olivia@example.com">olivia@example.com</a>
                </span>
              </div>
              <div className="text-sm font-medium">$1.000.00</div>
            </div>
          </CardContent>
        );
      })}
    </Card>
  );
};

export default UsersInfo;
