import {
  Card,
  CardContent,
} from "@workspace/ui/components/card";
import {  Box, Building2, Cloud } from "lucide-react";

const SearchInfo = () => {
  const infoCards = [
    {
      title: "Hash",
      value: "a241dc3f2283c64f7f07871501ab4448b7",
      icon: Box,
      iconColor: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "480ms",
      subtitle: "Tiempo de carga",
      icon: Cloud,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "10000",
      subtitle:
        "Resultados totales, por defecto solo se mostrarán máximo 50 resultados",
      icon: Building2,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ];
  return (
    <div className="mt-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {infoCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card
              key={index}
              className="border-border/50 bg-card/50 backdrop-blur"
            >
              <CardContent className="">
                <div className="flex  items-start gap-4">
                  <div className={`p-3 rounded-lg ${card.bgColor}`}>
                    <Icon className={`h-6 w-6 ${card.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-bold mb-1 tracking-tight">
                      {card.title}
                    </h3>
                    {card.value && (
                      <p className="text-xs text-muted-foreground font-mono break-all leading-relaxed">
                        {card.value}
                      </p>
                    )}
                    {card.subtitle && (
                      <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                        {card.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SearchInfo;
