"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

export function AddWatchlistDialog() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add to Watchlist
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add to Watchlist</DialogTitle>
          <DialogDescription>
            Add stocks, IPOs, or mutual funds to track their performance
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="itemType">Item Type</Label>
              <select
                id="itemType"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Select type...</option>
                <option value="stock">Stock</option>
                <option value="ipo">IPO</option>
                <option value="mutual-fund">Mutual Fund</option>
                <option value="etf">ETF</option>
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="symbolName">Symbol / Name</Label>
              <Input id="symbolName" placeholder="Search by symbol or company name" required />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="targetPrice">Target Price (Optional)</Label>
              <Input id="targetPrice" type="number" step="0.01" placeholder="₹0.00" />
              <p className="text-xs text-muted-foreground">
                Set a target price to receive alerts
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="watchlistNotes">Notes (Optional)</Label>
              <Input id="watchlistNotes" placeholder="Why are you tracking this?" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add to Watchlist</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
