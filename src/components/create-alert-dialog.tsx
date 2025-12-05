"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

export function CreateAlertDialog() {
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
          Create Alert
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Alert</DialogTitle>
          <DialogDescription>
            Set up price alerts or IPO notifications
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="alertType">Alert Type</Label>
              <select
                id="alertType"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Select type...</option>
                <option value="price">Price Alert</option>
                <option value="ipo">IPO Alert</option>
                <option value="volume">Volume Alert</option>
                <option value="percent">Percentage Change</option>
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="alertSymbol">Stock Symbol / Name</Label>
              <Input id="alertSymbol" placeholder="e.g., RELIANCE, TCS" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="condition">Condition</Label>
                <select
                  id="condition"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select...</option>
                  <option value="above">Goes above</option>
                  <option value="below">Goes below</option>
                  <option value="equals">Equals</option>
                </select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="targetValue">Target Value</Label>
                <Input id="targetValue" type="number" step="0.01" placeholder="0.00" required />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notificationMethod">Notification Method</Label>
              <select
                id="notificationMethod"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="both">Email & SMS</option>
                <option value="push">Push Notification</option>
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="alertNotes">Notes (Optional)</Label>
              <Input id="alertNotes" placeholder="Add any notes about this alert" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Alert</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
