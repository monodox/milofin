"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Bell, TrendingUp, Calendar, Trash2, Edit } from "lucide-react";

export default function AlertsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Alerts</h1>
            <p className="text-muted-foreground">
              Manage your price alerts and IPO notifications
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Alert
          </Button>
        </div>

        {/* Alert Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Alerts
              </CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                Currently monitoring
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Triggered Today
              </CardTitle>
              <Bell className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                Alerts triggered
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                IPO Alerts
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                Upcoming IPOs
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Create New Alert */}
        <Card>
          <CardHeader>
            <CardTitle>Create New Alert</CardTitle>
            <CardDescription>
              Set up price alerts for stocks or IPO notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="alertType">Alert Type</Label>
                <select
                  id="alertType"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select type...</option>
                  <option value="price">Price Alert</option>
                  <option value="ipo">IPO Alert</option>
                  <option value="volume">Volume Alert</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="symbol">Stock Symbol / Name</Label>
                <Input id="symbol" placeholder="e.g., RELIANCE, TCS" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <select
                  id="condition"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select condition...</option>
                  <option value="above">Price goes above</option>
                  <option value="below">Price goes below</option>
                  <option value="change">% change exceeds</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetValue">Target Value</Label>
                <Input id="targetValue" type="number" placeholder="Enter value" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Input id="notes" placeholder="Add any notes about this alert" />
            </div>

            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Alert
            </Button>
          </CardContent>
        </Card>

        {/* Price Alerts */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <div>
                <CardTitle>Price Alerts</CardTitle>
                <CardDescription>
                  Active price alerts for your stocks
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[200px] text-muted-foreground">
              <div className="text-center">
                <Bell className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="font-medium">No price alerts set</p>
                <p className="text-sm mb-4">Get notified when stocks reach your target price</p>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Your First Alert
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* IPO Alerts */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <div>
                <CardTitle>IPO Alerts</CardTitle>
                <CardDescription>
                  Get notified about upcoming IPO launches
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[200px] text-muted-foreground">
              <div className="text-center">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="font-medium">No IPO alerts set</p>
                <p className="text-sm mb-4">Stay updated on new IPO listings and opening dates</p>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Set Up IPO Alerts
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alert History */}
        <Card>
          <CardHeader>
            <CardTitle>Alert History</CardTitle>
            <CardDescription>
              Recently triggered alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[150px] text-muted-foreground">
              <div className="text-center">
                <Bell className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>No alert history</p>
                <p className="text-sm">Triggered alerts will appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
