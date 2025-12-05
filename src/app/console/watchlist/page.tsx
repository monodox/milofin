"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Star, TrendingUp, MoreVertical, Trash2, Eye } from "lucide-react";

export default function WatchlistPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Watchlist</h1>
            <p className="text-muted-foreground">
              Track stocks and funds you&apos;re interested in
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add to Watchlist
          </Button>
        </div>

        {/* Search Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search stocks, mutual funds, or IPOs..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Items
              </CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                Items in watchlist
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Gainers Today
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">0</div>
              <p className="text-xs text-muted-foreground">
                Stocks moving up
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Losers Today
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">0</div>
              <p className="text-xs text-muted-foreground">
                Stocks moving down
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Watchlist Items */}
        <Card>
          <CardHeader>
            <CardTitle>Your Watchlist</CardTitle>
            <CardDescription>
              Stocks and funds you&apos;re tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              <div className="text-center">
                <Star className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="font-medium">Your watchlist is empty</p>
                <p className="text-sm mb-4">Start tracking stocks, IPOs, and mutual funds</p>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Your First Item
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common actions for your watchlist items
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Button variant="outline" className="gap-2 h-auto flex-col py-4">
                <Eye className="h-6 w-6 mb-2" />
                <span>View Details</span>
              </Button>
              <Button variant="outline" className="gap-2 h-auto flex-col py-4">
                <Plus className="h-6 w-6 mb-2" />
                <span>Add to Portfolio</span>
              </Button>
              <Button variant="outline" className="gap-2 h-auto flex-col py-4">
                <TrendingUp className="h-6 w-6 mb-2" />
                <span>Set Price Alert</span>
              </Button>
              <Button variant="outline" className="gap-2 h-auto flex-col py-4">
                <Trash2 className="h-6 w-6 mb-2" />
                <span>Remove from List</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Market Movers */}
        <Card>
          <CardHeader>
            <CardTitle>Market Movers</CardTitle>
            <CardDescription>
              Top gainers and losers in the market today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[200px] text-muted-foreground">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>No market data available</p>
                <p className="text-sm">Market movers will appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
