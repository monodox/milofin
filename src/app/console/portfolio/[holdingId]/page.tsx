"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp, DollarSign, Calendar, FileText } from "lucide-react";
import Link from "next/link";

export default function HoldingDetailPage({
  params,
}: {
  params: { holdingId: string };
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Back Navigation */}
        <div>
          <Link href="/console/portfolio">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
        </div>

        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Holding Details</h1>
          <p className="text-muted-foreground">
            Detailed information about this investment
          </p>
        </div>

        {/* Holding ID */}
        <Card>
          <CardHeader>
            <CardTitle>Holding ID</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground font-mono">{params.holdingId}</p>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Current Value
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹0.00</div>
              <p className="text-xs text-muted-foreground">
                Total value
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Return
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">₹0.00</div>
              <p className="text-xs text-muted-foreground">
                0.00% gain
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Invested
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹0.00</div>
              <p className="text-xs text-muted-foreground">
                Total invested
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Purchase Date
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">--</div>
              <p className="text-xs text-muted-foreground">
                Not available
              </p>
            </CardContent>
          </Card>
        </div>

        {/* RAG Summary Placeholder */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              <div>
                <CardTitle>AI-Powered Analysis</CardTitle>
                <CardDescription>
                  Comprehensive summary and insights about this holding
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              <div className="text-center space-y-4">
                <FileText className="h-12 w-12 mx-auto opacity-20" />
                <div>
                  <p className="font-medium">RAG Summary Coming Soon</p>
                  <p className="text-sm">AI-powered analysis will be available here</p>
                  <p className="text-sm mt-2">This will include:</p>
                  <ul className="text-sm list-disc list-inside mt-2 space-y-1">
                    <li>Company fundamentals and financial health</li>
                    <li>Market trends and sector analysis</li>
                    <li>Expert opinions and analyst ratings</li>
                    <li>Risk assessment and recommendations</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Price History</CardTitle>
            <CardDescription>
              Historical price movements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[250px] text-muted-foreground">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>No price data available</p>
                <p className="text-sm">Price history will appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>
              All buy and sell transactions for this holding
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-[200px] text-muted-foreground">
              <div className="text-center">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>No transactions found</p>
                <p className="text-sm">Transaction history will appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
