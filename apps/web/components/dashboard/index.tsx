"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Progress } from "@workspace/ui/components/progress";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import {
  Coins,
  TrendingUp,
  Calendar,
  ArrowUpRight,
  Activity,
  Database,
  Users,
  FileText,
  Settings,
  BarChart3,
  Server,
  Shield,
} from "lucide-react";
import { AIChatWidget } from "../chat/aiChatWidget";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  // Mock data - replace with real data from your API
  const router = useRouter();

  const userData = {
    name: "admin",
    avatar: "/admin-avatar.png",
    credits: 802,
    totalCredits: 1000,
    permissions: [
      { name: "Gestión de Usuarios", icon: Users },
      { name: "Acceso a Reportes", icon: FileText },
      { name: "Configuración del Sistema", icon: Settings },
      { name: "Análisis de Datos", icon: BarChart3 },
    ],
  };

  const servers = [
    { name: "API Server 01", status: "online", uptime: 99.9 },
    { name: "API Server 02", status: "online", uptime: 98.5 },
    { name: "Database Primary", status: "online", uptime: 99.8 },
    { name: "Cache Server", status: "offline", uptime: 0 },
  ];

  const systemUptime = {
    frontend: 99.7,
    backend: 99.2,
  };

  const creditsData = {
    available: 2450,
    total: 5000,
    used: 2550,
    monthlyUsage: 850,
    lastRefill: "2025-01-15",
    expiryDate: "2025-12-31",
    usagePercentage: 51,
    trend: "+12%",
  };

  // Mock data for the data ingestion chart
  const dataIngestionStats = [
    { month: "Jan", count: 1250 },
    { month: "Feb", count: 1890 },
    { month: "Mar", count: 1560 },
    { month: "Apr", count: 2100 },
    { month: "May", count: 1780 },
    { month: "Jun", count: 2340 },
    { month: "Jul", count: 1800 },
    { month: "Aug", count: 2100 },
    { month: "Sep", count: 800 },
    { month: "Oct", count: 1100 },
    { month: "Nov", count: 1600 },
    { month: "Dec", count: 2500 },
  ];

  const maxDataCount = Math.max(...dataIngestionStats.map((d) => d.count));

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            Welcome back! Here's your credit overview
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid  gap-6 grid-cols-2 lg:grid-cols-4">
          {/* Available Credits Card */}
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Available Credits
              </CardTitle>
              <Coins className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {creditsData.available.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                of {creditsData.total.toLocaleString()} total credits
              </p>
              <Progress
                value={creditsData.usagePercentage}
                className="mt-3 h-2"
              />
            </CardContent>
          </Card>

          {/* Used Credits Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Credits Used
              </CardTitle>
              <Activity className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {creditsData.used.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {creditsData.usagePercentage}% used
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Usage Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {creditsData.monthlyUsage.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                <ArrowUpRight className="h-3 w-3" />
                <span>{creditsData.trend} from last month</span>
              </div>
            </CardContent>
          </Card>

          {/* Expiry Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Credits Expiry
              </CardTitle>
              <Calendar className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Dec 31, 2025</div>
              <p className="text-xs text-muted-foreground mt-1">
                11 months remaining
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Credit Usage Breakdown */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex max-lg:flex-col gap-5 flex-row-reverse">
              <Card className="w-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Data Ingestion</CardTitle>
                      <CardDescription>
                        Records added to the system per month
                      </CardDescription>
                    </div>
                    <Database className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Chart */}
                    <div className="flex items-end justify-between gap-2 h-48">
                      {dataIngestionStats.map((stat, index) => {
                        const height = (stat.count / maxDataCount) * 100;
                        return (
                          <div
                            key={index}
                            className="flex flex-col items-center gap-2 flex-1"
                          >
                            <div className="relative w-full flex items-end justify-center h-40">
                              <div
                                className="w-full bg-gradient-to-t from-emerald-500 to-green-400/50 rounded-t-md transition-all hover:from-emerald-600 hover:to-green-500/50 cursor-pointer group dark:bg-white"
                                style={{ height: `${height}%` }}
                              >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Badge
                                    variant="secondary"
                                    className="text-xs whitespace-nowrap"
                                  >
                                    {stat.count.toLocaleString()}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <span className="text-xs text-muted-foreground font-medium">
                              {stat.month}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Stats Summary */}
                    <div className="pt-4 border-t grid grid-cols-2 gap-4  h-full">
                      <div className="h-full">
                        <p className="text-sm text-muted-foreground">
                          Total Records
                        </p>
                        <p className="text-2xl font-bold">
                          {dataIngestionStats
                            .reduce((acc, curr) => acc + curr.count, 0)
                            .toLocaleString()}
                        </p>
                      </div>
                      <div className="h-full">
                        <p className="text-sm text-muted-foreground">
                          Avg per Month
                        </p>
                        <p className="text-2xl font-bold">
                          {Math.round(
                            dataIngestionStats.reduce(
                              (acc, curr) => acc + curr.count,
                              0
                            ) / dataIngestionStats.length
                          ).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex  max-lg:flex-col w-full gap-5">
              <Card className="border-border/50 w-full  justify-between">
                <CardHeader className="pb-4 space-y-0 ">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-16 w-16 border-2 border-border">
                      <AvatarImage
                        src={userData.avatar || "/placeholder.svg"}
                        alt={userData.name}
                      />
                      <AvatarFallback className="text-base font-bold bg-foreground text-background">
                        {userData.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 pt-0.5">
                      <h3 className="font-semibold text-base leading-none mb-2">
                        Bienvenido,{" "}
                        <span className="text-foreground">{userData.name}</span>
                      </h3>
                      <div className="flex items-center gap-1.5">
                        <Coins className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm font-semibold tabular-nums">
                          {userData.credits}/{userData.totalCredits}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          créditos
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  <Separator className="bg-border/50" />
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5" />
                      Permisos de acceso
                    </h4>
                    <div className="space-y-1.5">
                      {userData.permissions.map((permission, index) => {
                        const Icon = permission.icon;
                        return (
                          <div
                            key={index}
                            className="flex items-center gap-2 text-sm py-0.5"
                          >
                            <Icon className="h-3.5 w-3.5 text-muted-foreground/70" />
                            <span className="text-sm">{permission.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Separator className="bg-border/50" />
                  <Button
                    className="w-full h-9 bg-transparent"
                    variant="outline"
                    size="sm"
                    onClick={() => router.push("/profile")}
                  >
                    <Settings className="mr-2 h-3.5 w-3.5" />
                    Cambiar Contraseña
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border/50 w-full">
                <CardHeader className="pb-4">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Server className="h-4 w-4" />
                    Estado de los Servidores
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  <div className="space-y-2.5">
                    {servers.map((server, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between py-0.5"
                      >
                        <span className="text-sm">{server.name}</span>
                        <Badge
                          variant={
                            server.status === "online"
                              ? "default"
                              : "destructive"
                          }
                          className={`text-xs font-medium ${
                            server.status === "online"
                              ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                              : "bg-red-500 hover:bg-red-600"
                          }`}
                        >
                          {server.status === "online" ? "Online" : "Offline"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Uptime del Sistema
                    </h4>
                    <div className="space-y-2.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Frontend
                          </span>
                          <span className="font-semibold tabular-nums">
                            {systemUptime.frontend}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all"
                            style={{ width: `${systemUptime.frontend}%` }}
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Backend</span>
                          <span className="font-semibold tabular-nums">
                            {systemUptime.backend}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all"
                            style={{ width: `${systemUptime.backend}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <AIChatWidget maxHeight="600px" />
        </div>
      </div>
    </div>
  );
}
