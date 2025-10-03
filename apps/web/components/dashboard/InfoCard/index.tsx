import {
  Card,
  // CardAction,
  // CardDescription,
  // CardFooter,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import React from "react";

const InfoCard = () => {
  return (
    <div className="w-full h-full">
      <Card className="py-10 h-full">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Card Title</CardTitle>
          {/* <CardDescription>Card Description</CardDescription> */}
          {/* <CardAction>Card Action</CardAction> */}
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">Card Content</p>
          <p className="text-muted-foreground text-xs">Card Footer</p>
        </CardContent>
        {/* <CardFooter> </CardFooter> */}
      </Card>
    </div>
  );
};

export default InfoCard;
