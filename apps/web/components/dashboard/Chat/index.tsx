import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";

const Chat = () => {
  return (
    <div className="w-full h-full">
      <Card className="h-full w-full ">
        <CardHeader>
          <CardTitle>Chat IA</CardTitle>
          <CardDescription>
            Interact with artificial intelligence in real time. Send your
            questions or messages and receive instant responses.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-full ">
          <div className="bg-gray-50 h-full rounded-xl p-5 dark:bg-black border">
            <p className="text-gray-700 font-medium dark:text-white ">Hello! How can I assist you today?</p>
          </div>

        </CardContent>

        <CardFooter>
          <Input
            className="placeholder:text-gray-300"
            placeholder="Type a message"
          />
        </CardFooter>
      </Card>
    </div>
  );
};

export default Chat;
